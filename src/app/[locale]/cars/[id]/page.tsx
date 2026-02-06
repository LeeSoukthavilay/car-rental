import { db } from "@/lib/db";
import { cars, bookings } from "@/lib/schema";
import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CalendarIcon, Gauge, Fuel, Users, Check, Star } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { CarCard } from "@/components/car-card";
import { AvailabilityCalendar } from "@/components/availability-calendar";

import { BookingModal } from "@/components/booking-modal";
import { ReviewsList } from "@/components/reviews-list";

interface CarPageProps {
  params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: CarPageProps) {
  const { id } = await params;
  const car = await db.query.cars.findFirst({
    where: eq(cars.id, parseInt(id)),
  });

  if (!car) return { title: "Car Not Found" };

  return {
    title: `${car.make} ${car.model} - DriveX`,
    description: car.description,
  };
}

export default async function CarPage({ params }: CarPageProps) {
  const { id } = await params;
  const carId = parseInt(id);
  
  if (isNaN(carId)) return notFound();

  const car = await db.query.cars.findFirst({
    where: eq(cars.id, carId),
  });

  if (!car) return notFound();

  // Fetch bookings for this car
  const existingBookings = await db.select().from(bookings).where(eq(bookings.carId, carId));
  
  const bookedDates = existingBookings.map(b => ({
    start: b.startDate,
    end: b.endDate
  }));

  // Mock specs
  const specs = [
    { icon: Users, label: `${car.seats} Seats` },
    { icon: Gauge, label: car.transmission },
    { icon: Fuel, label: "Petrol" },
    { icon: CalendarIcon, label: "2024 Model" },
  ];

  const features = [
    "GPS Navigation",
    "Bluetooth / USB",
    "Reverse Camera",
    "Child Seat (Optional)",
    "Insurance Included",
    "24/7 Roadside Assist"
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left Column - Image */}
        <div className="space-y-6">
          <div className="rounded-xl overflow-hidden bg-muted aspect-4/3 relative">
             <img 
               src={car.imageUrl || "/placeholder-car.jpg"} 
               alt={`${car.make} ${car.model}`}
               className="w-full h-full object-cover"
             />
             <div className="absolute top-4 right-4">
               <Badge className="text-lg py-1 px-3" variant={car.status === "available" ? "default" : "secondary"}>
                 {car.status}
               </Badge>
             </div>
          </div>
          
           {/* Availability Calendar (Moved here or kept on right?) Let's put it here for visibility */}
           <div className="border rounded-xl p-6 bg-card">
              <h3 className="text-lg font-semibold mb-4">Availability</h3>
              <AvailabilityCalendar bookedDates={bookedDates} />
           </div>
        </div>

        {/* Right Column - Details & Booking */}
        <div className="space-y-8">
          <div>
            <div className="flex items-center gap-2 mb-2">
                 <h1 className="text-4xl font-bold">{car.make} {car.model}</h1>
            </div>
            <p className="text-xl text-muted-foreground">{car.type}</p>
            <div className="flex items-center gap-1 mt-2 text-yellow-500">
                <Star className="fill-current w-5 h-5" />
                <Star className="fill-current w-5 h-5" />
                <Star className="fill-current w-5 h-5" />
                <Star className="fill-current w-5 h-5" />
                <Star className="fill-current w-5 h-5" />
                <span className="text-muted-foreground text-sm ml-2">(12 reviews)</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
             {specs.map((spec, i) => (
               <div key={i} className="flex items-center gap-3 p-3 bg-muted/30 rounded-lg border">
                 <spec.icon className="h-5 w-5 text-primary" />
                 <span className="font-medium">{spec.label}</span>
               </div>
             ))}
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-3">Features</h3>
            <ul className="grid grid-cols-2 gap-2">
                {features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-muted-foreground">
                        <Check className="h-4 w-4 text-green-500" />
                        {feature}
                    </li>
                ))}
            </ul>
          </div>

          <div className="p-6 bg-card border rounded-xl shadow-sm space-y-6 sticky top-24">
              <div className="flex items-baseline justify-between">
                  <span className="text-muted-foreground">Daily Rate</span>
                  <span className="text-3xl font-bold">฿{car.pricePerDay.toLocaleString()}</span>
              </div>
              
              <div className="space-y-2">
                  <p className="text-sm font-medium">Select Dates for Availability</p>
                  <BookingModal 
                    carId={car.id} 
                    pricePerDay={car.pricePerDay}
                    make={car.make}
                    model={car.model}
                  />
                  <p className="text-xs text-center text-muted-foreground mt-2">
                      Free cancellation up to 24 hours before pickup.
                  </p>
              </div>
          </div>
        </div>
      </div>
      
       {/* Reviews Section */}
       <div className="mt-16">
          <ReviewsList />
       </div>
    </div>
  );
}
