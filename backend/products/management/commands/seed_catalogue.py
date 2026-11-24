import shutil
from pathlib import Path

from django.conf import settings
from django.core.management import BaseCommand, call_command

from products.models import Product


class Command(BaseCommand):
    help = "Copy initial product images to persistent media storage and seed an empty catalogue."

    def handle(self, *args, **options):
        source_root = Path(settings.BASE_DIR) / "media"
        media_root = Path(settings.MEDIA_ROOT)
        media_root.mkdir(parents=True, exist_ok=True)

        if source_root.resolve() != media_root.resolve():
            for source in source_root.rglob("*"):
                if not source.is_file():
                    continue
                destination = media_root / source.relative_to(source_root)
                destination.parent.mkdir(parents=True, exist_ok=True)
                if not destination.exists():
                    shutil.copy2(source, destination)

        if not Product.objects.exists():
            call_command("loaddata", "products")
            self.stdout.write(self.style.SUCCESS("Loaded the starter product catalogue."))
        else:
            self.stdout.write("Existing product catalogue found; leaving it unchanged.")
