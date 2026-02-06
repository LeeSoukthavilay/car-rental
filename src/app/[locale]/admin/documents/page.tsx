import { db } from "@/lib/db";
import { customers } from "@/lib/schema";
import { desc, isNotNull, eq } from "drizzle-orm";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FileText } from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { DocumentAction } from "@/components/document-action";
import { DocumentUpload } from "@/components/document-upload";
import { format } from "date-fns";

export default async function DocumentsPage() {
  // Fetch customers who have uploaded documents
  const allWithDocs = await db.select().from(customers).where(isNotNull(customers.idCardUrl)).orderBy(desc(customers.createdAt));
  
  // Fetch all customers for the upload dropdown
  const allCustomers = await db.select({ id: customers.id, name: customers.name, email: customers.email }).from(customers);

  // Also fetch stats
  const pendingCount = allWithDocs.filter(c => c.verificationStatus === 'pending').length;
  const verifiedCount = allWithDocs.filter(c => c.verificationStatus === 'verified').length;
  const rejectedCount = allWithDocs.filter(c => c.verificationStatus === 'rejected').length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Document Management</h1>
        <DocumentUpload customers={allCustomers} />
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Pending Review</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{pendingCount}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
             <CardTitle className="text-sm font-medium">Verified</CardTitle>
          </CardHeader>
          <CardContent>
             <div className="text-2xl font-bold text-green-600">{verifiedCount}</div>
          </CardContent>
        </Card>
        <Card>
           <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Rejected</CardTitle>
           </CardHeader>
           <CardContent>
              <div className="text-2xl font-bold text-red-600">{rejectedCount}</div>
           </CardContent>
        </Card>
      </div>

      <div className="border rounded-md bg-white">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>User</TableHead>
              <TableHead>Document Type</TableHead>
              <TableHead>Joined</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {allWithDocs.length === 0 ? (
                <TableRow>
                    <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                        No documents found. Upload one to start.
                    </TableCell>
                </TableRow>
            ) : (
                allWithDocs.map((doc) => (
                <TableRow key={doc.id}>
                    <TableCell className="font-medium">
                        <div className="flex flex-col">
                            <span>{doc.name}</span>
                            <span className="text-xs text-muted-foreground">#{doc.id}</span>
                        </div>
                    </TableCell>
                    <TableCell>
                        <div className="flex items-center gap-2">
                            <FileText className="h-4 w-4 text-muted-foreground" />
                            ID / License
                        </div>
                    </TableCell>
                    <TableCell>{doc.createdAt ? format(doc.createdAt, 'MMM d, yyyy') : 'N/A'}</TableCell>
                    <TableCell>
                    <Badge 
                        variant={doc.verificationStatus === "verified" ? "default" : doc.verificationStatus === "pending" ? "outline" : "destructive"}
                    >
                        {doc.verificationStatus || 'pending'}
                    </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                        <DocumentAction customerId={doc.id} currentStatus={doc.verificationStatus} idCardUrl={doc.idCardUrl} />
                    </TableCell>
                </TableRow>
                ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
