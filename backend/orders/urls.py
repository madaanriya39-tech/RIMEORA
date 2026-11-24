from django.urls import path
from .views import (
    admin_customers,
    admin_orders,
    admin_overview,
    admin_products,
    create_order,
    my_order_detail,
    my_orders,
    update_admin_order,
)

urlpatterns = [
    path("create/", create_order, name="create_order"),
    path("mine/", my_orders, name="my_orders"),
    path("mine/<int:order_id>/", my_order_detail, name="my_order_detail"),
    path("admin/overview/", admin_overview, name="admin_overview"),
    path("admin/orders/", admin_orders, name="admin_orders"),
    path("admin/orders/<int:order_id>/", update_admin_order, name="update_admin_order"),
    path("admin/products/", admin_products, name="admin_products"),
    path("admin/customers/", admin_customers, name="admin_customers"),
]