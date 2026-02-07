"use strict";
"use client";

import { useState, useMemo } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

export default function ROICalculator() {
  // Inputs
  const [carPrice, setCarPrice] = useState(1000000);
  const [downPayment, setDownPayment] = useState(200000);
  const [customizationCost, setCustomizationCost] = useState(50000);
  const [interestRateYearly, setInterestRateYearly] = useState(5);
  const [loanTermYears, setLoanTermYears] = useState(5);

  const [dailyRent, setDailyRent] = useState(1500);
  const [daysRentedPerMonth, setDaysRentedPerMonth] = useState(20);

  const [insurancePerYear, setInsurancePerYear] = useState(20000);
  const [maintenancePerMonth, setMaintenancePerMonth] = useState(2000);
  const [staffCostPerMonth, setStaffCostPerMonth] = useState(1000);

  // Calculations
  const calculations = useMemo(() => {
    const principal = carPrice - downPayment;
    const rateMonthly = interestRateYearly / 100 / 12;
    const totalMonths = loanTermYears * 12;

    // Monthly Installment (PMT formula approximation for flat rate usually used in cars in TH)
    // Flat rate formula: ((Principal * Interest * Years) + Principal) / Months
    // Valid for car loans in Thailand mostly.
    const totalInterest = principal * (interestRateYearly / 100) * loanTermYears;
    const totalPayment = principal + totalInterest;
    const monthlyInstallment = totalPayment / totalMonths;

    // Standard Amortization formula (for comparison/option)
    // const monthlyInstallment = 
    //   (principal * rateMonthly * Math.pow(1 + rateMonthly, totalMonths)) /
    //   (Math.pow(1 + rateMonthly, totalMonths) - 1);

    const monthlyRevenue = dailyRent * daysRentedPerMonth;

    const monthlyInsurance = insurancePerYear / 12;
    const totalMonthlyExpense = monthlyInstallment + monthlyInsurance + maintenancePerMonth + staffCostPerMonth;

    const netProfit = monthlyRevenue - totalMonthlyExpense;

    const initialInvestment = downPayment + customizationCost;
    const breakEvenMonths = netProfit > 0 ? initialInvestment / netProfit : Infinity;

    return {
      monthlyInstallment,
      monthlyRevenue,
      totalMonthlyExpense,
      netProfit,
      breakEvenMonths,
      initialInvestment
    };
  }, [
    carPrice, downPayment, customizationCost, interestRateYearly, loanTermYears,
    dailyRent, daysRentedPerMonth, insurancePerYear, maintenancePerMonth, staffCostPerMonth
  ]);

  // Chart Data (Projection for 5 years)
  const chartData = useMemo(() => {
    const data = [];
    const months = 60; // 5 years
    let cumulativeCashFlow = -calculations.initialInvestment;

    for (let i = 0; i <= months; i++) {
      data.push({
        month: i,
        cashFlow: cumulativeCashFlow,
        breakEvenLine: 0,
      });
      cumulativeCashFlow += calculations.netProfit;
    }
    return data;
  }, [calculations]);

  const formatter = new Intl.NumberFormat('th-TH', {
    style: 'currency',
    currency: 'THB',
    maximumFractionDigits: 0,
  });

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Investment Parameters</CardTitle>
            <CardDescription>Enter car details and loan terms</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Car Price</Label>
                <Input type="number" value={carPrice} onChange={(e) => setCarPrice(Number(e.target.value))} />
              </div>
              <div className="space-y-2">
                <Label>Down Payment</Label>
                <Input type="number" value={downPayment} onChange={(e) => setDownPayment(Number(e.target.value))} />
              </div>
              <div className="space-y-2">
                <Label>Customization</Label>
                <Input type="number" value={customizationCost} onChange={(e) => setCustomizationCost(Number(e.target.value))} />
              </div>
            </div>
            <Separator />
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Interest Rate (%) / Year</Label>
                <Input type="number" value={interestRateYearly} onChange={(e) => setInterestRateYearly(Number(e.target.value))} />
              </div>
              <div className="space-y-2">
                <Label>Loan Term (Years)</Label>
                <Input type="number" value={loanTermYears} onChange={(e) => setLoanTermYears(Number(e.target.value))} />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Operational Assumptions</CardTitle>
            <CardDescription>Revenue and expense estimates</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Daily Rent</Label>
                <Input type="number" value={dailyRent} onChange={(e) => setDailyRent(Number(e.target.value))} />
              </div>
              <div className="space-y-2">
                <Label>Days Rented / Month</Label>
                <Input type="number" value={daysRentedPerMonth} onChange={(e) => setDaysRentedPerMonth(Number(e.target.value))} />
              </div>
            </div>
            <Separator />
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Insurance / Year</Label>
                <Input type="number" value={insurancePerYear} onChange={(e) => setInsurancePerYear(Number(e.target.value))} />
              </div>
              <div className="space-y-2">
                <Label>Maintenance / Month</Label>
                <Input type="number" value={maintenancePerMonth} onChange={(e) => setMaintenancePerMonth(Number(e.target.value))} />
              </div>
              <div className="space-y-2">
                <Label>Staff Cost / Month</Label>
                <Input type="number" value={staffCostPerMonth} onChange={(e) => setStaffCostPerMonth(Number(e.target.value))} />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-6">
        <Card className="bg-slate-50 border-slate-200">
          <CardHeader>
            <CardTitle className="text-xl">Financial Analysis</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Monthly Revenue</p>
                <p className="text-2xl font-bold text-green-600">{formatter.format(calculations.monthlyRevenue)}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Monthly Expense</p>
                <p className="text-2xl font-bold text-red-600">{formatter.format(calculations.totalMonthlyExpense)}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Net Profit (Cash Flow)</p>
                <p className={`text-2xl font-bold ${calculations.netProfit > 0 ? 'text-blue-600' : 'text-red-600'}`}>
                  {formatter.format(calculations.netProfit)}
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Monthly Installment</p>
                <p className="text-lg font-semibold">{formatter.format(calculations.monthlyInstallment)}</p>
              </div>
            </div>
            <Separator />
            <div>
              <p className="text-sm text-muted-foreground">Break-Even Point</p>
              <p className="text-3xl font-bold">
                {calculations.breakEvenMonths === Infinity ? "Never" : `${calculations.breakEvenMonths.toFixed(1)} Months`}
              </p>
              <p className="text-xs text-muted-foreground">
                ({(calculations.breakEvenMonths / 12).toFixed(1)} Years)
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Cash Flow Projection</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" label={{ value: 'Months', position: 'insideBottomRight', offset: -5 }} />
                <YAxis tickFormatter={(value) => `${value / 1000}k`} />
                <Tooltip formatter={(value: number) => formatter.format(value)} />
                <Legend />
                <Line type="monotone" dataKey="cashFlow" stroke="#2563eb" name="Cumulative Cash Flow" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="breakEvenLine" stroke="#ef4444" name="Break Even" strokeDasharray="5 5" dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
