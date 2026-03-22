# Campus Connect — Backend

This is a minimal Node/Express + MongoDB backend for the Campus Connect project.

Getting started

1. Copy the example env and set your MongoDB URI:

```bash
cp .env.example .env
# edit .env and set MONGODB_URI
```

2. Install dependencies and run in dev mode:

```bash
cd backend
npm install
npm run dev
```

The API will run on the port configured in `.env` (default 4000). Endpoints:

- GET  /api/news                    — list news
- POST /api/news                    — create news (body: title, category, short, full, pinned)
- PATCH /api/news/:id               — update news
- DELETE /api/news/:id              — delete news

- GET  /api/complaints              — list complaints
- POST /api/complaints             — create complaint (title required)
- PATCH /api/complaints/:id        — update complaint status { status }
- DELETE /api/complaints/:id       — delete complaint

Use the `seed` script to pre-populate some news data:

```bash
npm run seed
```

Notes
- This is intentionally minimal to get you started. For production use add authentication (JWT), validation, file storage for attachments, rate limiting and proper logging.
