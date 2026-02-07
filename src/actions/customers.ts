"use server";

import { db } from "@/lib/db";
import { customers } from "@/lib/schema";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { z } from "zod";

const updateCustomerSchema = z.object({
  id: z.number(),
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email"),
  phone: z.string().min(1, "Phone is required"),
  address: z.string().optional(),
  idCardNumber: z.string().optional(),
  driverLicense: z.string().optional(),
  nationality: z.string().optional(),
});

export async function updateCustomer(data: z.infer<typeof updateCustomerSchema>) {
  const result = updateCustomerSchema.safeParse(data);

  if (!result.success) {
    return { success: false, error: result.error.errors[0].message };
  }

  try {
    const { id, ...updateData } = result.data;
    
    await db.update(customers)
      .set({
        ...updateData,
        updatedAt: new Date(),
      })
      .where(eq(customers.id, id));

    revalidatePath("/admin/customers");
    return { success: true };
  } catch (error) {
    console.error("Error updating customer:", error);
    return { success: false, error: "Failed to update customer" };
  }
}
