import { db } from "@/lib/db";
import { cars } from "@/lib/schema";
import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import { CarForm } from "@/components/car-form";

export default async function EditCarPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const parsedId = parseInt(id);

  if (isNaN(parsedId)) {
    notFound();
  }

  const car = await db.query.cars.findFirst({
    where: eq(cars.id, parsedId),
  });

  if (!car) {
    return notFound();
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">Edit Car</h1>
      <CarForm initialData={car} />
    </div>
  );
}
