import { db } from "@/lib/db";
import { bookings, cars, customers } from "@/lib/schema";
import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import ContractForm from "@/components/ContractForm";

interface PageProps {
  params: Promise<{ bookingId: string; locale: string }>;
}

export default async function CreateContractPage({ params }: PageProps) {
  const { bookingId } = await params;

  if (!bookingId) {
    notFound();
  }

  const booking = await db.query.bookings.findFirst({
    where: eq(bookings.id, parseInt(bookingId)),
    with: {
      customer: true,
      car: true,
    },
  });

  if (!booking) {
    notFound();
  }

  // Map to the simple interface expected by form
  const bookingData = {
    id: booking.id,
    customerName: booking.customer.name,
    customerPhone: booking.customer.phone,
    carModel: `${booking.car.make} ${booking.car.model}`,
    carPlate: booking.car.plateNumber,
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Create Rental Contract</h1>
        <div className="text-sm text-muted-foreground">
          Booking #{booking.id}
        </div>
      </div>

      <ContractForm booking={bookingData} />
    </div>
  );
}
