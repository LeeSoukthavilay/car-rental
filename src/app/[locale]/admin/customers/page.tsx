import { db } from "@/lib/db";
import { customers } from "@/lib/schema";
import { eq, desc, count } from "drizzle-orm";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { CustomerAction } from "@/components/customer-action";
import { PaginationControls } from "@/components/ui/pagination-controls"; // Ensure this path is correct

export default async function AdminCustomersPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; limit?: string }>;
}) {
  const { page: pageParam, limit: limitParam } = await searchParams;
  const page = parseInt(pageParam || "1");
  const limit = parseInt(limitParam || "10");
  const offset = (page - 1) * limit;

  // Get total count
  const totalCountResult = await db.select({ count: count() }).from(customers);
  const totalCount = totalCountResult[0].count;
  const totalPages = Math.ceil(totalCount / limit);

  // Get paginated data
  const allCustomers = await db
    .select()
    .from(customers)
    .orderBy(desc(customers.id))
    .limit(limit)
    .offset(offset);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Customer Management</h1>
      </div>

      <div className="border rounded-md bg-white">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Phone</TableHead>
              <TableHead>Nationality</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {allCustomers.map((customer) => (
              <TableRow key={customer.id}>
                <TableCell>#{customer.id}</TableCell>
                <TableCell className="font-medium">{customer.name}</TableCell>
                <TableCell>{customer.email}</TableCell>
                <TableCell>{customer.phone}</TableCell>
                <TableCell>{customer.nationality || "-"}</TableCell>
                <TableCell>
                  <Badge variant={customer.blacklistStatus ? "destructive" : "outline"}>
                    {customer.blacklistStatus ? "Blacklisted" : "Active"}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <CustomerAction customer={customer} />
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
