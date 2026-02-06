import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Car } from "@/lib/schema";
import { Users, Gauge, Fuel } from "lucide-react";

interface CarCardProps {
  car: Car;
}

export function CarCard({ car }: CarCardProps) {
  return (
    <div className="rounded-xl border bg-card text-card-foreground shadow-sm overflow-hidden group hover:shadow-md transition-all flex flex-col h-full">
      <div className="h-48 bg-muted relative overflow-hidden">
        <img 
          src={car.imageUrl || "/placeholder-car.jpg"} 
          alt={`${car.make} ${car.model}`}
          className="w-full h-full object-cover transition-transform group-hover:scale-105"
        />
        <div className="absolute top-2 right-2">
          <Badge variant={car.status === "available" ? "default" : "secondary"}>
            {car.status}
          </Badge>
        </div>
      </div>
      <div className="p-6 flex flex-col grow">
        <div className="mb-4">
          <h3 className="text-xl font-semibold">{car.make} {car.model}</h3>
          <p className="text-muted-foreground text-sm">{car.type}</p>
        </div>
        
        <div className="grid grid-cols-3 gap-2 mb-6 text-sm text-muted-foreground">
          <div className="flex flex-col items-center gap-1 p-2 bg-muted/50 rounded-lg">
            <Users className="h-4 w-4" />
            <span>{car.seats} Seats</span>
          </div>
          <div className="flex flex-col items-center gap-1 p-2 bg-muted/50 rounded-lg">
            <Gauge className="h-4 w-4" />
            <span>{car.transmission}</span>
          </div>
          <div className="flex flex-col items-center gap-1 p-2 bg-muted/50 rounded-lg">
            <Fuel className="h-4 w-4" />
            <span>Petrol</span>
          </div>
        </div>

        <div className="mt-auto flex items-center justify-between gap-4">
          <div>
            <span className="text-lg font-bold">฿{car.pricePerDay.toLocaleString()}</span>
            <span className="text-sm text-muted-foreground">/day</span>
          </div>
          <Button asChild>
            <Link href={`/cars/${car.id}`}>Details</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
