# TicketFlow Server

This is a minimal Express + Mongoose API used by the frontend for persisting tickets and users.

Setup

1. Copy `.env.example` to `.env` and set `MONGO_URI` (e.g. from MongoDB Atlas).
2. Install dependencies and start in dev mode:

```bash
cd server
npm install
npm run dev
```

By default the server listens on `PORT` from `.env` or `4000` and exposes endpoints under `/api`:

- `POST /api/auth/register` - register user
- `POST /api/auth/login` - login (demo plaintext)
- `GET /api/tickets` - list tickets
- `POST /api/tickets` - create ticket
- `PUT /api/tickets/:id` - update ticket
- `POST /api/tickets/:id/threads` - add thread
