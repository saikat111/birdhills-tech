import { PrismaClient } from "@prisma/client";

const SUPABASE_POOLER_URL =
  "postgresql://postgres.nmfpgxrvwuzqrxwadkqn:ucd30hvzG4YPtVGt@aws-0-ap-southeast-2.pooler.supabase.com:6543/postgres?pgbouncer=true&connection_limit=10";

export function resolveDatabaseUrl(): string {
  const envUrl = process.env.DATABASE_URL?.trim();
  // Only honor an override if it is a valid PostgreSQL connection string; ignore legacy MySQL/SQLite Hostinger env vars
  if (envUrl && (envUrl.startsWith("postgres://") || envUrl.startsWith("postgresql://"))) {
    return envUrl;
  }
  return SUPABASE_POOLER_URL;
}

const dbUrl = resolveDatabaseUrl();

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    datasources: {
      db: {
        url: dbUrl,
      },
    },
    log: process.env.NODE_ENV === "development" ? ["warn", "error"] : ["error"],
  });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
export default prisma;
