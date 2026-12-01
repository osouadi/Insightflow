
#!/bin/sh
set -eu

echo "Checking dependencies..."
SVCS="reporting-svc auth-svc nginx frontend gateway-svc scraper-svc analysis-svc redis prometheus grafana postgres-exporter redis-exporter stripe-cli"
docker compose up --wait vault minio postgres

echo "Stopping services..."
docker compose stop $SVCS

echo "Running restore service..."

if docker compose run --rm restore-svc; then
    echo "Recovery succeeded."
else
    echo "Recovery failed."
    echo "Application services remain stopped."
    exit 1
fi

echo "Starting services..."
docker compose start $SVCS

echo "Done."
