import { PrismaClient } from "@prisma/client";

// ─────────────────────────────────────────────────────────────────────────────
// Prisma Client Singleton (lazy)
//
// In development, Next.js hot-reload creates new module instances on each
// change. Without the singleton pattern below, each reload would open a new
// database connection, exhausting the connection pool quickly.
//
// The client is constructed lazily — on first actual property access — not
// at module import time. This matters because `next build` has a "Collecting
// page data" step that imports every route file to statically analyze it,
// without ever calling anything inside them. Eagerly constructing the client
// at import time meant the build crashed on missing DATABASE_URL for every
// route that merely imported this file, even though no query was ever run.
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

let instance: PrismaClient | undefined = globalForPrisma.prisma;

function getPrismaClient(): PrismaClient {
  if (!instance) {
    instance = createPrismaClient();
    if (process.env.NODE_ENV !== "production") {
      globalForPrisma.prisma = instance;
    }
  }
  return instance;
}

export const db = new Proxy({} as PrismaClient, {
  get(_target, prop, receiver) {
    return Reflect.get(getPrismaClient() as object, prop, receiver);
  },
});