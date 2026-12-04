# Bird Hills Tech — Supabase Backend & Storage Documentation

Both **Bird Hills Tech UAE** (`https://ae.birdhillstech.com`) and **Bird Hills Tech Global** (`https://birdhillstech.com`) run 100% on **Supabase** with zero external/remote MySQL databases and zero local SQLite (`dev.db`) dependencies.

---

## 1. Architecture Overview

| Layer | Service | Purpose |
| :--- | :--- | :--- |
| **Database** | Supabase PostgreSQL (`ap-southeast-2`) | Stores all 18 tables (`AdminUser`, `SiteSetting`, `PageContent`, `Service`, `Project`, `ProjectImage`, `BlogCategory`, `BlogPost`, `Testimonial`, `FAQ`, `Lead`, `Booking`, `ContactMessage`, `ChatConversation`, `ChatMessage`, `Media`, `PricingTier`, `HostingPlan`). |
| **ORM / Runtime** | Prisma (`provider = "postgresql"`) | Uses Supabase **Transaction Pooler** (`port 6543`) for runtime traffic and **Session Pooler** (`port 5432`) for schema push/migrations. |
| **Media CDN** | Supabase Storage (`media` bucket) | Direct cloud image uploads from the WordPress Visual Studio (`/admin/content`) and Media Library (`/admin/media`), returning permanent CDN URLs. |
| **Multi-Site Scope** | Region-scoped `SiteSetting` | Both regions share the Supabase project; `NEXT_PUBLIC_REGION` (`ae` vs `global`) overlays site-specific keys (`ae:*` / `global:*`). |

---

## 2. Supabase Project & Connection Configuration

- **Supabase Project URL:** `https://nmfpgxrvwuzqrxwadkqn.supabase.co`
- **Publishable Key:** `sb_publishable_KGyDC6SoLvBwyxISKAETMw_LlsisDJR`
- **Secret Key:** Set `SUPABASE_SECRET_KEY` in Hostinger hPanel Environment Variables / server `.env` (redacted from this public repository for GitHub Push Protection).
- **JWKS URL:** `https://nmfpgxrvwuzqrxwadkqn.supabase.co/auth/v1/.well-known/jwks.json`
- **Storage Bucket:** `media` (Public CDN enabled)

> **Why IPv4 Pooler (`aws-0-ap-southeast-2.pooler.supabase.com`) instead of `db.nmfpgxrvwuzqrxwadkqn.supabase.co`?**
> Supabase direct database hostnames (`db.<ref>.supabase.co`) resolve to IPv6-only addresses on standard setups, which fail on IPv4-only web hosts and Node containers. Using the AWS `ap-southeast-2` Pooler gives guaranteed IPv4 connectivity:
> - **Runtime (`DATABASE_URL`):** `postgresql://postgres.nmfpgxrvwuzqrxwadkqn:ucd30hvzG4YPtVGt@aws-0-ap-southeast-2.pooler.supabase.com:6543/postgres?pgbouncer=true&connection_limit=10`
> - **CLI / Schema Push (`DIRECT_URL`):** `postgresql://postgres.nmfpgxrvwuzqrxwadkqn:ucd30hvzG4YPtVGt@aws-0-ap-southeast-2.pooler.supabase.com:5432/postgres`

---

## 3. Environment Variables (`.env` / Hostinger Node.js Settings)

Configure the following environment variables on **Hostinger hPanel** (or inside `.env`):

