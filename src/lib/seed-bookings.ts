import { db } from "./db";
import { bookings, customers, cars } from "./schema";
import { addDays, subDays } from "date-fns";

async function main() {
  console.log("Seeding bookings...");

  // Get a customer and car
  const customer = await db
    .insert(customers)
    .values({
      name: "John Doe",
      email: "john@example.com",
      phone: "0812345678",
    })
    .returning();

  const allCars = await db.select().from(cars);
  if (allCars.length === 0) {
    console.log("No cars found. Seed cars first.");
    return;
  }

  // Add a booking for yesterday to tomorrow (current booking)
  await db.insert(bookings).values({
    carId: allCars[0].id,
    customerId: customer[0].id,
    startDate: subDays(new Date(), 1),
    endDate: addDays(new Date(), 1),
    totalPrice: 3000,
    status: "confirmed",
    pickupLocation: "BKK Airport",
    dropoffLocation: "BKK Airport",
  });

  // Add a future booking
  await db.insert(bookings).values({
    carId: allCars[0].id,
    customerId: customer[0].id,
    startDate: addDays(new Date(), 5),
    endDate: addDays(new Date(), 7),
    totalPrice: 4500,
    status: "confirmed",
    pickupLocation: "BKK Airport",
    dropoffLocation: "BKK Airport",
  });

  console.log("Bookings seeded!");
  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
