import hashlib
import hmac
import json
import re
import secrets
import requests
from datetime import timedelta
from django.contrib.auth import login, logout
from django.conf import settings
from django.contrib.auth.models import User
from django.core.exceptions import ValidationError
from django.core.validators import validate_email
from django.db import IntegrityError, transaction
from django.http import JsonResponse
from django.middleware.csrf import get_token
from django.contrib.auth.hashers import check_password, make_password
from django.utils import timezone
from django.views.decorators.http import require_POST
from django.views.decorators.http import require_http_methods
from django.views.decorators.csrf import ensure_csrf_cookie

from products.models import Product
from .models import CustomerProfile, OTPVerification, Wishlist


OTP_LIFETIME = timedelta(minutes=5)
OTP_RESEND_COOLDOWN = timedelta(seconds=60)
OTP_SEND_WINDOW = timedelta(hours=1)
OTP_SEND_LIMIT = 5
OTP_ATTEMPT_LIMIT = 5


def normalize_phone(value):
    if not isinstance(value, str) or not re.fullmatch(r"[+\d\s()-]+", value.strip()):
        return None

    digits = re.sub(r"\D", "", value)
    if len(digits) == 10:
        digits = f"91{digits}"
    if len(digits) != 12 or not digits.startswith("91"):
        return None
    return f"+{digits}"


def invalidate_otp(record):
    record.is_verified = True
    record.save(update_fields=["is_verified"])


@ensure_csrf_cookie
def csrf_token_api(request):
    return JsonResponse({"csrfToken": get_token(request)})


@require_http_methods(["GET", "POST"])
def admin_session(request):
    if request.method == "GET":
        if not request.user.is_authenticated:
            return JsonResponse({"authenticated": False}, status=401)
        if not request.user.is_staff or not request.user.is_superuser:
            return JsonResponse({"authenticated": False}, status=403)
        return JsonResponse({
            "authenticated": True,
            "name": request.user.get_full_name() or request.user.get_username(),
        })

    if not request.user.is_authenticated:
        return JsonResponse({"error": "Admin sign-in required."}, status=401)
    if not request.user.is_staff or not request.user.is_superuser:
        return JsonResponse({"error": "Admin access denied."}, status=403)

    logout(request)
    return JsonResponse({"success": True})


@require_POST
def logout_api(request):
    logout(request)
    return JsonResponse({"success": True})


@require_POST
def send_otp(request):
    if not settings.TEXTBEE_API_KEY:
        return JsonResponse(
            {"success": False, "error": "SMS sign-in is not configured on the server."},
            status=503,
        )

    try:
        data = json.loads(request.body)
        if not isinstance(data, dict):
            raise ValueError
        phone = normalize_phone(data.get("phone"))
        if not phone:
            return JsonResponse(
                {"success": False, "error": "Enter a valid Indian phone number."},
                status=400,
            )

        now = timezone.now()
        client_ip = request.META.get("REMOTE_ADDR", "")
        request_ip_hash = hmac.new(
            settings.SECRET_KEY.encode(),
            client_ip.encode(),
            hashlib.sha256,
        ).hexdigest()

        recent_ip_requests = OTPVerification.objects.filter(
            request_ip_hash=request_ip_hash,
            created_at__gte=now - OTP_SEND_WINDOW,
        ).count()
        if recent_ip_requests >= 10:
            return JsonResponse(
                {"success": False, "error": "Too many OTP requests from this connection. Try again later."},
                status=429,
            )

        record = OTPVerification.objects.filter(phone=phone).first()
        if record:
            if now - record.created_at < OTP_RESEND_COOLDOWN:
                return JsonResponse(
                    {"success": False, "error": "Wait a minute before requesting another code."},
                    status=429,
                )
            window_started_at = record.send_window_started_at
            if not window_started_at or now - window_started_at >= OTP_SEND_WINDOW:
                record.send_window_started_at = now
                record.send_count = 0
            if record.send_count >= OTP_SEND_LIMIT:
                return JsonResponse(
                    {"success": False, "error": "Too many OTP requests. Try again later."},
                    status=429,
                )
        else:
            record = OTPVerification(phone=phone, send_window_started_at=now)

        otp = str(secrets.randbelow(900_000) + 100_000)
        record.otp_hash = make_password(otp)
        record.expires_at = now + OTP_LIFETIME
        record.attempts = 0
        record.created_at = now
        record.is_verified = False
        record.request_ip_hash = request_ip_hash
        record.send_count += 1
        record.save()

        try:
            message = (
                f"RIMEORA: Your sign-in code is {otp}. It expires in 5 minutes. "
                "Never share it."
            )
            sms_payload = {
                "message": message,
                "recipients": [phone],
            }
            if settings.TEXTBEE_DEVICE_ID:
                sms_payload["deviceId"] = settings.TEXTBEE_DEVICE_ID
            response = requests.post(
                "https://api.textbee.dev/api/v1/gateway/send-sms",
                headers={
                    "x-api-key": settings.TEXTBEE_API_KEY,
                    "Content-Type": "application/json",
                },
                json=sms_payload,
                timeout=10,
            )
            provider_result = response.json()
        except (requests.RequestException, ValueError):
            invalidate_otp(record)
            return JsonResponse(
                {"success": False, "error": "Unable to send an OTP right now. Please try again."},
                status=502,
            )

        if not isinstance(provider_result, dict):
            provider_result = {}
        if (
            not response.ok
            or provider_result.get("success") is not True
        ):
            invalidate_otp(record)
            return JsonResponse(
                {"success": False, "error": "Unable to send an OTP right now. Please try again."},
                status=502,
            )

        return JsonResponse({"success": True, "expires_in": int(OTP_LIFETIME.total_seconds())})
    except (json.JSONDecodeError, TypeError, ValueError):
        return JsonResponse(
            {"success": False, "error": "Invalid OTP request."},
            status=400,
        )


