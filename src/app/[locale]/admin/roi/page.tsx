"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import { Calculator, TrendingUp, TrendingDown, AlertTriangle } from "lucide-react";

export default function ROICalculator() {
  // Inputs
  const [carPrice, setCarPrice] = useState(800000);
  const [downPayment, setDownPayment] = useState(200000);
  const [interestRate, setInterestRate] = useState(5);
  const [loanTerm, setLoanTerm] = useState(60); // months
  
  const [dailyRate, setDailyRate] = useState(1500);
  const [occupancyDays, setOccupancyDays] = useState(20);
  
  const [insuranceYearly, setInsuranceYearly] = useState(15000);
  const [maintenanceMonthly, setMaintenanceMonthly] = useState(2000);

  // Calculated Values
  const [monthlyPayment, setMonthlyPayment] = useState(0);
  const [monthlyRevenue, setMonthlyRevenue] = useState(0);
  const [monthlyCost, setMonthlyCost] = useState(0);
  const [netCashFlow, setNetCashFlow] = useState(0);
  const [breakEvenMonths, setBreakEvenMonths] = useState(0);

  useEffect(() => {
    // 1. Calculate Monthly Loan Payment
    const loanAmount = carPrice - downPayment;
    const monthlyInterest = (interestRate / 100) / 12;
    const payment = (loanAmount * monthlyInterest) / (1 - Math.pow(1 + monthlyInterest, -loanTerm));
    setMonthlyPayment(payment || 0);

    // 2. Revenue
    const revenue = dailyRate * occupancyDays;
    setMonthlyRevenue(revenue);

    // 3. Costs (Fixed + Variable)
    const fixedMonthly = insuranceYearly / 12;
    const totalCost = fixedMonthly + maintenanceMonthly + payment;
    setMonthlyCost(totalCost);

    // 4. Net Cash Flow
    const cashFlow = revenue - totalCost;
    setNetCashFlow(cashFlow);

    // 5. Break Even (Recover Down Payment)
    if (cashFlow > 0) {
        setBreakEvenMonths(downPayment / cashFlow);
    } else {
        setBreakEvenMonths(-1); // Never
    }

  }, [carPrice, downPayment, interestRate, loanTerm, dailyRate, occupancyDays, insuranceYearly, maintenanceMonthly]);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">Investment ROI Calculator</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* INPUTS */}
        <Card>
           <CardHeader>
             <CardTitle className="flex items-center gap-2">
                <Calculator className="h-5 w-5" /> Calculation Variables
             </CardTitle>
           </CardHeader>
           <CardContent className="space-y-6">
              <div className="space-y-4">
                 <h3 className="font-semibold text-sm text-muted-foreground border-b pb-2">Purchase & Financing</h3>
                 <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                       <Label>Car Price</Label>
                       <Input type="number" value={carPrice} onChange={e => setCarPrice(Number(e.target.value))} />
                    </div>
                    <div className="space-y-2">
                       <Label>Down Payment</Label>
                       <Input type="number" value={downPayment} onChange={e => setDownPayment(Number(e.target.value))} />
                    </div>
                    <div className="space-y-2">
                       <Label>Interest Rate (%)</Label>
                       <Input type="number" value={interestRate} onChange={e => setInterestRate(Number(e.target.value))} />
                    </div>
                    <div className="space-y-2">
                       <Label>Loan Term (Months)</Label>
                       <Input type="number" value={loanTerm} onChange={e => setLoanTerm(Number(e.target.value))} />
                    </div>
                 </div>
              </div>

              <div className="space-y-4">
                 <h3 className="font-semibold text-sm text-muted-foreground border-b pb-2">Operational</h3>
                 <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                       <Label>Avg. Daily Rate</Label>
                       <Input type="number" value={dailyRate} onChange={e => setDailyRate(Number(e.target.value))} />
                    </div>
                    <div className="space-y-2">
                       <Label>Occupancy (Days/Month)</Label>
                       <Input type="number" max={30} value={occupancyDays} onChange={e => setOccupancyDays(Number(e.target.value))} />
                    </div>
                    <div className="space-y-2">
                       <Label>Yearly Insurance</Label>
                       <Input type="number" value={insuranceYearly} onChange={e => setInsuranceYearly(Number(e.target.value))} />
                    </div>
                     <div className="space-y-2">
                       <Label>Monthly Maint.</Label>
                       <Input type="number" value={maintenanceMonthly} onChange={e => setMaintenanceMonthly(Number(e.target.value))} />
                    </div>
                 </div>
              </div>
           </CardContent>
        </Card>

        {/* OUTPUTS */}
        <div className="space-y-6">
            <Card className="bg-primary/5 border-primary/20">
                <CardHeader>
                    <CardTitle>Financial Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex justify-between items-center text-sm">
                        <span>Monthly Installment:</span>
                        <span className="font-mono text-red-500 font-semibold">-฿{monthlyPayment.toFixed(0)}</span>
                    </div>
                     <div className="flex justify-between items-center text-sm">
                        <span>Operating Costs:</span>
                        <span className="font-mono text-red-500 font-semibold">-฿{(monthlyCost - monthlyPayment).toFixed(0)}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm border-b pb-2">
                        <span>Estimated Revenue:</span>
                        <span className="font-mono text-green-600 font-semibold">+฿{monthlyRevenue.toFixed(0)}</span>
                    </div>
                    
                    <div className="flex justify-between items-center text-xl font-bold pt-2">
                        <span>Net Cash Flow:</span>
                        <span className={netCashFlow > 0 ? "text-green-600" : "text-red-600"}>
                            {netCashFlow > 0 ? "+" : ""}฿{netCashFlow.toFixed(0)} / mo
                        </span>
                    </div>
                </CardContent>
            </Card>

            <div className="grid grid-cols-2 gap-4">
                <Card>
                    <CardContent className="pt-6 flex flex-col items-center text-center">
                        <TrendingUp className="h-8 w-8 text-blue-500 mb-2" />
                        <span className="text-muted-foreground text-sm">Break-Even Point</span>
                        <span className="text-2xl font-bold mt-1">
                            {breakEvenMonths > 0 ? `${(breakEvenMonths).toFixed(1)} Mo` : "Never"}
                        </span>
                         <span className="text-xs text-muted-foreground">
                            To recover down payment
                        </span>
                    </CardContent>
                </Card>
                 <Card>
                    <CardContent className="pt-6 flex flex-col items-center text-center">
                        <AlertTriangle className={`h-8 w-8 mb-2 ${occupancyDays < 15 ? "text-red-500" : "text-yellow-500"}`} />
                        <span className="text-muted-foreground text-sm">Risk Assessment</span>
                        <span className="text-xl font-bold mt-1">
                            {occupancyDays < 10 ? "High Risk" : occupancyDays < 20 ? "Moderate" : "Low Risk"}
                        </span>
                         <span className="text-xs text-muted-foreground">
                            Based on occupancy
                        </span>
                    </CardContent>
                </Card>
            </div>
            
             <Card>
                <CardHeader>
                    <CardTitle className="text-base">Worst Case Scenario (10 days occupancy)</CardTitle>
                </CardHeader>
                <CardContent>
                     <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Net Cash Flow:</span>
                        <span className="font-bold text-red-500">
                             ฿{((dailyRate * 10) - monthlyCost).toFixed(0)}
                        </span>
                     </div>
                </CardContent>
             </Card>
        </div>
      </div>
    </div>
  );
}
