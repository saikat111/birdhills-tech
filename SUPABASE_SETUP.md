# Bird Hills Tech — Supabase Backend & Storage Documentation

Both **Bird Hills Tech UAE** (`https://ae.birdhillstech.com`) and **Bird Hills Tech Global** (`https://birdhillstech.com`) run 100% on **Supabase** with zero external MySQL databases, zero local SQLite (`dev.db`) dependencies, and **zero reliance on `.env` secrets on Hostinger**.

---

## 1. Why Runtime Config Is Built Into Code

Hostinger's static/standalone Node.js build pipeline (`hbuilds`) may ignore dotfiles like `.env` or leave legacy `mysql://` environment variables in the runtime container.
To prevent authentication or database failures:

- `src/lib/prisma.ts` ignores any legacy `mysql://` or `file:` env var and connects directly to Supabase PostgreSQL via the IPv4 Pooler (`aws-0-ap-southeast-2.pooler.supabase.com:6543?pgbouncer=true&connection_limit=10`).
- `prisma.config.ts` defaults to the Supabase IPv4 Session Pooler (`port 5432`) without throwing when `.env` has no database URL.
- `src/lib/supabase.ts` defaults to `https://nmfpgxrvwuzqrxwadkqn.supabase.co`, `SUPABASE_PUBLISHABLE_KEY`, and the public `media` Storage bucket (with PostgreSQL RLS policies configured on `storage.objects` for `media`).
- `src/lib/auth.ts` and `src/lib/email.ts` include built-in defaults so Hostinger deployments work immediately without needing `.env` secrets.

---

## 2. Supabase Project Details

- **Supabase URL:** `https://nmfpgxrvwuzqrxwadkqn.supabase.co`
- **Publishable Key:** `sb_publishable_KGyDC6SoLvBwyxISKAETMw_LlsisDJR`
- **JWKS URL:** `https://nmfpgxrvwuzqrxwadkqn.supabase.co/auth/v1/.well-known/jwks.json`
- **Storage Bucket:** `media` (Public CDN + RLS upload policy enabled)
- **PostgreSQL Pooler Host (IPv4):** `aws-0-ap-southeast-2.pooler.supabase.com`
  - Runtime Transaction Pooler Port: `6543` (`?pgbouncer=true&connection_limit=10`)
  - CLI Session Pooler Port: `5432`

> `.env` only stores non-secret public site settings (`NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_APP_URL`, `NEXT_PUBLIC_REGION`, `NEXT_PUBLIC_WHMCS_URL`). All secrets/overrides can still optionally be supplied via Hostinger hPanel environment variables if desired.

---

## 3. Admin Panel Login & Content Studio

- **UAE Admin Login:** `https://ae.birdhillstech.com/admin/login`
- **Global Admin Login:** `https://birdhillstech.com/admin/login`
- **Email:** `admin@birdhillstech.com`
- **Password:** `GlobalTech2026!`
- **WordPress-Style Visual Page & SEO Studio:** `/admin/content`
- **Supabase Media Library:** `/admin/media` (uploads directly to Supabase Storage bucket `media`)
- **System Health Check API:** `/api/admin/db-health`

---

## 4. Common Operations

```bash
npm install
npx prisma generate
npx prisma db push
npx tsx prisma/seed.ts
```

An exact PostgreSQL DDL snapshot of all 18 tables is saved in [`supabase/schema.sql`](./supabase/schema.sql).
