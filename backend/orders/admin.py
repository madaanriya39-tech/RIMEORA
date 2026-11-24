from django.contrib import admin
from .models import Order, OrderItem


class OrderItemInline(admin.TabularInline):
    model = OrderItem
    extra = 0
    readonly_fields = ("product", "product_name", "quantity", "price")


@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
    list_display = (
        "id",
        "customer_name",
        "phone",
        "total_amount",
        "payment_status",
        "status",
        "created_at",
    )
    list_filter = ("status", "payment_status", "created_at")
    search_fields = ("customer_name", "email", "phone")
    readonly_fields = ("created_at", "subtotal", "shipping", "discount", "total_amount")
    inlines = (OrderItemInline,)
    list_editable = ("payment_status", "status")
