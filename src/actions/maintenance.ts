"use server";

import { db } from "@/lib/db";
import { maintenance } from "@/lib/schema";
import { revalidatePath } from "next/cache";
import { z } from "zod";

const maintenanceSchema = z.object({
  carId: z.coerce.number(),
  type: z.string().min(1, "Type is required"),
  cost: z.coerce.number().min(0, "Cost must be positive"),
  date: z.string().transform((str) => new Date(str)),
  description: z.string().optional(),
  garageName: z.string().optional(),
  mileage: z.coerce.number().optional(),
});

export async function createMaintenanceRecord(formData: FormData) {
  const data = Object.fromEntries(formData.entries());
  
  const validated = maintenanceSchema.safeParse(data);

  if (!validated.success) {
    return { error: validated.error.flatten().fieldErrors };
  }

  try {
    await db.insert(maintenance).values(validated.data);
    revalidatePath(`/admin/cars/${validated.data.carId}`);
    return { success: true };
  } catch (error) {
    console.error("Failed to create maintenance record:", error);
    return { error: "Failed to create record" };
  }
}
