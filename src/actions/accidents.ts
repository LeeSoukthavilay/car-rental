"use server";

import { db } from "@/lib/db";
import { accidents } from "@/lib/schema";
import { revalidatePath } from "next/cache";
import { z } from "zod";

const accidentSchema = z.object({
  carId: z.coerce.number(),
  date: z.string().transform((str) => new Date(str)),
  description: z.string().min(1, "Description is required"),
  cost: z.coerce.number().min(0).optional(),
  status: z.enum(["pending", "resolved"]).default("pending"),
  bookingId: z.coerce.number().optional().nullable(),
});

export async function createAccidentRecord(formData: FormData) {
  const data = Object.fromEntries(formData.entries());
  
  // Handle empty strings for optional number fields
  if (data.cost === "") delete data.cost;
  if (data.bookingId === "") delete data.bookingId;

  const validated = accidentSchema.safeParse(data);

  if (!validated.success) {
    return { error: validated.error.flatten().fieldErrors };
  }

  try {
    await db.insert(accidents).values(validated.data);
    revalidatePath(`/admin/cars/${validated.data.carId}`);
    return { success: true };
  } catch (error) {
    console.error("Failed to create accident record:", error);
    return { error: "Failed to create record" };
  }
}
