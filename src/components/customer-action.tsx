"use client";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreHorizontal, Ban, CheckCircle } from "lucide-react";
import { useRouter } from "next/navigation";

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { updateCustomer } from "@/actions/customers";
import { Pencil } from "lucide-react";

interface CustomerActionProps {
  customer: {
    id: number;
    name: string;
    email: string;
    phone: string;
    blacklistStatus: boolean | null;
    address: string | null;
    idCardNumber: string | null;
    driverLicense: string | null;
    nationality: string | null;
  }
}

export function CustomerAction({ customer }: CustomerActionProps) {
  const router = useRouter();
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: customer.name,
    email: customer.email,
    phone: customer.phone,
    address: customer.address || "",
    idCardNumber: customer.idCardNumber || "",
    driverLicense: customer.driverLicense || "",
    nationality: customer.nationality || "",
  });

  const handleEditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await updateCustomer({ id: customer.id, ...formData });
    if (res.success) {
      setIsEditOpen(false);
      router.refresh(); // Server action revalidates, but client router refresh ensures UI updates
    } else {
      alert(res.error || "Failed to update");
    }
  };

  const toggleBlacklist = async () => {
    try {
      const res = await fetch(`/api/customers/${customer.id}/blacklist`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: !customer.blacklistStatus })
      });

      if (res.ok) {
        router.refresh();
      } else {
        alert("Failed to update status");
      }
    } catch (e) {
      console.error(e);
      alert("Error updating status");
    }
  };

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon">
            <MoreHorizontal className="h-4 w-4" />
            <span className="sr-only">Open menu</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuLabel>Actions</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={() => setIsEditOpen(true)}>
            <Pencil className="mr-2 h-4 w-4" /> Edit Details
          </DropdownMenuItem>
          <DropdownMenuItem onClick={toggleBlacklist} className={customer.blacklistStatus ? "text-green-600" : "text-red-600"}>
            {customer.blacklistStatus ? (
              <>
                <CheckCircle className="mr-2 h-4 w-4" /> Activate
              </>
            ) : (
              <>
                <Ban className="mr-2 h-4 w-4" /> Blacklist
              </>
            )}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Edit Customer</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleEditSubmit} className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="name" className="text-right">Name</Label>
              <Input id="name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="col-span-3" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="email" className="text-right">Email</Label>
              <Input id="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="col-span-3" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="phone" className="text-right">Phone</Label>
              <Input id="phone" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} className="col-span-3" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="nationality" className="text-right">Nationality</Label>
              <Input id="nationality" value={formData.nationality} onChange={(e) => setFormData({ ...formData, nationality: e.target.value })} className="col-span-3" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="idCard" className="text-right">ID Card</Label>
              <Input id="idCard" value={formData.idCardNumber} onChange={(e) => setFormData({ ...formData, idCardNumber: e.target.value })} className="col-span-3" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="driverLicense" className="text-right">License</Label>
              <Input id="driverLicense" value={formData.driverLicense} onChange={(e) => setFormData({ ...formData, driverLicense: e.target.value })} className="col-span-3" />
            </div>
            <DialogFooter>
              <Button type="submit">Save changes</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
