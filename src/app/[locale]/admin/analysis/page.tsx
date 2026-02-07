import { db } from "@/lib/db";
import AnalysisDashboard from "@/components/AnalysisDashboard";

export default async function AnalysisPage() {
  const bookings = await db.query.bookings.findMany();
  const customers = await db.query.customers.findMany();

  return <AnalysisDashboard bookings={bookings} customers={customers} />;
}
