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

interface CustomerActionProps {
    customer: {
        id: number;
        blacklistStatus: boolean | null;
    }
}

export function CustomerAction({ customer }: CustomerActionProps) {
  const router = useRouter();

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
  );
}