@require_POST
def verify_otp(request):
    try:
        data = json.loads(request.body)
        if not isinstance(data, dict):
            raise ValueError

        phone = normalize_phone(data.get("phone"))
        otp = data.get("otp")
        mode = data.get("mode")
        name = data.get("name", "")
        email = data.get("email", "")
        if not phone or not isinstance(otp, str) or not re.fullmatch(r"\d{6}", otp):
            return JsonResponse(
                {"success": False, "error": "Enter a valid phone number and 6-digit code."},
                status=400,
            )
        if mode not in {"login", "register"}:
            return JsonResponse(
                {"success": False, "error": "Invalid authentication mode."},
                status=400,
            )
        if not isinstance(name, str) or not isinstance(email, str):
            raise ValueError

        name = name.strip()
        email = email.strip().lower()
        if mode == "register":
            if not name or not email:
                return JsonResponse(
                    {"success": False, "error": "Name and email are required to create an account."},
                    status=400,
                )
            if len(name) > 150 or len(email) > 254:
                return JsonResponse(
                    {"success": False, "error": "Name or email is too long."},
                    status=400,
                )
            try:
                validate_email(email)
            except ValidationError:
                return JsonResponse(
                    {"success": False, "error": "Enter a valid email address."},
                    status=400,
                )

        with transaction.atomic():
            record = (
                OTPVerification.objects.select_for_update()
                .filter(phone=phone)
                .first()
            )
            if (
                not record
                or record.is_verified
                or record.attempts >= OTP_ATTEMPT_LIMIT
                or timezone.now() >= record.expires_at
            ):
                if record and not record.is_verified and timezone.now() >= record.expires_at:
                    invalidate_otp(record)
                return JsonResponse(
                    {"success": False, "error": "The code is invalid or expired. Request a new one."},
                    status=400,
                )

            if not check_password(otp, record.otp_hash):
                record.attempts += 1
                if record.attempts >= OTP_ATTEMPT_LIMIT:
                    record.is_verified = True
                record.save(update_fields=["attempts", "is_verified"])
                return JsonResponse(
                    {"success": False, "error": "The code is invalid or expired. Request a new one."},
                    status=400,
                )

            record.is_verified = True
            record.save(update_fields=["is_verified"])

            profile = (
                CustomerProfile.objects.select_related("user")
                .filter(phone=phone)
                .first()
            )
            if mode == "login":
                if not profile:
                    return JsonResponse(
                        {"success": False, "error": "No account found. Create an account first."},
                        status=404,
                    )
                user = profile.user
            else:
                if profile:
                    return JsonResponse(
                        {"success": False, "error": "An account already exists with this phone. Sign in instead."},
                        status=409,
                    )
                if User.objects.filter(email__iexact=email).exists():
                    return JsonResponse(
                        {"success": False, "error": "An account already exists with this email. Sign in instead."},
                        status=409,
                    )

                username = phone.lstrip("+")
                if User.objects.filter(username=username).exists():
                    return JsonResponse(
                        {"success": False, "error": "An account already exists with this phone. Sign in instead."},
                        status=409,
                    )
                try:
                    with transaction.atomic():
                        user = User.objects.create_user(
                            username=username,
                            email=email,
                            first_name=name,
                        )
                        CustomerProfile.objects.create(user=user, phone=phone)
                except IntegrityError:
                    return JsonResponse(
                        {"success": False, "error": "An account already exists with this phone or email."},
                        status=409,
                    )

        login(request, user)
        return JsonResponse(
            {
                "success": True,
                "user": {
                    "id": user.id,
                    "name": user.first_name,
                    "email": user.email,
                    "phone": phone,
                },
            }
        )
    except (json.JSONDecodeError, TypeError, ValueError):
        return JsonResponse(
            {"success": False, "error": "Invalid OTP verification request."},
            status=400,
        )



