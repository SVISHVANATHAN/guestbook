# Guestbook

A responsive guestbook built with React, MUI, Express, and MySQL. The client and API are separate projects in `client/` and `server/`.

## Requirements

- Node.js 20.19+ or 22.12+
- MySQL 8+

## 1. Configure and initialize the database/API

From `server/`, install dependencies and create your local environment file:

```powershell
cd server
npm install
Copy-Item .env.example .env
```

Set `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, and `DB_NAME` in `server/.env`. Then initialize the database and messages table, and start the API:

```powershell
npm run db:init
npm run dev
```

The initializer uses `server/schema.sql`, creates the configured database and messages table if absent, and adds a `created_at` index if the table exists without one. It does not drop tables or overwrite rows. The API listens on `http://localhost:5000` by default. `npm start` starts it without Nodemon.

## 2. Run the client

In another terminal, from `client/`:

```powershell
cd client
npm install
npm run dev
```

Open the Vite URL printed in the terminal (normally `http://localhost:5173`). Vite proxies `/api` requests to `http://localhost:5000`. For a different API origin, set `VITE_API_URL` in `client/.env.local` and configure `CORS_ORIGIN` in `server/.env` to the client origin.

## API

- `GET /api/messages?page=1&limit=10` returns newest-first messages and pagination metadata. `limit` is capped at 50.
- `POST /api/messages` accepts JSON `{ "name": "...", "message": "..." }`. Names are limited to 80 characters and messages to 1,000 characters.
- `GET /api/health` reports API availability.

Both form fields are validated in the browser and on the server. SQL values use prepared statements. Database credentials belong only in the ignored `server/.env` file.
