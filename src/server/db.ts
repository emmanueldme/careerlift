import { PrismaClient } from "@prisma/client";

if (typeof window !== "undefined") {
  throw new Error("src/server/db.ts must only be imported on the server.");
}

const globalForPrisma = globalThis as unknown as {
  prisma?: PrismaClient;
};

/**
 * Server-only Prisma client singleton to avoid exhausting PostgreSQL
 * connections during Next.js development hot reloads.
 * Never log query parameters that may contain PII, CV text, or transcripts.
 */
export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["warn", "error"] : ["error"],
  });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
