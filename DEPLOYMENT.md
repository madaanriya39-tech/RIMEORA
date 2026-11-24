# Deploying RIMEORA

The repository includes a Render Blueprint in `render.yaml`. It creates:

- A Django API service and PostgreSQL database.
- A persistent disk for product uploads at `/var/data/media`.
- A static storefront built with Vite.
- A separate static admin frontend built in admin-only mode.

The API and both frontends use the service URLs configured in the Blueprint. The starter API service, database, and persistent disk are paid Render resources; review the current prices before creating them.

## Local admin preview

Run the Django API, then start the separate admin frontend with `npm run dev:admin`. Open `http://127.0.0.1:8444/` to see its sign-in screen. After logging in with a Django superuser, the dashboard loads real data from the local API. The normal customer frontend remains on its existing Vite port and does not include the admin routes.

## Customer OTP sign-in and registration

Customer sign-in and registration use Django-generated six-digit OTPs sent through TextBee. Django stores only a password-hashed code, expires it after five minutes, permits at most five verification attempts, enforces a 60-second resend cooldown, and limits sends per phone and per source IP. A successful code is single-use and creates a Django session; the browser does not store OTPs or login credentials. No CAPTCHA site key is needed.

TextBee's current hosted free plan is limited to one active Android device, 50 messages per day, and 300 per month. The Android phone must remain powered and online, and carrier/SIM plan charges or restrictions may still apply. This is suitable for testing and low-volume use, not a delivery guarantee for a production store. Before launch, review the [TextBee pricing and limits](https://textbee.dev/docs/pricing), ensure your carrier permits the intended business use, and move to a compliant commercial SMS provider if reliability or volume requires it.

For local development and Render, set the server-only `TEXTBEE_API_KEY` from the TextBee dashboard. `TEXTBEE_DEVICE_ID` is optional; when set, it pins sends to that registered device. Never put either value in a `VITE_` variable, frontend code, or a public repository. If the TextBee API key or device is not configured, sending OTPs fails explicitly rather than pretending the message was sent.

The OTP message body starts with `RIMEORA:`. TextBee sends through the paired Android phone's SIM, so the recipient sees that SIM's sender number/name as the SMS sender; TextBee does not provide a branded alphanumeric sender ID. To show a registered RIMEORA sender header in India, use an SMS provider that supports Indian DLT, complete its business/entity and sender-header/template registration, then integrate its credentials server-side. The sender header is subject to provider and telecom approval.

## Fix signup when it returns an HTML page

The public API must be deployed before signup can work. At the last check, `https://rimeora-api.onrender.com/api/products/` and `/api/accounts/csrf/` both returned HTTP 404, and `api.rimeora.com` did not resolve. This means the current public API service/custom domain is not serving this Django app; rebuilding the storefront alone cannot fix it.

1. In Render, check **Blueprints** and confirm the Blueprint from this repository is deployed. It must create `rimeora-api`, `rimeora-database`, `rimeora-storefront`, and `rimeora-admin`. If the Blueprint is not deployed, choose **New > Blueprint**, connect the GitHub repository containing `render.yaml`, and deploy it. Approve the paid database/API/disk resources if Render requests confirmation.
2. Open the `rimeora-api` service and wait for its deploy to succeed. Its **Root Directory** should be `backend`; the build/start commands should come from `render.yaml`. The startup migration runs before the app starts. In the service's **Environment**, set `TEXTBEE_API_KEY` and optionally `TEXTBEE_DEVICE_ID`, then redeploy. Never put these secrets in the frontend.
3. Before connecting a custom domain, test these URLs in a browser:
   - `https://rimeora-api.onrender.com/api/products/` should return product JSON.
   - `https://rimeora-api.onrender.com/api/accounts/csrf/` should return JSON containing `csrfToken`.
   A Render 404 means the service/deploy/URL is still wrong; fix that before changing the frontend.
