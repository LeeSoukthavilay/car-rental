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
import { MoreHorizontal, Trash2, Edit } from "lucide-react";
import { useRouter } from "next/navigation";
import Link from "next/link";

interface CarActionProps {
    carId: number;
}

export function CarAction({ carId }: CarActionProps) {
  const router = useRouter();

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this car?")) return;

    try {
        const res = await fetch(`/api/cars/${carId}`, {
            method: 'DELETE',
        });
        
        if (res.ok) {
            router.refresh();
        } else {
            alert("Failed to delete car");
        }
    } catch (e) {
        console.error(e);
        alert("Error deleting car");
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
        <DropdownMenuItem asChild>
            <Link href={`/admin/cars/${carId}`} className="flex items-center cursor-pointer">
                <Edit className="mr-2 h-4 w-4" /> Edit
            </Link>
        </DropdownMenuItem>
        <DropdownMenuItem onClick={handleDelete} className="text-red-600 cursor-pointer">
            <Trash2 className="mr-2 h-4 w-4" /> Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
