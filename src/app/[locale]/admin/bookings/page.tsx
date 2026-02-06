import { db } from "@/lib/db";
import { bookings, cars, customers } from "@/lib/schema";
import { eq, desc } from "drizzle-orm";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";
import { BookingAction } from "@/components/booking-action";

export default async function AdminBookingsPage() {
  const allBookings = await db
    .select({
      id: bookings.id,
      car: cars.model,
      customer: customers.name,
      startDate: bookings.startDate,
      endDate: bookings.endDate,
      totalPrice: bookings.totalPrice,
      status: bookings.status,
    })
    .from(bookings)
    .leftJoin(cars, eq(bookings.carId, cars.id))
    .leftJoin(customers, eq(bookings.customerId, customers.id))
    .orderBy(desc(bookings.id));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Bookings Management</h1>
      </div>

      <div className="border rounded-md bg-white">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>Car</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Dates</TableHead>
              <TableHead>Total Price</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {allBookings.map((booking) => (
              <TableRow key={booking.id}>
                <TableCell>#{booking.id}</TableCell>
                <TableCell>{booking.car}</TableCell>
                <TableCell>{booking.customer || "Guest"}</TableCell>
                <TableCell>
                  <div className="flex flex-col text-xs">
                    <span>{format(booking.startDate, "MMM d, yyyy")}</span>
                    <span className="text-muted-foreground">to</span>
                    <span>{format(booking.endDate, "MMM d, yyyy")}</span>
                  </div>
                </TableCell>
                <TableCell>฿{booking.totalPrice.toLocaleString()}</TableCell>
                <TableCell>
                  <Badge variant={booking.status === "confirmed" ? "default" : "secondary"}>
                    {booking.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                    <BookingAction bookingId={booking.id} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
