#!/bin/bash
# simple entrypoint: apply migrations then run gunicorn
# retry loop for safety if needed
set -e

# Wait a bit if needed (not strictly necessary for sqlite)
# migrations
python manage.py makemigrations --noinput
python manage.py migrate --noinput

# collectstatic (not used for API but safe)
python manage.py collectstatic --noinput || true

# Start gunicorn
exec gunicorn backend.wsgi:application --bind 0.0.0.0:8000 --workers 2
