from pathlib import Path
from tempfile import TemporaryDirectory

from django.contrib.auth.models import User
from django.test import TestCase, override_settings
from django.core.management import call_command

from orders.models import Order
from orders.models import OrderItem
from products.models import Product


class OrderApiTests(TestCase):
    def setUp(self):
        self.product = Product.objects.create(
            name="Everyday earrings",
            price="100.00",
            category="EARRINGS",
            stock=3,
        )
        self.payload = {
            "customer_name": "Test Buyer",
            "email": "buyer@example.com",
            "phone": "9876543210",
            "address": "12 Test Street",
            "city": "Mumbai",
            "state": "Maharashtra",
            "pin": "400001",
            "coupon": "RIMEORA10",
            "payment_method": "cod",
            "items": [{"product_id": self.product.id, "quantity": 2, "price": 1}],
            "total": 1,
        }

    def test_create_order_uses_server_price_and_reduces_stock(self):
        response = self.client.post(
            "/api/orders/create/",
            data=self.payload,
            content_type="application/json",
        )

        self.assertEqual(response.status_code, 201)
        result = response.json()
        self.assertEqual(result["total_amount"], 239.0)
        self.assertEqual(result["payment_status"], "PENDING")
        self.assertEqual(self.product.__class__.objects.get(pk=self.product.pk).stock, 1)

        order = Order.objects.get(pk=result["order_id"])
        self.assertEqual(order.subtotal, 200)
        self.assertEqual(order.shipping, 59)
        self.assertEqual(order.discount, 20)
        self.assertEqual(order.items.get().product_name, "Everyday earrings")

    def test_coupon_does_not_discount_mystery_jar(self):
        mystery_jar = Product.objects.create(
            name="RIMEORA Little Mystery Jar",
            price="1599.00",
            category="MYSTERY JEWELLERY",
            stock=3,
        )
        self.payload["items"] = [{"product_id": mystery_jar.id, "quantity": 1}]

        response = self.client.post(
            "/api/orders/create/",
            data=self.payload,
            content_type="application/json",
        )

        self.assertEqual(response.status_code, 201)
        order = Order.objects.get(pk=response.json()["order_id"])
        self.assertEqual(order.subtotal, 1599)
        self.assertEqual(order.discount, 0)
        self.assertEqual(order.coupon, "")
        self.assertEqual(order.total_amount, 1599)

    def test_coupon_only_discounts_non_mystery_items_in_mixed_order(self):
        mystery_jar = Product.objects.create(
            name="RIMEORA Little Mystery Jar",
            price="1599.00",
            category="MYSTERY JEWELLERY",
            stock=3,
        )
        self.payload["items"] = [
            {"product_id": mystery_jar.id, "quantity": 1},
            {"product_id": self.product.id, "quantity": 1},
        ]

        response = self.client.post(
            "/api/orders/create/",
            data=self.payload,
            content_type="application/json",
        )

        self.assertEqual(response.status_code, 201)
        order = Order.objects.get(pk=response.json()["order_id"])
        self.assertEqual(order.subtotal, 1699)
        self.assertEqual(order.discount, 10)
        self.assertEqual(order.total_amount, 1689)

    def test_rejects_unverified_online_payment(self):
        self.payload["payment_method"] = "card"
        response = self.client.post(
            "/api/orders/create/",
            data=self.payload,
            content_type="application/json",
        )

        self.assertEqual(response.status_code, 400)
        self.assertEqual(Order.objects.count(), 0)
        self.product.refresh_from_db()
        self.assertEqual(self.product.stock, 3)

    def test_rejects_overlapping_quantities_for_same_product(self):
        self.payload["items"] = [
            {"product_id": self.product.id, "quantity": 2},
            {"product_id": self.product.id, "quantity": 2},
        ]
        response = self.client.post(
            "/api/orders/create/",
            data=self.payload,
            content_type="application/json",
        )

        self.assertEqual(response.status_code, 400)
        self.assertEqual(Order.objects.count(), 0)
        self.product.refresh_from_db()
        self.assertEqual(self.product.stock, 3)

    def test_signed_in_customer_can_only_view_their_own_orders(self):
        owner = User.objects.create_user(username="buyer", password="test-password")
        other_user = User.objects.create_user(username="other", password="test-password")
        self.client.force_login(owner)
        self.client.post(
            "/api/orders/create/",
            data=self.payload,
            content_type="application/json",
        )
        own_orders = self.client.get("/api/orders/mine/")
        self.assertEqual(own_orders.status_code, 200)
        self.assertEqual(len(own_orders.json()["orders"]), 1)

        self.client.force_login(other_user)
        detail = self.client.get(f"/api/orders/mine/{own_orders.json()['orders'][0]['id']}/")
        self.assertEqual(detail.status_code, 404)

    def test_guest_cannot_read_customer_order_history(self):
        response = self.client.get("/api/orders/mine/")
        self.assertEqual(response.status_code, 401)


