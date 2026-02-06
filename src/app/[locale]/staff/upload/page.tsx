"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Camera, Upload, CheckCircle } from "lucide-react";
import { useState } from "react";

export default function StaffUploadPage() {
  const [step, setStep] = useState(1);
  const [files, setFiles] = useState<FileList | null>(null);

  const handleUpload = () => {
     // Mock upload
     setStep(3);
  };

  if (step === 3) {
      return (
          <div className="flex flex-col items-center justify-center min-h-screen p-6 text-center space-y-6">
              <div className="bg-green-100 p-6 rounded-full">
                  <CheckCircle className="h-16 w-16 text-green-600" />
              </div>
              <h1 className="text-2xl font-bold text-green-800">Upload Successful!</h1>
              <p className="text-muted-foreground">Photos have been attached to the booking.</p>
              <Button size="lg" className="w-full" onClick={() => setStep(1)}>Upload Another</Button>
          </div>
      )
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-md mx-auto space-y-6 bg-white p-6 rounded-xl shadow-sm mt-4">
        <h1 className="text-xl font-bold flex items-center gap-2">
            <Camera className="h-6 w-6 text-primary" />
            Staff Inspection
        </h1>

        <div className="space-y-4">
           <div className="space-y-2">
              <Label>Select Car / Booking</Label>
              <Select>
                 <SelectTrigger>
                    <SelectValue placeholder="Identify Vehicle" />
                 </SelectTrigger>
                 <SelectContent>
                    <SelectItem value="1">Toyota Camry (1AB-1234)</SelectItem>
                    <SelectItem value="2">Honda CR-V (2CD-5678)</SelectItem>
                 </SelectContent>
              </Select>
           </div>

           <div className="space-y-2">
              <Label>Inspection Type</Label>
              <Select defaultValue="pickup">
                 <SelectTrigger>
                    <SelectValue />
                 </SelectTrigger>
                 <SelectContent>
                    <SelectItem value="pickup">Pre-Rental (Pickup)</SelectItem>
                    <SelectItem value="return">Post-Rental (Return)</SelectItem>
                    <SelectItem value="maintenance">Maintenance Log</SelectItem>
                 </SelectContent>
              </Select>
           </div>

           <div className="border-2 border-dashed rounded-xl p-8 flex flex-col items-center justify-center space-y-4 bg-gray-50">
              <Upload className="h-8 w-8 text-gray-400" />
              <div className="text-center">
                  <Label htmlFor="photos" className="cursor-pointer text-primary font-medium">
                      Take Photos
                  </Label>
                  <p className="text-xs text-muted-foreground mt-1">or select from gallery</p>
                  <Input 
                    id="photos" 
                    type="file" 
                    accept="image/*" 
                    multiple 
                    className="hidden" 
                    onChange={(e) => setFiles(e.target.files)}
                  />
              </div>
              {files && (
                  <div className="text-sm font-medium text-green-600">
                      {files.length} photo(s) selected
                  </div>
              )}
           </div>

           <Button size="lg" className="w-full" onClick={handleUpload} disabled={!files}>
               Submit Inspection
           </Button>
        </div>
      </div>
    </div>
  );
}
