"""
ASGI config for config project.

It exposes the ASGI callable as a module-level variable named ``application``.

For more information on this file, see
https://docs.djangoproject.com/en/6.1/howto/deployment/asgi/
"""

import os

from django.core.asgi import get_asgi_application

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')

# Initialize Django first so FastAPI (imported below) can safely use the Django ORM
django_app = get_asgi_application()

from starlette.applications import Starlette
from starlette.routing import Mount
from todos.api import api as fastapi_app

# Route /api/* to FastAPI, everything else (e.g. /admin) to Django
application = Starlette(routes=[
    Mount("/api", app=fastapi_app),
    Mount("/", app=django_app),
])
