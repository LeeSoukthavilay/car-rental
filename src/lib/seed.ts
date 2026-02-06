import { db } from "./db";
import { cars, customers } from "./schema";

async function main() {
  console.log("Seeding database...");

  // Seed Cars
  await db.insert(cars).values([
    {
      make: "Toyota",
      model: "Camry",
      type: "Sedan",
      transmission: "Automatic",
      seats: 5,
      pricePerDay: 1500,
      status: "available",
      plateNumber: "1AB-1234",
      imageUrl:
        "https://images.unsplash.com/photo-1550355291-bbee04a92027?q=80&w=1036&auto=format&fit=crop",
      description: "Reliable and comfortable sedan for city driving.",
    },
    {
      make: "Honda",
      model: "CR-V",
      type: "SUV",
      transmission: "Automatic",
      seats: 5,
      pricePerDay: 2000,
      status: "available",
      plateNumber: "2XY-5678",
      imageUrl:
        "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=870&auto=format&fit=crop",
      description: "Spacious SUV perfect for family trips.",
    },
    {
      make: "Ford",
      model: "Ranger",
      type: "Truck",
      transmission: "Manual",
      seats: 5,
      pricePerDay: 2500,
      status: "available",
      plateNumber: "99Z-9999",
      imageUrl:
        "https://images.unsplash.com/photo-1549422055-63510c59828e?q=80&w=870&auto=format&fit=crop",
      description: "Tough pickup truck for heavy loads.",
    },
  ]);

  console.log("Seeding complete!");
  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
