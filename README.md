# RexCab — Cab Services Website

Next.js app for RexCab with a public homepage and MongoDB-backed admin panel.

## Features

- Home: hero, cab services slider, about, dynamic services, contact form
- Admin login (`/admin/login`)
- Admin CRUD for services (add / edit / delete)
- Contact messages stored in MongoDB and viewable in admin

## Setup

1. Install dependencies:

```bash
npm install
```

2. Copy env file and set MongoDB URI + base URL:

```bash
copy .env.local.example .env.local
```

- **Local:** `NEXT_PUBLIC_BASE_URL=http://localhost:3000`
- **Domain:** `NEXT_PUBLIC_BASE_URL=https://yourdomain.com`

3. Start MongoDB locally (default URI is `mongodb://127.0.0.1:27017/rex-cab`).

4. Run the app:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Admin

- URL: `/admin/login`
- Default email: `admin@rexcab.com`
- Default password: `admin123`

Change these in `.env.local` before going live. The first API/login request seeds the admin user and sample services.
