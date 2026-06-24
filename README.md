# NarratEQ

A search-and-research tool for gender-equality data on Nigeria. Built from the
hi-fi handoff in `design_handoff_narrateq/`.

## Structure

- `client/` — React + Vite SPA (React Router for `/`, `/results`, `/deep-dives`,
  `/report/:id`, `/about`).
- `server/` — Express API: curated-dataset search preview, sample reports, and
  the brief-request endpoint.

## Run locally

```
cd server && npm install && npm run dev   # http://localhost:5174
cd client && npm install && npm run dev   # http://localhost:5173 (proxies /api)
```

## API

- `POST /api/search` `{ query }` → AI-style preview answer + source labels,
  drawn only from `server/data/curatedDataset.js`.
- `GET /api/reports`, `GET /api/reports/:id` → sample brief content.
- `POST /api/brief-requests` `{ name, org, role, working, deadline? }` →
  validates required fields, stores the request (in-memory stub — swap for a
  real datastore/CRM integration).
