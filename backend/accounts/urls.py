from django.urls import path

from .views import (
    wishlist_api,
    me,
    csrf_token_api,
    admin_session,
    logout_api,
    send_otp,
    verify_otp,
)

urlpatterns = [
    path("admin-session/", admin_session, name="admin_session"),
    path("logout/", logout_api, name="logout"),
    path("csrf/", csrf_token_api, name="csrf_token_api"),
    path("send-otp/", send_otp, name="send_otp"),
    path("verify-otp/", verify_otp, name="verify_otp"),

    path(
        "wishlist/",
        wishlist_api,
        name="wishlist_api",
    ),

    path(
        "me/",
        me,
        name="me",
    ),
]