# Verscom Group Website

This is a Next.js 16 App Router project for Verscom Group Limited.

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Configure environment variables:

```bash
cp .env.example .env
```

Update `.env` with your MySQL connection string and admin API key.

3. Generate Prisma client and run migrations:

```bash
npm run db:generate
npm run db:migrate
npm run db:seed
```

4. Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Subsidiary Dashboard

- Dashboard URL: `/dashboard/subsidiaries`
- API endpoints:
	- `GET /api/subsidiaries`
	- `GET /api/subsidiaries/[slug]`
	- `PUT /api/subsidiaries/[slug]`
- Set `ADMIN_API_KEY` in `.env` and enter the same key in the dashboard before saving.
- Uploaded subsidiary images are stored in `public/uploads/subsidiaries`.

## Notes

- Each subsidiary has its own page at `/subsidiaries/[slug]`.
- Subsidiary content is managed in MySQL via Prisma.
- If `DATABASE_URL` is missing, pages fall back to `data/subsidiaries.json` for read-only display.

