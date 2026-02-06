import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, Car, Calendar, Users } from "lucide-react";
import { db } from "@/lib/db";
import { cars, bookings, customers } from "@/lib/schema";
import { count, sum } from "drizzle-orm";
import { getTranslations } from "next-intl/server";

export default async function AdminDashboard() {
  const t = await getTranslations("Admin");
  
  // Aggregate data
  const carCount = await db.select({ count: count() }).from(cars);
  const bookingCount = await db.select({ count: count() }).from(bookings);
  const customerCount = await db.select({ count: count() }).from(customers);
  const totalRevenue = await db.select({ value: sum(bookings.totalPrice) }).from(bookings);

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between">
         <h1 className="text-3xl font-bold tracking-tight">{t("dashboard")}</h1>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {/* Total Revenue */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t("totalRevenue")}</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">฿{(parseInt(totalRevenue[0].value || '0')).toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              +20.1% {t("fromLastMonth")}
            </p>
          </CardContent>
        </Card>
        
        {/* Bookings */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t("bookings")}</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{bookingCount[0].count}</div>
            <p className="text-xs text-muted-foreground">
              +19% {t("fromLastMonth")}
            </p>
          </CardContent>
        </Card>

        {/* Fleet Status */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t("totalCars")}</CardTitle>
            <Car className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{carCount[0].count}</div>
            <div className="flex gap-2 text-xs text-muted-foreground mt-1">
               <span className="text-green-500">2 {t("available")}</span>
               <span className="text-orange-500">1 {t("rented")}</span>
            </div>
          </CardContent>
        </Card>

        {/* Customers */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t("customers")}</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{customerCount[0].count}</div>
             <p className="text-xs text-muted-foreground">
              +201 {t("sinceLastHour")}
            </p>
          </CardContent>
        </Card>
      </div>
      
      {/* Recent Bookings Placeholder area */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>{t("overview")}</CardTitle>
          </CardHeader>
          <CardContent className="pl-2">
            <div className="h-[200px] flex items-center justify-center text-muted-foreground">
                Revenue Chart Placeholder
            </div>
          </CardContent>
        </Card>
        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>{t("recentSales")}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-8">
               <div className="flex items-center">
                  <div className="space-y-1">
                    <p className="text-sm font-medium leading-none">John Doe</p>
                    <p className="text-sm text-muted-foreground">
                      john@example.com
                    </p>
                  </div>
                  <div className="ml-auto font-medium">+฿3,000</div>
               </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
