import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
  prismaUrl: string | undefined;
};

function getPrismaClient(): PrismaClient {
  const url = process.env.DATABASE_URL;
  if (globalForPrisma.prisma && globalForPrisma.prismaUrl === url) {
    return globalForPrisma.prisma;
  }

  const pool = new Pool({
    connectionString: url,
    max: process.env.NODE_ENV === "production" ? 5 : 10,
  });
  const adapter = new PrismaPg(pool);
  const client = new PrismaClient({ adapter });

  if (process.env.NODE_ENV !== "production" || url) {
    globalForPrisma.prisma = client;
    globalForPrisma.prismaUrl = url;
  }

  return client;
}

// Lazy proxy so Prisma initializes inside request scope when Cloudflare Workers env vars are populated
const prisma = new Proxy({} as PrismaClient, {
  get(_target, prop) {
    const client = getPrismaClient();
    const value = Reflect.get(client, prop, client);
    return typeof value === "function" ? value.bind(client) : value;
  },
});

export default prisma;
