"use client";

import { createAccidentRecord } from "@/actions/accidents"; // You'll need to create this action similar to maintenance
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";

interface AccidentFormProps {
  carId: number;
}

export function AccidentForm({ carId }: AccidentFormProps) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  async function onSubmit(formData: FormData) {
    setLoading(true);
    formData.append("carId", carId.toString());
    const res = await createAccidentRecord(formData);
    setLoading(false);

    if (res?.success) {
      setOpen(false);
    } else {
      // Handle error
      console.error(res?.error);
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm" variant="destructive">Log Accident</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Log Accident</DialogTitle>
          <DialogDescription>
            Report a new accident or damage incident.
          </DialogDescription>
        </DialogHeader>
        <form action={onSubmit} className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="date" className="text-right">Date</Label>
            <Input id="date" name="date" type="date" className="col-span-3" required defaultValue={new Date().toISOString().split('T')[0]} />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="description" className="text-right">Description</Label>
            <Textarea id="description" name="description" className="col-span-3" required placeholder="Describe the accident and damage..." />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="benefit" className="text-right">Estimated Cost (฿)</Label>
            <Input id="cost" name="cost" type="number" min="0" className="col-span-3" placeholder="Optional" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="status" className="text-right">Status</Label>
            <Select name="status" defaultValue="pending">
              <SelectTrigger className="col-span-3">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="resolved">Resolved</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="bookingId" className="text-right">Booking ID</Label>
            <Input id="bookingId" name="bookingId" type="number" className="col-span-3" placeholder="Optional: Associated Booking" />
          </div>

          <DialogFooter>
            <Button type="submit" variant="destructive" disabled={loading}>{loading ? "Saving..." : "Save Record"}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
