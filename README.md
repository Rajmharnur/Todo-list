# Todo App — Django + FastAPI + Next.js

## Architecture
- **Django**: owns the database. Defines the `Todo` model, runs migrations,
  provides the `/admin` panel to inspect data visually.
- **FastAPI**: serves the actual REST API at `/api/*`, using Django's ORM
  under the hood (via `asgiref.sync_to_async`). Gets you FastAPI's async
  support and auto-generated docs at `/api/docs`.
- Both are mounted together as one ASGI app (see `backend/config/asgi.py`),
  using Starlette's `Mount` to route `/api` to FastAPI and everything else to Django.
- **Next.js**: the frontend, calling the FastAPI endpoints over `fetch`.

## Run the backend
```bash
cd backend
pip install -r requirements.txt
python manage.py migrate          # creates the SQLite tables
python manage.py createsuperuser  # optional, for /admin
python -m uvicorn config.asgi:application --reload --port 8000
```
- API: http://127.0.0.1:8000/api/todos
- Interactive docs: http://127.0.0.1:8000/api/docs
- Django admin: http://127.0.0.1:8000/admin

## Run the frontend
```bash
cd frontend
npm install
npm run dev
```
- App: http://localhost:3000

Run both at the same time (two terminals) to use the app.
"# Todo-list"  
