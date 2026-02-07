import { db } from "@/lib/db";
import { cars } from "@/lib/schema";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Edit, Trash2, Plus } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { CarAction } from "@/components/car-action";
import { count, desc } from "drizzle-orm";
import { PaginationControls } from "@/components/ui/pagination-controls";

export default async function AdminCarsPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; limit?: string }>;
}) {
  const { page: pageParam, limit: limitParam } = await searchParams;
  const page = parseInt(pageParam || "1");
  const limit = parseInt(limitParam || "10");
  const offset = (page - 1) * limit;

  // Get total count
  const totalCountResult = await db.select({ count: count() }).from(cars);
  const totalCount = totalCountResult[0].count;
  const totalPages = Math.ceil(totalCount / limit);

  // Get paginated data
  const allCars = await db
    .select()
    .from(cars)
    .orderBy(cars.id)
    .limit(limit)
    .offset(offset);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Fleet Management</h1>
        <Button asChild>
          <Link href="/admin/cars/new">
            <Plus className="mr-2 h-4 w-4" /> Add Car
          </Link>
        </Button>
      </div>

      <div className="border rounded-md bg-white">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>Image</TableHead>
              <TableHead>Make/Model</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Display Order</TableHead>
              <TableHead>Plate</TableHead>
              <TableHead>Price/Day</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {allCars.map((car) => (
              <TableRow key={car.id}>
                <TableCell>{car.id}</TableCell>
                <TableCell>
                  <img
                    src={car.imageUrl || "/placeholder-car.jpg"}
                    alt={car.model}
                    className="h-10 w-16 object-cover rounded"
                  />
                </TableCell>
                <TableCell className="font-medium">
                  {car.make} {car.model}
                </TableCell>
                <TableCell>{car.type}</TableCell>
                <TableCell>
                  <Badge variant="outline">{car.displayOrder}</Badge>
                </TableCell>
                <TableCell>{car.plateNumber}</TableCell>
                <TableCell>฿{car.pricePerDay.toLocaleString()}</TableCell>
                <TableCell>
                  <Badge variant={car.status === "available" ? "default" : "secondary"}>
                    {car.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <CarAction carId={car.id} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <PaginationControls currentPage={page} totalPages={totalPages} />
    </div>
  );
}
