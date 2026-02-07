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
import { Loader2, X, Trash2 } from "lucide-react";

interface CarFormProps {
  initialData?: any;
}

import { uploadCarImage } from "@/actions/upload-car-image";

export function CarForm({ initialData }: CarFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [files, setFiles] = useState<FileList | null>(null);
  const [currentImages, setCurrentImages] = useState<string[]>(initialData?.images || (initialData?.imageUrl ? [initialData.imageUrl] : []));

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = e.target.files;
    if (selectedFiles && selectedFiles.length > 0) {
      setFiles(selectedFiles);
    }
  };

  const removeImage = (indexToRemove: number) => {
    setCurrentImages((prev) => prev.filter((_, index) => index !== indexToRemove));
  };

  const removeAllImages = () => {
    setCurrentImages([]);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    // Start with current images (which might have been edited/deleted)
    let imageUrls: string[] = [...currentImages];

    try {
      // Upload new images
      if (files && files.length > 0) {
        for (let i = 0; i < files.length; i++) {
          const uploadFormData = new FormData();
          uploadFormData.append("file", files[i]);

          const uploadRes = await uploadCarImage(uploadFormData);
          if (uploadRes.success && uploadRes.url) {
            imageUrls.push(uploadRes.url);
          }
        }
      }

      const data = Object.fromEntries(formData.entries());
      delete data.file;

      // Ensure numbers
      data.seats = parseInt(data.seats as string) as any;
      data.pricePerDay = parseInt(data.pricePerDay as string) as any;
      data.displayOrder = parseInt(data.displayOrder as string || "0") as any;

      // Add images array
      (data as any).images = imageUrls;
      // Keep primary imageUrl as the first image for backward compatibility
      (data as any).imageUrl = imageUrls.length > 0 ? imageUrls[0] : null;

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
        console.error(await res.text());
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
        <Label htmlFor="displayOrder">Display Order (Higher Number = Shows First)</Label>
        <Input id="displayOrder" name="displayOrder" type="number" defaultValue={initialData?.displayOrder || 0} />
      </div>

      <div className="space-y-4">
        <Label htmlFor="file">Car Images (Unlimited)</Label>

        {/* Existing Images Preview */}
        {currentImages.length > 0 && (
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <p className="text-xs text-muted-foreground">Current Images:</p>
              <Button
                type="button"
                variant="destructive"
                size="sm"
                onClick={removeAllImages}
                className="h-6 text-xs"
              >
                <Trash2 className="w-3 h-3 mr-1" /> Remove All
              </Button>
            </div>
            <div className="flex gap-4 overflow-x-auto pb-2">
              {currentImages.map((img: string, idx: number) => (
                <div key={idx} className="relative shrink-0 group">
                  <img src={img} alt={`Car ${idx}`} className="w-32 h-20 object-cover rounded-md border" />
                  <button
                    type="button"
                    onClick={() => removeImage(idx)}
                    className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity shadow-sm"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* New Upload Preview */}
        {files && files.length > 0 && (
          <div className="space-y-2">
            <p className="text-xs text-muted-foreground">New Uploads:</p>
            <div className="flex gap-4 overflow-x-auto pb-2">
              {Array.from(files).map((file, idx) => (
                <img key={idx} src={URL.createObjectURL(file)} alt={`New Preview ${idx}`} className="w-32 h-20 object-cover rounded-md border shrink-0" />
              ))}
            </div>
          </div>
        )}

        <Input
          id="file"
          name="file"
          type="file"
          accept="image/*"
          multiple
          onChange={handleFileChange}
        />
        <p className="text-sm text-muted-foreground">Select multiple files to upload.</p>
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
