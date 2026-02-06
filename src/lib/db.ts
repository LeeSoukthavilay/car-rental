import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

const connectionString =
  process.env.DATABASE_URL ||
  "postgres://postgres:postgres@localhost:5432/car_rental";

const globalQueryClient = global as unknown as {
  postgres: ReturnType<typeof postgres>;
};

const client =
  globalQueryClient.postgres ||
  postgres(connectionString, {
    prepare: false,
    max: 1, // Limit to 1 connection to avoid "too many clients" errors
  });

if (process.env.NODE_ENV !== "production") {
  globalQueryClient.postgres = client;
}

export const db = drizzle(client, { schema });
