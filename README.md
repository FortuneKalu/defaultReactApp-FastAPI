# Vite + React + FastAPI Starter

A full-stack template with a Vite/React frontend and a FastAPI backend.

## Project Structure

```
.
├── frontend/   # Vite + React app
└── backend/    # FastAPI app
```

## Backend Setup

```bash
cd backend
python -m venv venv
# Windows
venv\Scripts\activate
# macOS / Linux
source venv/bin/activate

pip install -r requirements.txt
cp .env.example .env
uvicorn app.main:app --reload
```

The API will be available at `http://localhost:8000`.

## Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

The dev server will be available at `http://localhost:5173`.

> The Vite dev server proxies `/api/*` requests to `http://localhost:8000`, so both services need to be running during development.

## API Endpoints

| Method | Path         | Description          |
|--------|--------------|----------------------|
| GET    | /api/health  | Server health check  |
