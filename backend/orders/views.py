from decimal import Decimal, InvalidOperation
from functools import wraps
import json
import re

from django.contrib.auth import get_user_model
from django.http import JsonResponse
from django.db import transaction
from django.db.models import Count, Q, Sum
from django.shortcuts import get_object_or_404
from django.core.exceptions import ValidationError
from django.core.validators import validate_email
from django.views.decorators.http import require_GET, require_POST

from .models import Order, OrderItem
from products.models import Product


def _is_mystery_jar(product):
    normalized_name = re.sub(r"[^a-z]", "", product.name.lower())
    normalized_category = re.sub(r"[^a-z]", "", product.category.lower())
    return any(
        "mystery" in value and "jar" in value
        for value in (normalized_name, normalized_category)
    )


def admin_api_required(view):
    @wraps(view)
    def wrapped(request, *args, **kwargs):
        if not request.user.is_authenticated:
            return JsonResponse({"error": "Admin sign-in required."}, status=401)
        if not request.user.is_staff or not request.user.is_superuser:
            return JsonResponse({"error": "Admin access denied."}, status=403)
        return view(request, *args, **kwargs)

    return wrapped


@require_POST
def create_order(request):
    try:
        data = json.loads(request.body)
        if not isinstance(data, dict):
            return JsonResponse({"error": "Order data must be an object"}, status=400)

        raw_values = (
            data.get("customer_name", ""),
            data.get("email", ""),
            data.get("phone", ""),
            data.get("address", ""),
            data.get("city", ""),
            data.get("state", ""),
            data.get("pin", ""),
            data.get("coupon", ""),
            data.get("payment_method", ""),
        )
        if not all(isinstance(value, str) for value in raw_values):
            return JsonResponse({"error": "Invalid customer information"}, status=400)

        customer_name, email, phone, address, city, state, pin, coupon, payment_method = (
            value.strip() for value in raw_values
        )
        items = data.get("items", [])
        coupon = coupon.upper()
        payment_method = payment_method.lower()

        if not all((customer_name, email, phone, address, city, state, pin)) or not items:
            return JsonResponse(
                {"error": "Missing required order information"},
                status=400
            )
        try:
            validate_email(email)
        except ValidationError:
            return JsonResponse({"error": "Enter a valid email address"}, status=400)
        if not re.fullmatch(r"[6-9]\d{9}", phone) or not re.fullmatch(r"\d{6}", pin):
            return JsonResponse(
                {"error": "Enter a valid Indian phone number and 6-digit PIN code"},
                status=400,
            )

        if payment_method != "cod":
            return JsonResponse(
                {"error": "Online payments are not available yet. Select Cash on Delivery."},
                status=400,
            )

        if not isinstance(items, list):
            return JsonResponse({"error": "Order items must be a list"}, status=400)

        with transaction.atomic():
            subtotal = Decimal("0.00")
            coupon_eligible_subtotal = Decimal("0.00")
            requested_quantities = {}

            for item in items:
                if not isinstance(item, dict):
                    return JsonResponse({"error": "Invalid order item"}, status=400)
                product_id = item.get("product_id")
                try:
                    product_id = int(product_id)
                    quantity = int(item.get("quantity", 0))
                except (ValueError, TypeError):
                    return JsonResponse({"error": "Invalid product quantity"}, status=400)

                if product_id <= 0 or quantity <= 0:
                    return JsonResponse(
                        {"error": "Invalid product or quantity"},
                        status=400
                    )

                requested_quantities[product_id] = (
                    requested_quantities.get(product_id, 0) + quantity
                )

            products_to_order = []
            for product_id, quantity in requested_quantities.items():
                product = Product.objects.select_for_update().get(id=product_id)

                if product.stock < quantity:
                    return JsonResponse(
                        {
                            "error": f"Only {product.stock} left for {product.name}"
                        },
                        status=400
                    )

                products_to_order.append((product, quantity))
                subtotal += product.price * quantity
                if not _is_mystery_jar(product):
                    coupon_eligible_subtotal += product.price * quantity

            shipping = Decimal("0.00") if subtotal >= Decimal("599.00") else Decimal("59.00")
            discount = (
                (coupon_eligible_subtotal * Decimal("0.10")).quantize(Decimal("1"))
                if coupon == "RIMEORA10" and coupon_eligible_subtotal > 0
                else Decimal("0.00")
            )
            total_amount = subtotal + shipping - discount

            order = Order.objects.create(
                user=request.user if request.user.is_authenticated else None,
                customer_name=customer_name,
                email=email,
                phone=phone,
                address=address,
                city=city,
                state=state,
                pin=pin,
                subtotal=subtotal,
                shipping=shipping,
                discount=discount,
                coupon=coupon if discount else "",
                total_amount=total_amount,
                payment_method="cod",
                payment_status="PENDING",
                status="CONFIRMED",
            )

            for product, quantity in products_to_order:
                OrderItem.objects.create(
                    order=order,
                    product=product,
                    quantity=quantity,
                    product_name=product.name,
                    price=product.price,
                )

                product.stock -= quantity
                product.save(update_fields=["stock"])

        return JsonResponse(
            {
                "success": True,
                "order_id": order.id,
                "order_number": f"RIM-{order.id:06d}",
                "created_at": order.created_at.isoformat(),
                "total_amount": float(total_amount),
                "payment_status": order.payment_status,
                "message": "Order placed successfully"
            },
            status=201
        )

    except Product.DoesNotExist:
        return JsonResponse(
            {"error": "Product not found"},
            status=404
        )

    except (ValueError, TypeError, json.JSONDecodeError, InvalidOperation):
        return JsonResponse(
            {"error": "Invalid order data"},
            status=400
        )


