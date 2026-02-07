"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { createContract } from "@/actions/contracts";
import { Check, Upload, ChevronRight, ChevronLeft } from "lucide-react";

interface Booking {
  id: number;
  customerName: string;
  customerPhone: string;
  carModel: string;
  carPlate: string;
}

export default function ContractForm({ booking }: { booking: Booking }) {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const totalSteps = 4;

  const validateCurrentStep = () => {
    const currentStepContainer = document.getElementById(`step-${step}`);
    if (!currentStepContainer) return true;

    const inputs = currentStepContainer.querySelectorAll("input, select, textarea");
    let isValid = true;

    for (const input of inputs) {
      if (!(input as HTMLInputElement).checkValidity()) {
        (input as HTMLInputElement).reportValidity();
        isValid = false;
        break; // Report first error
      }
    }
    return isValid;
  };

  const nextStep = () => {
    if (validateCurrentStep()) {
      setStep((prev) => Math.min(prev + 1, totalSteps));
    }
  };

  const prevStep = () => setStep((prev) => Math.max(prev - 1, 1));

  const clientAction = async (formData: FormData) => {
    setLoading(true);
    const result = await createContract(formData);
    setLoading(false);

    if (result?.error) {
      alert(result.error);
    }
  };

  return (
    <form action={clientAction} className="space-y-6 max-w-3xl mx-auto">
      <input type="hidden" name="bookingId" value={booking.id} />

      {/* Progress Indicator */}
      <div className="flex justify-between items-center mb-6">
        {[1, 2, 3, 4].map((s) => (
          <div key={s} className="flex items-center">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${step >= s ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                }`}
            >
              {step > s ? <Check className="w-4 h-4" /> : s}
            </div>
            {s < 4 && <div className={`h-1 w-12 mx-2 ${step > s ? "bg-primary" : "bg-muted"}`} />}
          </div>
        ))}
      </div>

      {/* Step 1: Contracting Parties */}
      <div id="step-1" className={step === 1 ? "block" : "hidden"}>
        <Card>
          <CardHeader>
            <CardTitle>Step 1: Contracting Parties</CardTitle>
            <CardDescription>Verify customer info and add witness.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Tenant Name (Customer)</Label>
                <Input value={booking.customerName} disabled />
              </div>
              <div className="space-y-2">
                <Label>Phone Number</Label>
                <Input value={booking.customerPhone} disabled />
              </div>
            </div>

            <Separator className="my-4" />

            <h3 className="font-semibold mb-2">Witness (Optional)</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Witness Name</Label>
                <Input name="witnessName" placeholder="Enter witness name" />
              </div>
              <div className="space-y-2">
                <Label>Witness Contact</Label>
                <Input name="witnessContact" placeholder="Phone or ID" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Step 2: Vehicle Condition */}
      <div id="step-2" className={step === 2 ? "block" : "hidden"}>
        <Card>
          <CardHeader>
            <CardTitle>Step 2: Vehicle Condition</CardTitle>
            <CardDescription>Record the current state of the vehicle.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Vehicle Model</Label>
                <Input value={booking.carModel} disabled />
              </div>
              <div className="space-y-2">
                <Label>Plate Number</Label>
                <Input value={booking.carPlate} disabled />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Current Odometer (km)</Label>
                <Input type="number" name="startOdometer" placeholder="e.g. 50000" required />
              </div>
              <div className="space-y-2">
                <Label>Fuel Level</Label>
                <select name="startFuelLevel" className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50">
                  <option value="100%">Full (100%)</option>
                  <option value="75%">3/4 (75%)</option>
                  <option value="50%">Half (50%)</option>
                  <option value="25%">1/4 (25%)</option>
                  <option value="10%">Empty (Warning)</option>
                </select>
              </div>
            </div>

            <Separator className="my-4" />

            <div className="space-y-2">
              <Label>Vehicle Photos (4-8 Angles)</Label>
              <div className="border-2 border-dashed rounded-lg p-6 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-muted/50 transition-colors">
                <Upload className="h-8 w-8 text-muted-foreground mb-2" />
                <p className="text-sm font-medium">Click to upload or drag photos here</p>
                <p className="text-xs text-muted-foreground">Supports JPG, PNG (Max 5MB each)</p>
                <Input type="file" name="images" multiple accept="image/*" className="mt-4" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Step 3: Terms & Payment */}
      <div id="step-3" className={step === 3 ? "block" : "hidden"}>
        <Card>
          <CardHeader>
            <CardTitle>Step 3: Terms & Fees</CardTitle>
            <CardDescription>Define financial responsibilities.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Security Deposit (฿)</Label>
                <Input type="number" name="depositAmount" placeholder="e.g. 5000" required defaultValue={5000} />
                <p className="text-xs text-muted-foreground">Refunadable within 24 hours after return.</p>
              </div>
              <div className="space-y-2">
                <Label>Deductible (Excess) (฿)</Label>
                <Input type="number" name="deductibleAmount" placeholder="e.g. 3000" required defaultValue={3000} />
                <p className="text-xs text-muted-foreground">Amount tenant pays in case of accident/damage.</p>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Usage Restrictions</Label>
              <ul className="text-sm text-muted-foreground list-disc pl-5 space-y-1">
                <li>No smoking inside the vehicle.</li>
                <li>No sub-leasing or renting to others.</li>
                <li>Not valid for illegal transportation.</li>
                <li>GPS tracking is enabled for security.</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Step 4: Confirmation */}
      <div id="step-4" className={step === 4 ? "block" : "hidden"}>
        <Card>
          <CardHeader>
            <CardTitle>Step 4: Confirm & Generate</CardTitle>
            <CardDescription>Review all details before generating the contract.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-yellow-50 p-4 rounded-md border border-yellow-200">
              <h4 className="font-semibold text-yellow-800 mb-2">Final Review</h4>
              <p className="text-sm text-yellow-700">
                By clicking "Generate Contract", you confirm that the tenant has reviewed the vehicle condition and agreed to all terms. This will activate the booking.
              </p>
            </div>

            <div className="flex items-center space-x-2">
              <input type="checkbox" id="confirm" name="confirm" required className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary" />
              <label htmlFor="confirm" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                I confirm that all information is correct and verified.
              </label>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Navigation Buttons */}
      <div className="flex justify-between pt-4">
        <Button type="button" variant="outline" onClick={prevStep} disabled={step === 1}>
          <ChevronLeft className="w-4 h-4 mr-2" /> Back
        </Button>

        {step < 4 ? (
          <Button type="button" onClick={nextStep}>
            Next <ChevronRight className="w-4 h-4 ml-2" />
          </Button>
        ) : (
          <Button type="submit" disabled={loading}>
            {loading ? "Creating..." : "Generate Contract"}
          </Button>
        )}
      </div>
    </form>
  );
}
