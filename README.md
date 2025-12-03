# Next.js JWT + PostgreSQL Example

This scaffold includes:
- Next.js (pages router) API routes
- JWT authentication using `jsonwebtoken`
- Password hashing with `bcryptjs`
- PostgreSQL access with `pg`
- Basic frontend pages for login, register and users CRUD using `fetch` and SWR

## Setup

1. Copy `.env.example` to `.env.local` and set `DATABASE_URL` and `JWT_SECRET`.
2. Install dependencies:
   ```
   npm install
   ```
3. Create table (example SQL in `db/init.sql`) and run migrations on your Postgres instance.
4. Run dev server:
   ```
   npm run dev
   ```

## Notes

- This is a minimal example meant for learning. Do not use as-is in production — add validation, CSRF protections, input sanitation, rate limiting, and HTTPS.