@require_http_methods(["GET", "POST", "DELETE"])
def wishlist_api(request):

    # API should return JSON instead of redirecting
    # unauthenticated users to /accounts/login/
    if not request.user.is_authenticated:
        return JsonResponse(
            {
                "success": False,
                "error": "Authentication required",
            },
            status=401,
        )

    if request.method == "GET":

        wishlist_items = Wishlist.objects.filter(
            user=request.user
        ).select_related("product")

        data = []

        for item in wishlist_items:
            product = item.product

            image = (
                request.build_absolute_uri(product.image.url)
                if product.image
                else ""
            )

            data.append(
                {
                    "id": product.id,
                    "name": product.name,
                    "price": float(product.price),
                    "originalPrice": (
                        float(product.original_price)
                        if product.original_price is not None
                        else None
                    ),
                    "image": image,
                    "stock": product.stock,
                    "badge": product.badge,
                }
            )

        return JsonResponse(
            {
                "success": True,
                "items": data,
            }
        )

    try:
        data = json.loads(request.body)
        product_id = data.get("product_id")

        if not product_id:
            return JsonResponse(
                {
                    "success": False,
                    "error": "Product ID is required",
                },
                status=400,
            )

        product = Product.objects.get(id=product_id)

    except Product.DoesNotExist:
        return JsonResponse(
            {
                "success": False,
                "error": "Product not found",
            },
            status=404,
        )

    except (json.JSONDecodeError, TypeError):
        return JsonResponse(
            {
                "success": False,
                "error": "Invalid request",
            },
            status=400,
        )

    if request.method == "POST":

        wishlist_item, created = Wishlist.objects.get_or_create(
            user=request.user,
            product=product,
        )

        return JsonResponse(
            {
                "success": True,
                "added": True,
                "created": created,
            }
        )

    if request.method == "DELETE":

        deleted, _ = Wishlist.objects.filter(
            user=request.user,
            product=product,
        ).delete()

        return JsonResponse(
            {
                "success": True,
                "removed": deleted > 0,
            }
        )
@require_http_methods(["GET", "POST"])
def me(request):
    if not request.user.is_authenticated:
        return JsonResponse(
            {"success": False, "error": "Sign in to view your account."},
            status=401,
        )

    user = request.user
    profile = getattr(user, "customer_profile", None)

    if request.method == "POST":
        try:
            data = json.loads(request.body)
        except (json.JSONDecodeError, TypeError):
            return JsonResponse(
                {"success": False, "error": "Invalid profile data."},
                status=400,
            )
        if not isinstance(data, dict):
            return JsonResponse(
                {"success": False, "error": "Invalid profile data."},
                status=400,
            )

        fields = ("name", "phone", "address", "city", "state", "pin")
        if any(key in data and not isinstance(data[key], str) for key in fields):
            return JsonResponse(
                {"success": False, "error": "Profile fields must be text."},
                status=400,
            )

        name = data.get("name", user.first_name).strip()
        phone_input = data.get("phone", profile.phone if profile else "").strip()
        phone_digits = re.sub(r"\D", "", phone_input)
        if len(phone_digits) == 10:
            phone_digits = f"91{phone_digits}"
        if not name or len(phone_digits) != 12 or not phone_digits.startswith("91"):
            return JsonResponse(
                {"success": False, "error": "Enter a name and valid Indian phone number."},
                status=400,
            )
        phone = f"+{phone_digits}"
        if CustomerProfile.objects.filter(phone=phone).exclude(user=user).exists():
            return JsonResponse(
                {"success": False, "error": "This phone number is already linked to another account."},
                status=409,
            )

        address_fields = ("address", "city", "state", "pin")
        address_values = {
            key: data.get(key, getattr(profile, key, "")).strip()
            for key in address_fields
        }
        if any(address_values.values()) and (
            not all(address_values.values())
            or not re.fullmatch(r"\d{6}", address_values["pin"])
        ):
            return JsonResponse(
                {"success": False, "error": "Enter a complete address and 6-digit PIN code."},
                status=400,
            )

        user.first_name = name
        user.save(update_fields=["first_name"])
        profile, _ = CustomerProfile.objects.update_or_create(
            user=user,
            defaults={"phone": phone, **address_values},
        )

    return JsonResponse({
        "success": True,
        "user": {
            "id": user.id,
            "name": user.first_name,
            "email": user.email,
            "phone": profile.phone if profile else "",
            "address": profile.address if profile else "",
            "city": profile.city if profile else "",
            "state": profile.state if profile else "",
            "pin": profile.pin if profile else "",
        }
    })