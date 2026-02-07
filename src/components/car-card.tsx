"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Car } from "@/lib/schema";
import { Users, Gauge, Fuel } from "lucide-react";

interface CarCardProps {
  car: Car;
}

import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback } from "react";

export function CarCard({ car }: CarCardProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });

  const scrollPrev = useCallback((e: React.MouseEvent) => {
    e.preventDefault(); // Prevent link navigation
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback((e: React.MouseEvent) => {
    e.preventDefault(); // Prevent link navigation
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  // Consolidate images: prioritize 'images' array, fallback to 'imageUrl'
  const displayImages = car.images && Array.isArray(car.images) && car.images.length > 0
    ? car.images
    : (car.imageUrl ? [car.imageUrl] : ["/placeholder-car.jpg"]);

  return (
    <div className="rounded-xl border bg-card text-card-foreground shadow-sm overflow-hidden group hover:shadow-md transition-all flex flex-col h-full relative">
      <div className="h-48 bg-muted relative overflow-hidden group/carousel">
        <div className="overflow-hidden h-full" ref={emblaRef}>
          <div className="flex h-full">
            {displayImages.map((src: any, index: number) => (
              <div className="flex-[0_0_100%] min-w-0" key={index}>
                <img
                  src={src as string}
                  alt={`${car.make} ${car.model} - ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Navigation Buttons (only if > 1 image) */}
        {displayImages.length > 1 && (
          <>
            <button
              onClick={scrollPrev}
              className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-1 rounded-full opacity-0 group-hover/carousel:opacity-100 transition-opacity z-10"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={scrollNext}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-1 rounded-full opacity-0 group-hover/carousel:opacity-100 transition-opacity z-10"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </>
        )}

        <div className="absolute top-2 right-2 z-10">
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