```env
DATABASE_URL="postgresql://postgres.nmfpgxrvwuzqrxwadkqn:ucd30hvzG4YPtVGt@aws-0-ap-southeast-2.pooler.supabase.com:6543/postgres?pgbouncer=true&connection_limit=10"
DIRECT_URL="postgresql://postgres.nmfpgxrvwuzqrxwadkqn:ucd30hvzG4YPtVGt@aws-0-ap-southeast-2.pooler.supabase.com:5432/postgres"

SUPABASE_URL="https://nmfpgxrvwuzqrxwadkqn.supabase.co"
NEXT_PUBLIC_SUPABASE_URL="https://nmfpgxrvwuzqrxwadkqn.supabase.co"
SUPABASE_PUBLISHABLE_KEY="sb_publishable_KGyDC6SoLvBwyxISKAETMw_LlsisDJR"
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY="sb_publishable_KGyDC6SoLvBwyxISKAETMw_LlsisDJR"
SUPABASE_SECRET_KEY="<SET_SUPABASE_SECRET_KEY_IN_HOSTINGER_ENV>"
SUPABASE_JWKS_URL="https://nmfpgxrvwuzqrxwadkqn.supabase.co/auth/v1/.well-known/jwks.json"
SUPABASE_STORAGE_BUCKET="media"

ADMIN_JWT_SECRET="birdhills_enterprise_secret_key_2026_dubai_tech"
ADMIN_EMAIL="admin@birdhillstech.com"
ADMIN_PASSWORD="GlobalTech2026!"

# UAE Site (`birdhills-tech`):
NEXT_PUBLIC_SITE_URL="https://ae.birdhillstech.com"
NEXT_PUBLIC_APP_URL="https://ae.birdhillstech.com"
NEXT_PUBLIC_REGION="ae"
NEXT_PUBLIC_WHMCS_URL="https://birdhost.cloud"

# Global Site (`birdhills-tech-global`):
# NEXT_PUBLIC_SITE_URL="https://birdhillstech.com"
# NEXT_PUBLIC_APP_URL="https://birdhillstech.com"
# NEXT_PUBLIC_REGION="global"
```

---

## 4. Admin Panel Login & Content Studio

- **UAE Admin Login:** `https://ae.birdhillstech.com/admin/login`
- **Global Admin Login:** `https://birdhillstech.com/admin/login`
- **Email:** `admin@birdhillstech.com`
- **Password:** `GlobalTech2026!` (override via `ADMIN_PASSWORD` env var + re-run seed)
- **WordPress-Style Visual Page & SEO Studio:** `/admin/content`
- **Supabase Media Library:** `/admin/media` (uploads directly to Supabase Storage bucket `media`)
- **System Health Check API:** `/api/admin/db-health` (verifies PostgreSQL tables, `AdminUser` count, and Supabase Storage bucket status)

---

## 5. Common Operations

### Generate Prisma Client & Push Schema
```bash
npm install
npx prisma generate
npx prisma db push
```

### Seed Initial Database Content
```bash
npx tsx prisma/seed.ts
```

### Manual SQL Fallback
An exact PostgreSQL DDL snapshot of all 18 tables is saved in [`supabase/schema.sql`](./supabase/schema.sql) and can be executed directly inside the **Supabase Dashboard -> SQL Editor** if needed.

---

## 6. Key Files Updated for Supabase

- `prisma/schema.prisma` — Switched datasource provider to `postgresql` with `directUrl`.
- `prisma.config.ts` — Configured CLI datasource to use `DIRECT_URL` (`port 5432`) and seed script.
- `src/lib/prisma.ts` — Pure PostgreSQL connection via `DATABASE_URL` (removed SQLite `dev.db` fallback).
- `src/lib/supabase.ts` — Supabase Storage helper (bucket initialization, public CDN upload, cleanup delete, health check).
- `src/app/api/admin/media/upload/route.ts` — Uploads images directly to Supabase Storage (`media` bucket) and records metadata in PostgreSQL.
- `src/app/api/admin/media/[id]/route.ts` — Removes uploaded files from both Supabase Storage and PostgreSQL.
- `src/app/api/admin/db-health/route.ts` — Checks PostgreSQL `pg_tables` and Supabase Storage health.
- `src/app/api/admin/auth/login/route.ts` — Authenticates against Supabase `AdminUser` table with clean auto-seed fallback if `AdminUser` is empty.
- `supabase/schema.sql` — Full PostgreSQL schema DDL snapshot.
