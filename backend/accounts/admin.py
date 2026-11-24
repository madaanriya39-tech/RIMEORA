from django.contrib import admin
from .models import CustomerProfile, OTPVerification


@admin.register(CustomerProfile)
class CustomerProfileAdmin(admin.ModelAdmin):
    list_display = ("phone", "user")


@admin.register(OTPVerification)
class OTPVerificationAdmin(admin.ModelAdmin):
    list_display = (
        "phone",
        "created_at",
        "expires_at",
        "attempts",
        "is_verified",
    )
    readonly_fields = ("created_at",)