# Cloudflare RSVP Backend Setup

This project uses:

- Cloudflare Pages for the frontend
- Cloudflare Pages Functions for the API
- Cloudflare D1 for RSVP storage

## 1. Create a D1 database

In Cloudflare Dashboard:

1. Go to `Workers & Pages`
2. Open `D1 SQL Database`
3. Create a database, for example: `wiskenly-ondris-rsvp`

## 2. Run the database migration

Open the SQL console for the new D1 database and run the contents of:

- [`migrations/0001_create_rsvps.sql`](/Users/theosasuwe/Documents/Projects/wisyon/migrations/0001_create_rsvps.sql)

## 3. Add bindings and environment variables to the Pages project

Open the Pages project in Cloudflare:

1. `Settings`
2. `Functions`
3. Add a D1 binding:
   - Variable name: `DB`
   - Database: your `wiskenly-ondris-rsvp` database
4. Add an environment variable:
   - Key: `ADMIN_TOKEN`
   - Value: a long secret string only you know

Recommended `ADMIN_TOKEN` example:

```text
wiskenly-ondris-admin-2026-super-secret
```

Use something stronger in production.

## 4. Redeploy the Pages project

After adding the binding and variable:

1. Trigger a new deployment from Cloudflare, or
2. Push a small commit to GitHub

## 5. Public and admin URLs

Public invitation:

```text
https://your-project.pages.dev/?to=Nama%20Tamu%20dan%20Keluarga
```

Admin report page:

```text
https://your-project.pages.dev/admin.html
```

The admin page will ask for the `ADMIN_TOKEN`.

## 6. API endpoints included

Public:

- `POST /api/rsvp`
- `GET /api/messages`

Admin:

- `GET /api/admin/report`
- `PUT /api/admin/rsvps/:id`
- `DELETE /api/admin/rsvps/:id`
