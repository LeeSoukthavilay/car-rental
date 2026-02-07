"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";

interface CarFormProps {
  initialData?: any;
}

import { uploadCarImage } from "@/actions/upload-car-image";

export function CarForm({ initialData }: CarFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState<string | null>(initialData?.imageUrl || null);
  const [file, setFile] = useState<File | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    let imageUrl = initialData?.imageUrl;

    try {
      // Upload image if a new file is selected
      if (file) {
        const uploadFormData = new FormData();
        uploadFormData.append("file", file);

        const uploadRes = await uploadCarImage(uploadFormData);
        if (uploadRes.error || !uploadRes.url) {
          throw new Error(uploadRes.error || "Upload failed");
        }
        imageUrl = uploadRes.url;
      }

      const data = Object.fromEntries(formData.entries());
      // Remove file from data to be sent to API and ensure imageUrl is set
      delete data.file;
      data.imageUrl = imageUrl;

      const url = initialData ? `/api/cars/${initialData.id}` : '/api/cars';
      const method = initialData ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });

      if (res.ok) {
        router.push('/admin/cars');
        router.refresh();
      } else {
        alert(initialData ? 'Failed to update car' : 'Failed to create car');
      }
    } catch (error) {
      console.error(error);
      alert('Error saving car');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl bg-white p-6 rounded-lg border">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="make">Make</Label>
          <Input id="make" name="make" placeholder="Toyota" defaultValue={initialData?.make} required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="model">Model</Label>
          <Input id="model" name="model" placeholder="Camry" defaultValue={initialData?.model} required />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="type">Type</Label>
          <Select name="type" defaultValue={initialData?.type} required>
            <SelectTrigger>
              <SelectValue placeholder="Select type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Sedan">Sedan</SelectItem>
              <SelectItem value="SUV">SUV</SelectItem>
              <SelectItem value="Truck">Truck</SelectItem>
              <SelectItem value="Luxury">Luxury</SelectItem>
              <SelectItem value="Eco">Eco</SelectItem>
              <SelectItem value="EV">EV</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="transmission">Transmission</Label>
          <Select name="transmission" defaultValue={initialData?.transmission} required>
            <SelectTrigger>
              <SelectValue placeholder="Select transmission" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Automatic">Automatic</SelectItem>
              <SelectItem value="Manual">Manual</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="space-y-2">
          <Label htmlFor="seats">Seats</Label>
          <Input id="seats" name="seats" type="number" defaultValue={initialData?.seats || 5} required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="pricePerDay">Price / Day (฿)</Label>
          <Input id="pricePerDay" name="pricePerDay" type="number" placeholder="1500" defaultValue={initialData?.pricePerDay} required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="plateNumber">Plate Number</Label>
          <Input id="plateNumber" name="plateNumber" placeholder="1AB-1234" defaultValue={initialData?.plateNumber} required />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="file">Car Image</Label>
        <div className="flex items-center gap-4">
          {preview && (
            <img src={preview} alt="Car preview" className="w-32 h-20 object-cover rounded-md border" />
          )}
          <Input
            id="file"
            name="file"
            type="file"
            accept="image/*"
            onChange={handleFileChange}
          />
        </div>
      </div>

      <div className="flex justify-end gap-4">
        <Button variant="outline" type="button" onClick={() => router.back()}>Cancel</Button>
        <Button type="submit" disabled={loading}>
          {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          {initialData ? 'Update Car' : 'Create Car'}
        </Button>
      </div>
    </form>
  );
}
