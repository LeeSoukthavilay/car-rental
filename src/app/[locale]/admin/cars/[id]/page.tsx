import { db } from "@/lib/db";
import { cars, bookings, maintenance, vehicleDocuments, accidents } from "@/lib/schema";
import { eq, desc } from "drizzle-orm";
import { notFound } from "next/navigation";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { format } from "date-fns";
import { Car as CarIcon, DollarSign, Wrench, Shield, AlertTriangle, FileText, Pencil } from "lucide-react";
import Image from "next/image";
import { Link } from "@/i18n/routing";
import { MaintenanceForm } from "@/components/MaintenanceForm";
import { AccidentForm } from "@/components/AccidentForm";

interface PageProps {
  params: Promise<{ id: string; locale: string }>;
}

export default async function VehicleDetailPage({ params }: PageProps) {
  const { id } = await params;
  const carId = parseInt(id);

  if (isNaN(carId)) notFound();

  const car = await db.query.cars.findFirst({
    where: eq(cars.id, carId),
    with: {
      bookings: {
        orderBy: [desc(bookings.startDate)],
        limit: 5,
      },
      maintenance: {
        orderBy: [desc(maintenance.date)],
      },
      documents: true,
      accidents: {
        orderBy: [desc(accidents.date)],
      },
    },
  });

  if (!car) notFound();

  // Financial Stats (Simple Calculation)
  const totalRevenue = car.bookings.reduce((sum, b) => sum + b.totalPrice, 0);
  const totalMaintenanceCost = car.maintenance.reduce((sum, m) => sum + m.cost, 0);
  const totalAccidentCost = car.accidents.reduce((sum, a) => sum + (a.cost || 0), 0);
  const netIncome = totalRevenue - totalMaintenanceCost - totalAccidentCost;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{car.make} {car.model} ({car.year || "N/A"})</h1>
          <p className="text-muted-foreground">VIN: {car.vin || "N/A"} • Plate: {car.plateNumber}</p>
        </div>
        <div className="flex gap-2">
          <Badge variant={car.status === "available" ? "default" : "destructive"} className="text-lg px-4 py-1">
            {car.status}
          </Badge>
          <Button variant="outline" size="icon" asChild>
            <Link href={`/admin/cars/${carId}/edit`}>
              <Pencil className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="financials">Financials</TabsTrigger>
          <TabsTrigger value="maintenance">Maintenance</TabsTrigger>
          <TabsTrigger value="documents">Documents</TabsTrigger>
          <TabsTrigger value="accidents">Accidents</TabsTrigger>
        </TabsList>

        {/* OVERVIEW TAB */}
        <TabsContent value="overview" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Car Image & Info */}
            <Card className="col-span-1 md:col-span-2">
              <CardHeader>
                <CardTitle>Vehicle Information</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col md:flex-row gap-6">
                <div className="w-full md:w-1/3 relative aspect-video rounded-lg overflow-hidden bg-muted">
                  {car.imageUrl ? (
                    <Image src={car.imageUrl} alt={car.model} fill className="object-cover" />
                  ) : (
                    <div className="flex items-center justify-center h-full"><CarIcon className="w-12 h-12 text-muted-foreground" /></div>
                  )}
                </div>
                <div className="space-y-2 flex-1">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <span className="text-sm text-muted-foreground">Type</span>
                      <p className="font-medium">{car.type}</p>
                    </div>
                    <div>
                      <span className="text-sm text-muted-foreground">Transmission</span>
                      <p className="font-medium">{car.transmission}</p>
                    </div>
                    <div>
                      <span className="text-sm text-muted-foreground">Seats</span>
                      <p className="font-medium">{car.seats}</p>
                    </div>
                    <div>
                      <span className="text-sm text-muted-foreground">Color</span>
                      <p className="font-medium">{car.color || "-"}</p>
                    </div>
                    <div>
                      <span className="text-sm text-muted-foreground">Purchase Price</span>
                      <p className="font-medium">฿{car.purchasePrice?.toLocaleString() || "-"}</p>
                    </div>
                    <div>
                      <span className="text-sm text-muted-foreground">Purchase Date</span>
                      <p className="font-medium">{car.purchaseDate ? format(car.purchaseDate, "PPP") : "-"}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Total Bookings</span>
                  <span className="font-bold">{car.bookings.length}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Total Revenue</span>
                  <span className="font-bold text-green-600">฿{totalRevenue.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Maintenance Cost</span>
                  <span className="font-bold text-red-600">฿{totalMaintenanceCost.toLocaleString()}</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* FINANCIALS TAB */}
        <TabsContent value="financials">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><DollarSign className="w-5 h-5" /> Financial Performance</CardTitle>
              <CardDescription>Revenue vs Expenses analysis for this vehicle.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <div className="p-4 border rounded-lg bg-green-50">
                  <p className="text-sm text-green-700 font-medium">Total Revenue</p>
                  <p className="text-2xl font-bold text-green-900">฿{totalRevenue.toLocaleString()}</p>
                </div>
                <div className="p-4 border rounded-lg bg-red-50">
                  <p className="text-sm text-red-700 font-medium">Total Expenses</p>
                  <p className="text-xs text-red-500 mb-1">(Maintenance + Accidents)</p>
                  <p className="text-2xl font-bold text-red-900">฿{(totalMaintenanceCost + totalAccidentCost).toLocaleString()}</p>
                </div>
                <div className="p-4 border rounded-lg bg-blue-50">
                  <p className="text-sm text-blue-700 font-medium">Net Income</p>
                  <p className="text-2xl font-bold text-blue-900">฿{netIncome.toLocaleString()}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* MAINTENANCE TAB */}
        <TabsContent value="maintenance">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div className="space-y-1">
                <CardTitle className="flex items-center gap-2"><Wrench className="w-5 h-5" /> Maintenance History</CardTitle>
                <CardDescription>Log of all repairs and services.</CardDescription>
              </div>
              <MaintenanceForm carId={carId} />
            </CardHeader>
            <CardContent>
              {car.maintenance.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">No maintenance records found.</div>
              ) : (
                <div className="space-y-4">
                  {car.maintenance.map((record) => (
                    <div key={record.id} className="flex items-start justify-between border-b pb-4 last:border-0 last:pb-0">
                      <div>
                        <p className="font-bold">{record.type}</p>
                        <p className="text-sm text-muted-foreground">{record.description}</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          Garage: {record.garageName || "-"} • Mileage: {record.mileage?.toLocaleString() || "-"} km
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-red-600">-฿{record.cost.toLocaleString()}</p>
                        <p className="text-xs text-muted-foreground">{record.date ? format(record.date, "PPP") : "-"}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* DOCUMENTS TAB */}
        <TabsContent value="documents">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div className="space-y-1">
                <CardTitle className="flex items-center gap-2"><FileText className="w-5 h-5" /> Vehicle Documents</CardTitle>
                <CardDescription>Insurance, Registration, and Tax documents.</CardDescription>
              </div>
              <Button size="sm">Upload Document</Button>
            </CardHeader>
            <CardContent>
              {car.documents.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">No documents uploaded.</div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {car.documents.map((doc) => (
                    <div key={doc.id} className="flex items-center p-3 border rounded-lg gap-3">
                      <div className="bg-blue-100 p-2 rounded">
                        <Shield className="w-5 h-5 text-blue-600" />
                      </div>
                      <div className="flex-1 overflow-hidden">
                        <p className="font-medium truncate capitalize">{doc.type}</p>
                        <p className="text-xs text-muted-foreground truncate">Policy: {doc.policyNumber || "-"}</p>
                        <p className="text-xs text-muted-foreground">
                          Expires: {doc.expiryDate ? format(doc.expiryDate, "PPP") : "N/A"}
                        </p>
                      </div>
                      <Button variant="ghost" size="sm" asChild>
                        <a href={doc.fileUrl} target="_blank" rel="noreferrer">View</a>
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* ACCIDENTS TAB */}
        <TabsContent value="accidents">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div className="space-y-1">
                <CardTitle className="flex items-center gap-2"><AlertTriangle className="w-5 h-5 text-red-500" /> Accident History</CardTitle>
                <CardDescription>Record of accidents and damages.</CardDescription>
              </div>
              <AccidentForm carId={carId} />
            </CardHeader>
            <CardContent>
              {car.accidents.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">No accidents recorded.</div>
              ) : (
                <div className="space-y-4">
                  {car.accidents.map((record) => (
                    <div key={record.id} className="flex items-start justify-between border-b pb-4 last:border-0 last:pb-0">
                      <div>
                        <Badge variant={record.status === "resolved" ? "outline" : "destructive"}>{record.status}</Badge>
                        <p className="font-bold mt-1">{record.description}</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          Booking ID: {record.bookingId ? `#${record.bookingId}` : "N/A"}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-red-600">-฿{record.cost?.toLocaleString() || "0"}</p>
                        <p className="text-xs text-muted-foreground">{record.date ? format(record.date, "PPP") : "-"}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

      </Tabs>
    </div>
  );
}
