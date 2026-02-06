"use server";

import { db } from "@/lib/db";
import { customers } from "@/lib/schema";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import fs from "node:fs/promises";
import path from "node:path";

export async function uploadDocument(formData: FormData) {
  const customerId = formData.get("customerId") as string;
  const file = formData.get("file") as File;

  if (!customerId || !file) {
    return { error: "Missing customer or file" };
  }

  try {
    const buffer = Buffer.from(await file.arrayBuffer());
    const fileName = `${Date.now()}-${file.name.replace(/\s/g, "_")}`;
    const uploadDir = path.join(process.cwd(), "public", "uploads");

    // Ensure upload directory exists
    await fs.mkdir(uploadDir, { recursive: true });

    const filePath = path.join(uploadDir, fileName);
    await fs.writeFile(filePath, buffer);

    const fileUrl = `/uploads/${fileName}`;

    await db
      .update(customers)
      .set({
        idCardUrl: fileUrl,
        verificationStatus: "pending",
        updatedAt: new Date(), // Ideally this should be a real field update
      })
      .where(eq(customers.id, parseInt(customerId)));

    revalidatePath("/admin/documents");
    return { success: true };
  } catch (error) {
    console.error("Upload error:", error);
    return { error: "Failed to upload document" };
  }
}
