import { Elysia, t } from "elysia";
import { db } from "@/lib/db";
import { cars, bookings, customers } from "@/lib/schema";
import { eq } from "drizzle-orm";

const app = new Elysia({ prefix: "/api" })
  .get("/", "Hello Nextjs")
  .get("/cars", async () => {
    const result = await db.select().from(cars);
    return result;
  })
  .post("/cars", async ({ body }) => {
    const {
      make,
      model,
      type,
      transmission,
      seats,
      pricePerDay,
      plateNumber,
      imageUrl,
      displayOrder,
      images,
    } = body as any;
    if (!make || !model || !pricePerDay) throw new Error("Missing fields");

    const result = await db.insert(cars).values({
      make,
      model,
      type,
      transmission,
      seats: parseInt(seats),
      pricePerDay: parseInt(pricePerDay),
      plateNumber,
      imageUrl,
      displayOrder: parseInt(displayOrder || "0"),
      images,
      status: "available",
      createdAt: new Date(),
      updatedAt: new Date(),
    }).returning();
    return result[0];
  })
  .put("/cars/:id", async ({ params, body }) => {
    const { id } = params;
    const {
      make,
      model,
      type,
      transmission,
      seats,
      pricePerDay,
      plateNumber,
      imageUrl,
      displayOrder,
      images,
    } = body as any;

    const result = await db
      .update(cars)
      .set({
        make,
        model,
        type,
        transmission,
        seats: parseInt(seats),
        pricePerDay: parseInt(pricePerDay),
        plateNumber,
        imageUrl,
        displayOrder: parseInt(displayOrder || "0"),
        images,
        updatedAt: new Date(),
      })
      .where(eq(cars.id, parseInt(id)))
      .returning();

    return result[0];
  })
  .delete("/cars/:id", async ({ params }) => {
    const { id } = params;
    const result = await db
      .delete(cars)
      .where(eq(cars.id, parseInt(id)))
      .returning();
    return result[0];
  })
  .post("/bookings", async ({ body }) => {
    const {
      carId,
      customerId,
      startDate,
      endDate,
      totalPrice,
      pickupLocation,
      dropoffLocation,
    } = body as any;

    // Simple validation
    if (!carId || !startDate || !endDate)
      throw new Error("Missing required fields");

    // Check blacklist status
    const customer = await db.query.customers.findFirst({
      where: eq(customers.id, customerId || 1),
    });

    if (customer?.blacklistStatus) {
      throw new Error("Customer is blacklisted");
    }

    const result = await db
      .insert(bookings)
      .values({
        carId,
        customerId: customerId || 1, // Defaulting to seeded customer 1 for now
        startDate: new Date(startDate),
        endDate: new Date(endDate),
        totalPrice,
        status: "confirmed",
        pickupLocation,
        dropoffLocation,
      })
      .returning();

    return result[0];
  })
  .post("/customers/:id/blacklist", async ({ params, body }) => {
    const { id } = params;
    const { status } = body as any;

    const result = await db
      .update(customers)
      .set({ blacklistStatus: status })
      .where(eq(customers.id, parseInt(id)))
      .returning();

    return result[0];
  })
  .post("/customers/:id/verify", async ({ params, body }) => {
    const { id } = params;
    const { status } = body as any;

    const result = await db
      .update(customers)
      .set({ verificationStatus: status })
      .where(eq(customers.id, parseInt(id)))
      .returning();

    return result[0];
  })
  .post("/customers/:id/document", async ({ params, body }) => {
    const { id } = params;
    const { url } = body as any;

    const result = await db
      .update(customers)
      .set({ idCardUrl: url, verificationStatus: "pending" })
      .where(eq(customers.id, parseInt(id)))
      .returning();

    if (result.length === 0) throw new Error("Customer not found");
    return result[0];
  })
  .post("/", ({ body }) => body, {
    body: t.Object({
      name: t.String(),
    }),
  });

export const GET = app.fetch;
export const POST = app.fetch;
export const PUT = app.fetch;
export const DELETE = app.fetch;
