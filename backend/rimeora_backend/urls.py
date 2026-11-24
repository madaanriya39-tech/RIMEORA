from django.contrib import admin
from django.urls import path, include, re_path
from django.conf import settings
from django.conf.urls.static import static
from django.views.static import serve

from django.contrib.auth import authenticate, get_user_model, login
from django.http import JsonResponse
from django.views.decorators.http import require_POST
import json


@require_POST
def admin_login(request):
    try:
        data = json.loads(request.body)

        identifier = data.get("username", "")
        password = data.get("password", "")
        if not isinstance(identifier, str) or not isinstance(password, str):
            return JsonResponse(
                {"success": False, "error": "Invalid login data"},
                status=400,
            )
        identifier = identifier.strip()
        if not identifier or not password:
            return JsonResponse(
                {"success": False, "error": "Email and password are required"},
                status=400,
            )

        user_model = get_user_model()
        matching_user = (
            user_model.objects.filter(email__iexact=identifier).first()
            if "@" in identifier
            else None
        )
        username = matching_user.get_username() if matching_user else identifier

        user = authenticate(
            request,
            username=username,
            password=password
        )

        if user is None:
            return JsonResponse(
                {
                    "success": False,
                    "error": "Invalid admin credentials"
                },
                status=401
            )

        if not user.is_staff or not user.is_superuser:
            return JsonResponse(
                {
                    "success": False,
                    "error": "Admin access denied"
                },
                status=403
            )

        login(request, user)

        return JsonResponse({
            "success": True,
            "message": "Admin login successful"
        })

    except (json.JSONDecodeError, TypeError):
        return JsonResponse(
            {
                "success": False,
                "error": "Invalid request"
            },
            status=400
        )


urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/products/", include("products.urls")),
    path("api/orders/", include("orders.urls")),
    path("api/accounts/", include("accounts.urls")),
    path("api/admin/login/", admin_login, name="admin_login"),
]


urlpatterns += static(
    settings.MEDIA_URL,
    document_root=settings.MEDIA_ROOT
)

if not settings.DEBUG:
    urlpatterns += [
        re_path(
            r"^media/(?P<path>.*)$",
            serve,
            {"document_root": settings.MEDIA_ROOT},
        ),
    ]