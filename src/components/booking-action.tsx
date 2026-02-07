"use client";

import { Link } from "@/i18n/routing";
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
import { useState } from "react";
import { CheckCircle, FileSignature } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreHorizontal } from "lucide-react";

interface BookingActionProps {
  bookingId: number;
}

export function BookingAction({ bookingId }: BookingActionProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [lateFee, setLateFee] = useState(0);
  const [fuelCharge, setFuelCharge] = useState(0);
  const [damageFee, setDamageFee] = useState(0);

  const totalExtra = lateFee + fuelCharge + damageFee;

  const handleComplete = () => {
    alert(`Booking #${bookingId} completed with ฿${totalExtra} extra charges.`);
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="h-8 w-8 p-0">
            <span className="sr-only">Open menu</span>
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuLabel>Actions</DropdownMenuLabel>
          <DropdownMenuItem asChild>
            <Link href={`/admin/contracts/create/${bookingId}`}>
              <FileSignature className="mr-2 h-4 w-4" />
              Create Contract
            </Link>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DialogTrigger asChild>
            <DropdownMenuItem>
              <CheckCircle className="mr-2 h-4 w-4" />
              Complete Booking
            </DropdownMenuItem>
          </DialogTrigger>
        </DropdownMenuContent>
      </DropdownMenu>

      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Manage Booking #{bookingId}</DialogTitle>
          <DialogDescription>
            Calculate final costs and close the booking.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="space-y-2">
            <Label>Late Return Fee</Label>
            <Input type="number" value={lateFee} onChange={(e) => setLateFee(Number(e.target.value))} />
          </div>
          <div className="space-y-2">
            <Label>Fuel Charge (Not full tank)</Label>
            <Input type="number" value={fuelCharge} onChange={(e) => setFuelCharge(Number(e.target.value))} />
          </div>
          <div className="space-y-2">
            <Label>Damage / Cleaning Fee</Label>
            <Input type="number" value={damageFee} onChange={(e) => setDamageFee(Number(e.target.value))} />
          </div>

          <div className="bg-muted p-4 rounded-lg mt-2 flex justify-between items-center font-bold">
            <span>Total Extra:</span>
            <span className="text-red-500">+฿{totalExtra.toLocaleString()}</span>
          </div>
        </div>
        <DialogFooter>
          <Button type="submit" onClick={handleComplete} className="w-full bg-green-600 hover:bg-green-700">
            <CheckCircle className="mr-2 h-4 w-4" />
            Complete Booking
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
