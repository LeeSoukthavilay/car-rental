import { db } from "./src/lib/db";
import { cars } from "./src/lib/schema";
import { count } from "drizzle-orm";

async function main() {
  try {
    console.log("Testing connection...");
    const result = await db.select({ count: count() }).from(cars);
    console.log("Result:", result);
  } catch (error) {
    console.error("Error:", error);
  }
}

main();
