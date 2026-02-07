"use server";

import { db } from "@/lib/db";
import { contracts, bookings } from "@/lib/schema";
import { revalidatePath } from "next/cache";
import fs from "node:fs/promises";
import path from "node:path";
import { eq } from "drizzle-orm";
import { redirect } from "next/navigation";

export async function createContract(formData: FormData) {
  const bookingId = formData.get("bookingId") as string;
  const witnessName = formData.get("witnessName") as string;
  const witnessContact = formData.get("witnessContact") as string;
  const startOdometer = formData.get("startOdometer") as string;
  const startFuelLevel = formData.get("startFuelLevel") as string;
  const depositAmount = formData.get("depositAmount") as string;
  const deductibleAmount = formData.get("deductibleAmount") as string;

  // Handle Image Uploads
  const imageFiles = formData.getAll("images") as File[];
  const imageUrls: string[] = [];

  const uploadDir = path.join(process.cwd(), "public", "uploads");
  await fs.mkdir(uploadDir, { recursive: true });

  for (const file of imageFiles) {
    if (file.size > 0) {
      const buffer = Buffer.from(await file.arrayBuffer());
      const fileName = `${Date.now()}-${file.name.replace(/\s/g, "_")}`;
      const filePath = path.join(uploadDir, fileName);
      await fs.writeFile(filePath, buffer);
      imageUrls.push(`/uploads/${fileName}`);
    }
  }

  // Debugging
  console.log("Creating contract for booking:", bookingId);
  console.log("Images:", imageUrls);

  try {
     await db.insert(contracts).values({
        bookingId: parseInt(bookingId),
        witnessName,
        witnessContact,
        startOdometer: parseInt(startOdometer) || 0,
        startFuelLevel,
        depositAmount: parseInt(depositAmount) || 0,
        deductibleAmount: parseInt(deductibleAmount) || 0,
        startImages: imageUrls,
        status: "active",
     });

     // Optionally update booking status
     await db.update(bookings)
        .set({ status: "active" }) // Assuming 'active' is a valid status or stick to 'confirmed'
        .where(eq(bookings.id, parseInt(bookingId)));

  } catch (error) {
    console.error("Failed to create contract:", error);
    return { error: "Failed to create contract" };
  }

  revalidatePath(`/admin/bookings`);
  redirect(`/admin/bookings`);
}
