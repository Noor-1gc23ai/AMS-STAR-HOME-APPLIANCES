import { PrismaClient } from "@prisma/client";

// ─────────────────────────────────────────────────────────────────────────────
// Prisma Client Singleton
//
// In development, Next.js hot-reload creates new module instances on each
// change. Without this singleton pattern, each reload would open a new
// database connection, exhausting the connection pool quickly.
// ─────────────────────────────────────────────────────────────────────────────

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

function createPrismaClient(): PrismaClient {
  if (!process.env.DATABASE_URL) {
    throw new Error(
      "DATABASE_URL environment variable is not set. Copy .env.example to " +
      ".env, fill in a real PostgreSQL connection string, then restart the " +
      "dev server. This is why every admin page and signup are failing with " +
      "a 500 — there is no database to talk to yet."
    );
  }

  return new PrismaClient({
    log:
      process.env.NODE_ENV === "development"
        ? ["query", "error", "warn"]
        : ["error"],
  });
}

export const db = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = db;
}
