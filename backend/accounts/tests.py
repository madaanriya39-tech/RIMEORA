from datetime import timedelta
from unittest.mock import Mock, patch

from django.conf import settings
from django.contrib.auth.hashers import check_password, make_password
from django.contrib.auth.models import User
from django.test import Client, TestCase, override_settings
from django.utils import timezone

from accounts.models import CustomerProfile, OTPVerification
from products.models import Product


class WishlistCsrfTests(TestCase):
    def test_authenticated_user_can_add_and_remove_with_csrf(self):
        user = User.objects.create_user(username="wishlist-user", password="test-password")
        product = Product.objects.create(
            name="Test earrings",
            price="25.00",
            category="earrings",
        )
        client = Client(enforce_csrf_checks=True)
        client.force_login(user)
        origin = "http://localhost:8443"

        csrf_response = client.get("/api/accounts/csrf/", HTTP_ORIGIN=origin)
        csrf_token = csrf_response.json()["csrfToken"]

        add_response = client.post(
            "/api/accounts/wishlist/",
            data={"product_id": product.id},
            content_type="application/json",
            HTTP_ORIGIN=origin,
            HTTP_X_CSRFTOKEN=csrf_token,
        )
        self.assertEqual(add_response.status_code, 200)
        self.assertTrue(add_response.json()["added"])

        remove_response = client.delete(
            "/api/accounts/wishlist/",
            data={"product_id": product.id},
            content_type="application/json",
            HTTP_ORIGIN=origin,
            HTTP_X_CSRFTOKEN=csrf_token,
        )
        self.assertEqual(remove_response.status_code, 200)
        self.assertTrue(remove_response.json()["removed"])


class CustomerAuthenticationTests(TestCase):
    def test_profile_and_address_are_saved_on_server(self):
        user = User.objects.create_user(
            username="profile-user",
            password="test-password",
            email="profile@example.com",
        )
        CustomerProfile.objects.create(user=user, phone="+919876543210")
        self.client.force_login(user)

        response = self.client.post(
            "/api/accounts/me/",
            data={
                "name": "Profile Customer",
                "phone": "9876543210",
                "address": "12 Test Street",
                "city": "Mumbai",
                "state": "Maharashtra",
                "pin": "400001",
            },
            content_type="application/json",
        )

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json()["user"]["address"], "12 Test Street")
        user.refresh_from_db()
        self.assertEqual(user.first_name, "Profile Customer")

    def test_guest_cannot_read_or_update_profile(self):
        response = self.client.get("/api/accounts/me/")
        self.assertEqual(response.status_code, 401)

        response = self.client.post(
            "/api/accounts/me/",
            data={"name": "Guest", "phone": "9876543210"},
            content_type="application/json",
        )
        self.assertEqual(response.status_code, 401)

    def test_logout_clears_django_session(self):
        user = User.objects.create_user(
            username="logout-user",
            password="test-password",
        )
        self.client.force_login(user)

        response = self.client.post("/api/accounts/logout/")

        self.assertEqual(response.status_code, 200)
        self.assertNotIn("_auth_user_id", self.client.session)

    def test_admin_login_creates_admin_session(self):
        user = User.objects.create_superuser(
            username="store-admin",
            email="admin@example.com",
            password="secure-test-password",
        )

        response = self.client.post(
            "/api/admin/login/",
            data={
                "username": "admin@example.com",
                "password": "secure-test-password",
            },
            content_type="application/json",
        )

        self.assertEqual(response.status_code, 200)
        self.assertTrue(response.json()["success"])
        self.assertEqual(int(self.client.session["_auth_user_id"]), user.id)


