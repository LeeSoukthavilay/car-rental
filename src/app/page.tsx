import { SearchForm } from "@/components/search-form";
import { db } from "@/lib/db";
import { cars } from "@/lib/schema";
import { CarCard } from "@/components/car-card";
import { Button } from "@/components/ui/button";
import { CalendarIcon as CalendarIconLucide, Search, Car } from "lucide-react";
import Link from "next/link";

export default async function Home() {
  // Fetch featured cars (limit 3)
  const featuredCars = await db.select().from(cars).limit(3);

  return (
    <div className="flex flex-col min-h-[calc(100vh-4rem)]">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center bg-black/50 text-white">
        {/* Background Image Placeholder */}
        <div 
          className="absolute inset-0 z-[-1] bg-cover bg-center"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1485291571150-772bcfc10da5?q=80&w=2128&auto=format&fit=crop')",
            filter: "brightness(0.5)"
          }}
        />
        
        <div className="container mx-auto px-4 text-center space-y-6">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
            Drive Your Dream
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 max-w-2xl mx-auto">
            Premium car rental service with a wide range of luxury and city cars.
            Book now and enjoy the ride.
          </p>
          
          <SearchForm />
        </div>
      </section>

      {/* Featured Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
            <div className="flex justify-between items-end mb-12">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight mb-2">Featured Vehicles</h2>
                    <p className="text-muted-foreground">Select from our top-rated premium fleet.</p>
                </div>
                <Button variant="outline" asChild>
                    <Link href="/cars">View All Cars</Link>
                </Button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {featuredCars.map((car) => (
                    <CarCard key={car.id} car={car} />
                ))}
            </div>
        </div>
      </section>
      
       {/* Services / USP */}
       <section className="py-20 bg-muted/50">
           <div className="container mx-auto px-4 text-center">
               <h2 className="text-3xl font-bold mb-12">Why Choose DriveX?</h2>
               <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                   <div className="p-6 bg-background rounded-lg shadow-sm">
                       <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 text-primary">
                           <CalendarIconLucide className="h-6 w-6" />
                       </div>
                       <h3 className="text-xl font-semibold mb-2">Easy Booking</h3>
                       <p className="text-muted-foreground">Book your car in just a few clicks with our streamlined process.</p>
                   </div>
                   <div className="p-6 bg-background rounded-lg shadow-sm">
                        <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 text-primary">
                           <Search className="h-6 w-6" />
                       </div>
                       <h3 className="text-xl font-semibold mb-2">Premium Fleet</h3>
                       <p className="text-muted-foreground">Maintained to the highest standards for your safety and comfort.</p>
                   </div>
                   <div className="p-6 bg-background rounded-lg shadow-sm">
                        <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 text-primary">
                           <Search className="h-6 w-6" />
                       </div>
                       <h3 className="text-xl font-semibold mb-2">Transparent Pricing</h3>
                       <p className="text-muted-foreground">No hidden fees. What you see is exactly what you pay.</p>
                   </div>
               </div>
           </div>
       </section>
    </div>
  );
}
