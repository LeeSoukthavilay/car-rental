import { db } from "./db";
import { bookings, customers, cars, contracts } from "./schema";
import { addDays, subDays } from "date-fns";

import { eq } from "drizzle-orm";

async function main() {
  console.log("Seeding bookings...");

  // Get or Create Customer
  let customer = await db.query.customers.findFirst({
    where: eq(customers.email, "john@example.com"),
  });

  if (!customer) {
    const res = await db
      .insert(customers)
      .values({
        name: "John Doe",
        email: "john@example.com",
        phone: "0812345678",
        address: "123 Sukhumvit Road, Bangkok",
        idCardNumber: "1-2345-67890-12-3",
        driverLicense: "55555555",
        verificationStatus: "verified",
        nationality: "Thai",
      })
      .returning();
    customer = res[0];
  }

  // Seed Cars if fewer than 5 exist
  const existingCars = await db.select().from(cars);
  if (existingCars.length < 5) {
    console.log("Seeding cars...");
    const carTypes = [
      { make: "Toyota", model: "Camry", type: "Sedan", price: 1500, seats: 5 },
      { make: "Toyota", model: "Fortuner", type: "SUV", price: 2500, seats: 7 },
      { make: "Honda", model: "Civic", type: "Sedan", price: 1200, seats: 5 },
      { make: "Honda", model: "CR-V", type: "SUV", price: 2200, seats: 5 },
      { make: "BMW", model: "X5", type: "Luxury", price: 5000, seats: 5 },
      { make: "Mercedes", model: "C-Class", type: "Luxury", price: 4500, seats: 5 },
      { make: "Ford", model: "Ranger", type: "Truck", price: 1800, seats: 5 },
      { make: "Nissan", model: "Almera", type: "Eco", price: 800, seats: 5 },
      { make: "MG", model: "ZS", type: "SUV", price: 1000, seats: 5 },
      { make: "Tesla", model: "Model 3", type: "EV", price: 3000, seats: 5 },
    ];
    const colors = ["White", "Black", "Silver", "Gray", "Red", "Blue"];

    for (let i = 0; i < 20; i++) {
      const template = carTypes[Math.floor(Math.random() * carTypes.length)];
      const color = colors[Math.floor(Math.random() * colors.length)];
      const year = 2020 + Math.floor(Math.random() * 5); // 2020-2024
      
      await db.insert(cars).values({
        make: template.make,
        model: template.model,
        type: template.type,
        transmission: Math.random() > 0.3 ? "Auto" : "Manual",
        seats: template.seats,
        pricePerDay: template.price + Math.floor(Math.random() * 200),
        status: "available",
        plateNumber: `${Math.floor(Math.random() * 99)}XX-${Math.floor(Math.random() * 9999)}`,
        imageUrl: "/uploads/demo-car-front.jpg", // Placeholder
        description: `A well-maintained ${year} ${template.make} ${template.model} in ${color}.`,
        gpsEnabled: Math.random() > 0.5,
        vin: `VIN${Math.floor(Math.random() * 1000000000)}`,
        color: color,
        year: year,
        purchaseDate: new Date(`${year}-01-01`),
        purchasePrice: template.price * 500, // Rough estimate
      }).onConflictDoNothing();
    }
    console.log("Cars seeded!");
  }

  const allCars = await db.select().from(cars);
  if (allCars.length === 0) {
    console.log("No cars found even after seeding attempt.");
    return;
  }

  // Add a booking for yesterday to tomorrow (current booking)
  const booking1 = await db.insert(bookings).values({
    carId: allCars[0].id,
    customerId: customer.id,
    startDate: subDays(new Date(), 1),
    endDate: addDays(new Date(), 1),
    totalPrice: 3000,
    status: "confirmed",
    pickupLocation: "BKK Airport",
    dropoffLocation: "BKK Airport",
  }).returning();

  // Create a contract for this active booking
  await db.insert(contracts).values({
    bookingId: booking1[0].id,
    witnessName: "Jane Smith",
    witnessContact: "0898765432",
    startOdometer: 15000,
    startFuelLevel: "100%",
    depositAmount: 5000,
    deductibleAmount: 3000,
    status: "active",
    startImages: ["/uploads/demo-car-front.jpg", "/uploads/demo-car-side.jpg"]
  });

  // Add a future booking
  await db.insert(bookings).values({
    carId: allCars[0].id,
    customerId: customer.id,
    startDate: addDays(new Date(), 5),
    endDate: addDays(new Date(), 7),
    totalPrice: 4500,
    status: "confirmed",
    pickupLocation: "BKK Airport",
    dropoffLocation: "BKK Airport",
  });

  console.log("Bookings seeded!");

  // Seed more customers with random nationalities
  const nationalities = ["Thai", "Chinese", "American", "Russian", "Indian", "German", "Japanese"];
  
  for (let i = 0; i < 20; i++) {
    const nat = nationalities[Math.floor(Math.random() * nationalities.length)];
    const isThai = nat === "Thai";
    
    await db.insert(customers).values({
        name: `Customer ${i+1}`,
        email: `customer${i+1}@example.com`,
        phone: `08${Math.floor(Math.random()*100000000)}`,
        nationality: nat,
        idCardNumber: isThai ? `1-${Math.floor(Math.random()*10000)}-${Math.floor(Math.random()*100000)}-${Math.floor(Math.random()*100)}-1` : null,
        verificationStatus: "verified",
    }).onConflictDoNothing();
  }

  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
