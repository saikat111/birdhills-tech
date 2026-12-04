import "dotenv/config";
import { defineConfig } from "prisma/config";

const DEFAULT_DIRECT_URL =
  "postgresql://postgres.nmfpgxrvwuzqrxwadkqn:ucd30hvzG4YPtVGt@aws-0-ap-southeast-2.pooler.supabase.com:5432/postgres";

function resolveCliDatabaseUrl(): string {
  const direct = process.env.DIRECT_URL?.trim();
  if (direct && (direct.startsWith("postgres://") || direct.startsWith("postgresql://"))) {
    return direct;
  }
  const db = process.env.DATABASE_URL?.trim();
  if (db && (db.startsWith("postgres://") || db.startsWith("postgresql://"))) {
    return db;
  }
  return DEFAULT_DIRECT_URL;
}

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "tsx prisma/seed.ts",
  },
  engine: "classic",
  datasource: {
    url: resolveCliDatabaseUrl(),
  },
});
