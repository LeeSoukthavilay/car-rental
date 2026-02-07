"use server";

import fs from "node:fs/promises";
import path from "node:path";

export async function uploadCarImage(formData: FormData) {
  const file = formData.get("file") as File;

  if (!file) {
    return { error: "No file provided" };
  }

  try {
    const buffer = Buffer.from(await file.arrayBuffer());
    // Sanitize filename to prevent issues
    const safeName = file.name.replace(/[^a-zA-Z0-9.-]/g, "_");
    const fileName = `car-${Date.now()}-${safeName}`;
    const uploadDir = path.join(process.cwd(), "public", "uploads");

    // Ensure upload directory exists
    await fs.mkdir(uploadDir, { recursive: true });

    const filePath = path.join(uploadDir, fileName);
    await fs.writeFile(filePath, buffer);

    const fileUrl = `/uploads/${fileName}`;
    return { success: true, url: fileUrl };
  } catch (error) {
    console.error("Upload error:", error);
    return { error: "Failed to upload image" };
  }
}
