"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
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
import { addDays, differenceInDays, format } from "date-fns";
import { Loader2 } from "lucide-react";

interface BookingModalProps {
  carId: number;
  pricePerDay: number;
  make: string;
  model: string;
}

export function BookingModal({ carId, pricePerDay, make, model }: BookingModalProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [startDate, setStartDate] = useState(format(new Date(), "yyyy-MM-dd"));
  const [endDate, setEndDate] = useState(format(addDays(new Date(), 3), "yyyy-MM-dd"));
  const [pickup, setPickup] = useState("BKK Airport");
  const [dropoff, setDropoff] = useState("BKK Airport");

  const days = differenceInDays(new Date(endDate), new Date(startDate)) || 1;
  const total = days * pricePerDay;

  const handleBooking = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          carId,
          customerId: 1, // Mocked customer
          startDate,
          endDate,
          totalPrice: total,
          pickupLocation: pickup,
          dropoffLocation: dropoff
        }),
      });
      
      if (res.ok) {
        alert("Booking Successful!");
        setIsOpen(false);
      } else {
        alert("Booking failed");
      }
    } catch (e) {
      console.error(e);
      alert("Error booking car");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button size="lg" className="w-full text-lg">Book Now</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Book {make} {model}</DialogTitle>
          <DialogDescription>
            Confirm your rental details below.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-2 gap-4">
             <div className="space-y-2">
                <Label>Pick-up Date</Label>
                <Input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
             </div>
             <div className="space-y-2">
                <Label>Return Date</Label>
                <Input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
             </div>
          </div>
          <div className="space-y-2">
            <Label>Pick-up Location</Label>
            <Select onValueChange={setPickup} value={pickup}>
               <SelectTrigger>
                  <SelectValue placeholder="Select pickup location" />
               </SelectTrigger>
               <SelectContent>
                  <SelectItem value="BKK Airport">BKK Airport (Suvarnabhumi)</SelectItem>
                  <SelectItem value="DMK Airport">DMK Airport (Don Mueang)</SelectItem>
                  <SelectItem value="Bangkok City Center">Bangkok City Center</SelectItem>
                  <SelectItem value="Pattaya City">Pattaya City</SelectItem>
                  <SelectItem value="Chiang Mai Airport">Chiang Mai Airport</SelectItem>
                  <SelectItem value="Phuket Airport">Phuket Airport</SelectItem>
               </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Return Location</Label>
             <Select onValueChange={setDropoff} value={dropoff}>
               <SelectTrigger>
                  <SelectValue placeholder="Select return location" />
               </SelectTrigger>
               <SelectContent>
                  <SelectItem value="BKK Airport">BKK Airport (Suvarnabhumi)</SelectItem>
                  <SelectItem value="DMK Airport">DMK Airport (Don Mueang)</SelectItem>
                  <SelectItem value="Bangkok City Center">Bangkok City Center</SelectItem>
                  <SelectItem value="Pattaya City">Pattaya City</SelectItem>
                  <SelectItem value="Chiang Mai Airport">Chiang Mai Airport</SelectItem>
                  <SelectItem value="Phuket Airport">Phuket Airport</SelectItem>
               </SelectContent>
            </Select>
          </div>
          
          <div className="bg-muted p-4 rounded-lg mt-2">
             <div className="flex justify-between text-sm mb-2">
                <span>Rate per day</span>
                <span>฿{pricePerDay.toLocaleString()}</span>
             </div>
             <div className="flex justify-between text-sm mb-2">
                <span>Duration</span>
                <span>{days} Days</span>
             </div>
             <div className="border-t pt-2 flex justify-between font-bold text-lg">
                <span>Total</span>
                <span>฿{total.toLocaleString()}</span>
             </div>
          </div>
        </div>
        <DialogFooter>
          <Button type="submit" onClick={handleBooking} disabled={loading}>
            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Confirm Booking
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
