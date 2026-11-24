from django.http import JsonResponse
from .models import Product



def product_list(request):
    products = Product.objects.all()

    data = []

    for p in products:
        data.append({
            "id": p.id,
            "name": p.name,
            "price": float(p.price),
            "original_price": float(p.original_price)
                if p.original_price is not None else None,
            "image": p.image.url if p.image else "",
            "category": p.category,
            "badge": p.badge,
            "is_new": p.is_new,
            "is_best": p.is_best,
            "stock": p.stock,
            "description": p.description,
        })

    return JsonResponse(data, safe=False)


def product_detail(request, pk):
    try:
        p = Product.objects.get(id=pk)
    except Product.DoesNotExist:
        return JsonResponse(
            {"error": "Product not found"},
            status=404
        )

    return JsonResponse({
        "id": p.id,
        "name": p.name,
        "price": float(p.price),
        "original_price": float(p.original_price)
            if p.original_price is not None else None,
        "image": p.image.url if p.image else "",
        "category": p.category,
        "badge": p.badge,
        "is_new": p.is_new,
        "is_best": p.is_best,
        "stock": p.stock,
        "description": p.description,
    })