import { db } from "@/lib/db";
import { cars } from "@/lib/schema";
import { CarCard } from "@/components/car-card";
import { SearchFilters } from "@/components/search-filters";
import { eq } from "drizzle-orm";

interface CarsPageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

export const metadata = {
  title: "All Cars - DriveX",
  description: "Browse our premium collection of vehicles.",
};

export default async function CarsPage({ searchParams }: CarsPageProps) {
  const params = await searchParams;
  const typeFilter = typeof params.type === 'string' ? params.type : undefined;

  let query = db.select().from(cars).$dynamic();
  
  if (typeFilter) {
    query = query.where(eq(cars.type, typeFilter));
  }

  const allCars = await query;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Our Fleet</h1>
          <p className="text-muted-foreground mt-1">
            Explore our wide range of vehicles for every occasion.
          </p>
        </div>
      </div>

       {/* Filters Section Component */}
       <SearchFilters initialType={typeFilter} />

      {/* Cars Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {allCars.length > 0 ? (
            allCars.map((car) => (
                <CarCard key={car.id} car={car} />
            ))
        ) : (
            <div className="col-span-3 text-center py-12">
                <p className="text-muted-foreground text-lg">No cars found matching your criteria.</p>
            </div>
        )}
      </div>
    </div>
  );
}