class TextBeeOtpAuthenticationTests(TestCase):
    @override_settings(TEXTBEE_API_KEY="test-key", TEXTBEE_DEVICE_ID="")
    @patch("accounts.views.requests.post")
    def test_send_generates_hashed_code_and_calls_textbee(self, post):
        post.return_value = Mock(ok=True)
        post.return_value.json.return_value = {"success": True}

        response = self.client.post(
            "/api/accounts/send-otp/",
            data={"phone": "9876543210"},
            content_type="application/json",
        )

        self.assertEqual(response.status_code, 200)
        record = OTPVerification.objects.get(phone="+919876543210")
        self.assertTrue(record.otp_hash.startswith("pbkdf2_sha256$"))
        lifetime = (record.expires_at - record.created_at).total_seconds()
        self.assertGreaterEqual(lifetime, 297)
        self.assertLessEqual(lifetime, 301)

        sms_payload = post.call_args.kwargs["json"]
        self.assertEqual(sms_payload["recipients"], ["+919876543210"])
        self.assertTrue(sms_payload["message"].startswith("RIMEORA:"))
        code = sms_payload["message"].split("code is ")[1].split(".")[0]
        self.assertRegex(code, r"^\d{6}$")
        self.assertTrue(check_password(code, record.otp_hash))

    @override_settings(TEXTBEE_API_KEY="")
    def test_send_fails_closed_when_textbee_is_not_configured(self):
        response = self.client.post(
            "/api/accounts/send-otp/",
            data={"phone": "9876543210"},
            content_type="application/json",
        )
        self.assertEqual(response.status_code, 503)

    def test_wrong_attempts_are_limited_and_code_is_consumed(self):
        record = OTPVerification.objects.create(
            phone="+919876543210",
            otp_hash=make_password("123456"),
            expires_at=timezone.now() + timedelta(minutes=5),
        )

        for attempt in range(5):
            response = self.client.post(
                "/api/accounts/verify-otp/",
                data={"phone": "9876543210", "otp": "000000", "mode": "login"},
                content_type="application/json",
            )
            self.assertEqual(response.status_code, 400)
            record.refresh_from_db()
            self.assertEqual(record.attempts, attempt + 1)

        self.assertTrue(record.is_verified)

    @override_settings(TEXTBEE_API_KEY="test-key", TEXTBEE_DEVICE_ID="")
    @patch("accounts.views.requests.post")
    def test_valid_code_logs_in_once_and_replay_is_rejected(self, post):
        post.return_value = Mock(ok=True)
        post.return_value.json.return_value = {"success": True}
        user = User.objects.create_user(
            username="919876543210",
            email="customer@example.com",
            first_name="Customer",
        )
        CustomerProfile.objects.create(user=user, phone="+919876543210")

        self.client.post(
            "/api/accounts/send-otp/",
            data={"phone": "9876543210"},
            content_type="application/json",
        )
        sms_payload = post.call_args.kwargs["json"]
        code = sms_payload["message"].split("code is ")[1].split(".")[0]

        payload = {"phone": "9876543210", "otp": code, "mode": "login"}
        response = self.client.post(
            "/api/accounts/verify-otp/",
            data=payload,
            content_type="application/json",
        )
        self.assertEqual(response.status_code, 200)
        self.assertEqual(int(self.client.session["_auth_user_id"]), user.id)

        replay = self.client.post(
            "/api/accounts/verify-otp/",
            data=payload,
            content_type="application/json",
        )
        self.assertEqual(replay.status_code, 400)

    def test_expired_code_is_rejected(self):
        OTPVerification.objects.create(
            phone="+919876543210",
            otp_hash=make_password("123456"),
            expires_at=timezone.now() - timedelta(seconds=1),
        )

        response = self.client.post(
            "/api/accounts/verify-otp/",
            data={"phone": "9876543210", "otp": "123456", "mode": "login"},
            content_type="application/json",
        )
        self.assertEqual(response.status_code, 400)

    @override_settings(TEXTBEE_API_KEY="test-key", TEXTBEE_DEVICE_ID="")
    @patch("accounts.views.requests.post")
    def test_registration_creates_account_after_code_verification(self, post):
        post.return_value = Mock(ok=True)
        post.return_value.json.return_value = {"success": True}
        self.client.post(
            "/api/accounts/send-otp/",
            data={"phone": "9876543210"},
            content_type="application/json",
        )
        sms_payload = post.call_args.kwargs["json"]
        code = sms_payload["message"].split("code is ")[1].split(".")[0]

        response = self.client.post(
            "/api/accounts/verify-otp/",
            data={
                "phone": "9876543210",
                "otp": code,
                "mode": "register",
                "name": "New Customer",
                "email": "new@example.com",
            },
            content_type="application/json",
        )
        self.assertEqual(response.status_code, 200)
        self.assertTrue(
            CustomerProfile.objects.filter(phone="+919876543210").exists()
        )

    def test_send_otp_requires_csrf_token(self):
        client = Client(enforce_csrf_checks=True)
        response = client.post(
            "/api/accounts/send-otp/",
            data={"phone": "9876543210"},
            content_type="application/json",
            HTTP_ORIGIN="http://localhost:8443",
        )
        self.assertEqual(response.status_code, 403)