@require_GET
def my_orders(request):
    if not request.user.is_authenticated:
        return JsonResponse({"error": "Sign in to view your orders."}, status=401)

    orders = (
        Order.objects.filter(user=request.user)
        .prefetch_related("items")
        .order_by("-created_at")
    )
    return JsonResponse({"orders": [_serialize_order(order) for order in orders]})


@require_GET
def my_order_detail(request, order_id):
    if not request.user.is_authenticated:
        return JsonResponse({"error": "Sign in to view your orders."}, status=401)

    order = get_object_or_404(Order, id=order_id, user=request.user)
    return JsonResponse({"order": _serialize_order(order)})


def _serialize_order(order):
    return {
        "id": order.id,
        "order_number": f"RIM-{order.id:06d}",
        "created_at": order.created_at.isoformat(),
        "customer_name": order.customer_name,
        "email": order.email,
        "phone": order.phone,
        "address": order.address,
        "city": order.city,
        "state": order.state,
        "pin": order.pin,
        "subtotal": float(order.subtotal),
        "shipping": float(order.shipping),
        "discount": float(order.discount),
        "coupon": order.coupon,
        "total_amount": float(order.total_amount),
        "status": order.status,
        "payment_method": order.payment_method,
        "payment_status": order.payment_status,
        "items": [
            {
                "product_id": item.product_id,
                "name": item.product_name or item.product.name,
                "quantity": item.quantity,
                "price": float(item.price),
            }
            for item in order.items.all()
        ],
    }


@admin_api_required
@require_GET
def admin_overview(request):
    orders = Order.objects.all()
    order_totals = orders.aggregate(
        revenue=Sum("total_amount", filter=Q(payment_status="PAID")),
        outstanding=Sum(
            "total_amount",
            filter=Q(payment_status="PENDING", payment_method="cod"),
        ),
    )
    delivery = {
        status: orders.filter(status=status).count()
        for status, _label in Order.STATUS_CHOICES
    }
    return JsonResponse({
        "total_orders": orders.count(),
        "paid_revenue": float(order_totals["revenue"] or 0),
        "cod_outstanding": float(order_totals["outstanding"] or 0),
        "customers": get_user_model().objects.filter(
            customer_profile__isnull=False
        ).count(),
        "products": Product.objects.count(),
        "low_stock": Product.objects.filter(stock__lte=5).count(),
        "stock_units": Product.objects.aggregate(total=Sum("stock"))["total"] or 0,
        "delivery": delivery,
    })


@admin_api_required
@require_GET
def admin_orders(request):
    orders = Order.objects.prefetch_related("items").order_by("-created_at")
    return JsonResponse({"orders": [_serialize_order(order) for order in orders]})


@admin_api_required
@require_POST
def update_admin_order(request, order_id):
    try:
        data = json.loads(request.body)
        if not isinstance(data, dict):
            return JsonResponse({"error": "Invalid order update."}, status=400)
        requested_status = data.get("status")
        requested_payment_status = data.get("payment_status")
        valid_statuses = {value for value, _label in Order.STATUS_CHOICES}
        valid_payment_statuses = {
            value for value, _label in Order.PAYMENT_STATUS_CHOICES
        }
        if (
            requested_status is None
            and requested_payment_status is None
        ) or (
            requested_status is not None
            and requested_status not in valid_statuses
        ) or (
            requested_payment_status is not None
            and requested_payment_status not in valid_payment_statuses
        ):
            return JsonResponse({"error": "Invalid order status."}, status=400)

        with transaction.atomic():
            order = get_object_or_404(
                Order.objects.select_for_update().prefetch_related("items"),
                id=order_id,
            )
            if requested_status is not None:
                if order.status == "CANCELLED" and requested_status != "CANCELLED":
                    return JsonResponse(
                        {"error": "Cancelled orders cannot be reopened."},
                        status=400,
                    )
                if requested_status == "CANCELLED" and order.status != "CANCELLED":
                    for item in order.items.all():
                        product = Product.objects.select_for_update().get(
                            pk=item.product_id
                        )
                        product.stock += item.quantity
                        product.save(update_fields=["stock"])
                order.status = requested_status
            if requested_payment_status is not None:
                order.payment_status = requested_payment_status
            order.save(update_fields=["status", "payment_status"])

        return JsonResponse({"success": True, "order": _serialize_order(order)})
    except (json.JSONDecodeError, TypeError):
        return JsonResponse({"error": "Invalid order update."}, status=400)


@admin_api_required
@require_GET
def admin_products(request):
    products = Product.objects.all().order_by("name")
    return JsonResponse({
        "products": [
            {
                "id": product.id,
                "name": product.name,
                "category": product.category,
                "price": float(product.price),
                "stock": product.stock,
            }
            for product in products
        ]
    })


@admin_api_required
@require_GET
def admin_customers(request):
    users = (
        get_user_model().objects.filter(customer_profile__isnull=False)
        .annotate(order_count=Count("store_orders"))
        .select_related("customer_profile")
        .order_by("first_name", "username")
    )
    return JsonResponse({
        "customers": [
            {
                "id": user.id,
                "name": user.first_name,
                "email": user.email,
                "phone": user.customer_profile.phone,
                "orders": user.order_count,
            }
            for user in users
        ]
    })