class AdminDashboardApiTests(TestCase):
    def setUp(self):
        self.product = Product.objects.create(
            name="Admin test necklace",
            price="250.00",
            category="NECKLACES",
            stock=1,
        )
        self.order = Order.objects.create(
            customer_name="Dashboard Buyer",
            email="buyer@example.com",
            phone="9876543210",
            address="1 Test Road",
            city="Mumbai",
            state="Maharashtra",
            pin="400001",
            subtotal="250.00",
            shipping="0.00",
            discount="0.00",
            total_amount="250.00",
            payment_method="cod",
            payment_status="PENDING",
            status="CONFIRMED",
        )
        OrderItem.objects.create(
            order=self.order,
            product=self.product,
            product_name=self.product.name,
            quantity=1,
            price=self.product.price,
        )

    def test_guest_is_denied_admin_data(self):
        response = self.client.get("/api/orders/admin/orders/")

        self.assertEqual(response.status_code, 401)
        self.assertNotIn("orders", response.json())

    def test_customer_is_denied_admin_data(self):
        customer = User.objects.create_user(
            username="customer-user",
            password="test-password",
        )
        self.client.force_login(customer)

        response = self.client.get("/api/orders/admin/overview/")

        self.assertEqual(response.status_code, 403)

    def test_admin_session_endpoint_verifies_and_logs_out_admin(self):
        admin = User.objects.create(
            username="dashboard-admin",
            email="admin@example.com",
            is_staff=True,
            is_superuser=True,
        )
        self.client.force_login(admin)

        session = self.client.get("/api/accounts/admin-session/")
        self.assertEqual(session.status_code, 200)
        self.assertTrue(session.json()["authenticated"])

        logout = self.client.post(
            "/api/accounts/admin-session/",
            data="{}",
            content_type="application/json",
        )
        self.assertEqual(logout.status_code, 200)
        self.assertEqual(self.client.get("/api/accounts/admin-session/").status_code, 401)

    def test_staff_admin_can_view_dashboard_and_update_order(self):
        admin = User.objects.create_superuser(
            username="dashboard-admin",
            email="admin@example.com",
            password="test-password",
        )
        self.client.force_login(admin)

        overview = self.client.get("/api/orders/admin/overview/")
        self.assertEqual(overview.status_code, 200)
        self.assertEqual(overview.json()["cod_outstanding"], 250.0)
        self.assertEqual(overview.json()["total_orders"], 1)

        update = self.client.post(
            f"/api/orders/admin/orders/{self.order.id}/",
            data={"status": "CANCELLED"},
            content_type="application/json",
        )
        self.assertEqual(update.status_code, 200)
        self.order.refresh_from_db()
        self.product.refresh_from_db()
        self.assertEqual(self.order.status, "CANCELLED")
        self.assertEqual(self.product.stock, 2)

    def test_rejects_invalid_admin_order_status(self):
        admin = User.objects.create_superuser(
            username="dashboard-admin",
            email="admin@example.com",
            password="test-password",
        )
        self.client.force_login(admin)

        response = self.client.post(
            f"/api/orders/admin/orders/{self.order.id}/",
            data={"status": "SHIPPED;DROP"},
            content_type="application/json",
        )

        self.assertEqual(response.status_code, 400)


class StarterCatalogueTests(TestCase):
    def test_seed_command_populates_an_empty_catalogue_once(self):
        with TemporaryDirectory() as media_root:
            with override_settings(MEDIA_ROOT=media_root):
                call_command("seed_catalogue", verbosity=0)
                self.assertTrue(
                    (Path(media_root) / "products" / "white-snake-watch.png").exists()
                )
                self.assertEqual(Product.objects.count(), 13)

                Product.objects.filter(pk=1).update(name="Admin-edited product")
                call_command("seed_catalogue", verbosity=0)
                self.assertEqual(Product.objects.count(), 13)
                self.assertEqual(Product.objects.get(pk=1).name, "Admin-edited product")
