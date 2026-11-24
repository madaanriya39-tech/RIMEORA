from django.contrib import admin
from .models import Product


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = (
        "id",
        "name",
        "price",
        "category",
        "stock",
        "is_new",
        "is_best",
    )
    list_filter = ("category", "is_new", "is_best")
    search_fields = ("name", "category")
    list_editable = ("price", "stock", "is_new", "is_best")
    list_per_page = 50