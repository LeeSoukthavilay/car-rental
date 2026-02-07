"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useMemo } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

// Mock Data for Thailand Tourism Stats (Millions of arrivals)
// derived from research: Jan-24 ~2.5M, Jan-25 ~3.7M, etc.
const NATIONAL_STATS: Record<string, number> = {
  "2024-01": 2.7, "2024-02": 2.8, "2024-03": 2.6, "2024-04": 2.5,
  "2024-05": 2.3, "2024-06": 2.4, "2024-07": 2.8, "2024-08": 2.9,
  "2024-09": 2.2, "2024-10": 2.5, "2024-11": 2.8, "2024-12": 3.2,
  "2025-01": 3.7, "2025-02": 3.4,
};

interface AnalysisPageProps {
  bookings: any[];
  customers: any[];
}

// COLORS for charts
const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

export default function AnalysisDashboard({ bookings, customers }: AnalysisPageProps) {

  // 1. Customer Segmentation (Local vs Tourist)
  const segmentationData = useMemo(() => {
    let local = 0;
    let tourist = 0;

    customers.forEach((c) => {
      // Logic: If has ID Card -> Local, If has Passport (implied by lack of ID card or explicit field) -> Tourist
      // For this schema, we check if idCardNumber is present.
      if (c.idCardNumber) {
        local++;
      } else {
        tourist++;
      }
    });

    return [
      { name: "Local (Thai ID)", value: local },
      { name: "International (Passport)", value: tourist },
    ];
  }, [customers]);

  // 1.5 Customers by Nationality
  const nationalityData = useMemo(() => {
    const stats: Record<string, number> = {};
    customers.forEach((c) => {
      const nat = c.nationality || "Unknown";
      stats[nat] = (stats[nat] || 0) + 1;
    });

    return Object.entries(stats)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);
  }, [customers]);

  // 2. Revenue by Customer Type
  const revenueData = useMemo(() => {
    let localRev = 0;
    let touristRev = 0;

    bookings.forEach((b) => {
      const customer = customers.find((c) => c.id === b.customerId);
      if (customer) {
        if (customer.idCardNumber) {
          localRev += b.totalPrice;
        } else {
          touristRev += b.totalPrice;
        }
      }
    });

    return [
      { name: "Local Market", value: localRev },
      { name: "Intl. Market", value: touristRev },
    ];
  }, [bookings, customers]);


  // 3. Location Analysis (Top Pickup/Dropoff)
  const locationData = useMemo(() => {
    const locs: Record<string, number> = {};

    bookings.forEach((b) => {
      const p = b.pickupLocation;
      locs[p] = (locs[p] || 0) + 1;
    });

    return Object.entries(locs)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5); // Top 5
  }, [bookings]);

  // 4. Market Trends (Internal vs National)
  const trendsData = useMemo(() => {
    const internalStats: Record<string, number> = {};

    bookings.forEach((b) => {
      const date = new Date(b.startDate);
      const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
      internalStats[key] = (internalStats[key] || 0) + 1;
    });

    // Merge with National Stats
    const allKeys = Array.from(new Set([...Object.keys(NATIONAL_STATS), ...Object.keys(internalStats)])).sort();

    return allKeys.map((key) => ({
      name: key,
      internal: internalStats[key] || 0,
      national: NATIONAL_STATS[key] || 0, // In Millions
    }));
  }, [bookings]);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">Customer & Market Analysis</h1>
      <p className="text-muted-foreground">Insights into customer demographics, location trends, and market performance.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* Customer Segmentation */}
        <Card>
          <CardHeader>
            <CardTitle>Customer Segmentation</CardTitle>
            <CardDescription>Local vs International Customer Base</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={segmentationData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {segmentationData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Customers by Nationality */}
        <Card>
          <CardHeader>
            <CardTitle>Customers by Nationality</CardTitle>
            <CardDescription>Distribution of customers by their nationality</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={nationalityData} layout="vertical" margin={{ left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis dataKey="name" type="category" width={80} />
                <Tooltip />
                <Legend />
                <Bar dataKey="value" fill="#8884d8" name="Customers">
                  {nationalityData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Revenue Share */}
        <Card>
          <CardHeader>
            <CardTitle>Revenue Distribution</CardTitle>
            <CardDescription>Revenue share by customer origin</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip formatter={(value) => `฿${value.toLocaleString()}`} />
                <Bar dataKey="value" fill="#82ca9d">
                  {revenueData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Location Analysis */}
        <Card className="col-span-1 md:col-span-2">
          <CardHeader>
            <CardTitle>Popular Pickup Locations</CardTitle>
            <CardDescription>Top locations where rentals start</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={locationData} layout="vertical" margin={{ left: 50 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis dataKey="name" type="category" width={100} />
                <Tooltip />
                <Bar dataKey="count" fill="#8884d8" barSize={30} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Market Trends */}
        <Card className="col-span-1 md:col-span-2">
          <CardHeader>
            <CardTitle>Market Trends Benchmark</CardTitle>
            <CardDescription>Your Monthly Bookings vs National Tourism Arrivals (Millions)</CardDescription>
          </CardHeader>
          <CardContent className="h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendsData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis yAxisId="left" label={{ value: 'Your Bookings', angle: -90, position: 'insideLeft' }} />
                <YAxis yAxisId="right" orientation="right" label={{ value: 'National Arrivals (Millions)', angle: 90, position: 'insideRight' }} />
                <Tooltip />
                <Legend />
                <Line yAxisId="left" type="monotone" dataKey="internal" name="Your Bookings" stroke="#8884d8" strokeWidth={2} activeDot={{ r: 8 }} />
                <Line yAxisId="right" type="monotone" dataKey="national" name="Thailand Arrivals (M)" stroke="#82ca9d" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

      </div>
    </div>
  );
}