4. In the `rimeora-api` service's **Settings > Custom Domains**, add `api.rimeora.com`. Add the exact DNS record Render displays to GoDaddy under **DNS Management**. Do not guess an IP or remove unrelated records. Wait until Render verifies the domain and HTTPS certificate.
5. In both `rimeora-storefront` and `rimeora-admin` static-site **Environment** settings, set `VITE_API_URL` to `https://api.rimeora.com` after the custom API domain works. Save and redeploy both sites: Vite embeds this setting into the built JavaScript, so changing it without rebuilding has no effect. If using the Render hostname instead, use `https://rimeora-api.onrender.com`.
6. Check the API service's `DJANGO_ALLOWED_HOSTS`, `CORS_ALLOWED_ORIGINS`, and `CSRF_TRUSTED_ORIGINS` still contain the API and frontend domains from `render.yaml`; redeploy the API after changing any of them.
7. Test signup on the deployed storefront. The first request to `/api/accounts/csrf/` must return JSON; a subsequent OTP send should either send through TextBee or show a clear JSON provider/configuration error. If it still shows the old generic HTML error, the static frontend has not been rebuilt with the latest code or its `VITE_API_URL` still points to a different service.

## Deploy from GitHub

1. Push this repository to a GitHub repository you control.
2. Create a Render account and choose **New > Blueprint**.
3. Connect the GitHub repository and deploy the Blueprint from `render.yaml`.
4. In the Render dashboard, set `TEXTBEE_API_KEY` and, optionally, `TEXTBEE_DEVICE_ID` on the API service. Keep the API key private. Never commit secrets to GitHub.
5. The Blueprint builds a separate `rimeora-admin` static site with `npm run build:admin`. It only serves the admin sign-in and dashboard; the customer storefront build no longer contains admin routes.
6. Create a Django administrator from the API service shell with `python manage.py createsuperuser`.
7. On first startup, the API copies the repository's starter product images onto the persistent disk and loads the starter catalogue if the database is empty. Add or update products at the API domain's `/admin/` page. New uploads are stored on the attached persistent disk.
8. Test product browsing, guest Cash on Delivery checkout, order stock reduction, customer sign-in/order history, and administrator order management before launch.

## Connect the GoDaddy domain

One registered domain is enough. Configure these hostnames:

- Customer storefront: `rimeora.com` and `www.rimeora.com`
- Admin frontend: `admin.rimeora.com`
- Django API: `api.rimeora.com`

In Render, add both `rimeora.com` and `www.rimeora.com` under **Custom Domains** for `rimeora-storefront`, `admin.rimeora.com` for `rimeora-admin`, and `api.rimeora.com` for `rimeora-api`. Render will show the DNS records to create for each hostname. Add the exact records it gives you in GoDaddy DNS, remove only conflicting records for those same hostnames, and wait for Render to verify each domain and issue its HTTPS certificate. Do not guess or reuse an IP address from another provider.

After Render verifies `api.rimeora.com`, set `VITE_API_URL=https://api.rimeora.com` on both static sites and redeploy/rebuild them because Vite embeds this value at build time. The Blueprint already includes the production storefront and admin origins in `CORS_ALLOWED_ORIGINS` and `CSRF_TRUSTED_ORIGINS`, and `api.rimeora.com` in `DJANGO_ALLOWED_HOSTS`. Confirm those values remain in the Render API service environment:

- `DJANGO_ALLOWED_HOSTS`: keep `rimeora-api.onrender.com` and `api.rimeora.com`.
- `CORS_ALLOWED_ORIGINS` and `CSRF_TRUSTED_ORIGINS`: keep the Render frontend origins and `https://rimeora.com`, `https://www.rimeora.com`, and `https://admin.rimeora.com`.

Redeploy the API after changing its environment variables. Using `api.rimeora.com` keeps the admin frontend and session API under the same registered domain so modern browsers can send the secure session cookie reliably. A DNS lookup currently returns `160.153.0.133` for the apex domain; verify the active website and email DNS records before changing anything, and use only the exact website records Render supplies.

The admin hostname separates the frontend, but it is not a password or security barrier by itself. Every admin API remains protected by the Django staff/superuser session check. Use a strong unique admin password and restrict superuser account creation to the owner.

## Important limitations

- Online payments are intentionally not accepted yet. Checkout currently supports Cash on Delivery only; connect and verify a payment provider before enabling UPI/card payments.
- Customer order history is associated with a signed-in Django session. Guest checkouts are saved for the store administrator but cannot be retrieved through a customer account.
- Back up the PostgreSQL database and persistent media disk. Do not use the local SQLite file as a production database.
- The production Django configuration requires a secret key, production allowed hosts, and secure HTTPS. Render generates the secret key in the Blueprint; do not expose or copy it into frontend variables.
