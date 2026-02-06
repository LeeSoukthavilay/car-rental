"use client";

import { Button } from "@/components/ui/button";
import { CheckCircle, XCircle, Eye } from "lucide-react";
import { useRouter } from "next/navigation";
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
  } from "@/components/ui/tooltip"

interface DocumentActionProps {
    customerId: number;
    currentStatus: string | null;
    idCardUrl: string | null;
}

export function DocumentAction({ customerId, currentStatus, idCardUrl }: DocumentActionProps) {
  const router = useRouter();

  const updateStatus = async (status: 'verified' | 'rejected') => {
    try {
        const res = await fetch(`/api/customers/${customerId}/verify`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ status })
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

  const handleView = () => {
      if (idCardUrl) {
          window.open(idCardUrl, '_blank');
      } else {
          alert('No document uploaded');
      }
  }

  return (
    <div className="flex justify-end gap-2">
      <TooltipProvider>
        <Tooltip>
            <TooltipTrigger asChild>
                <Button variant="ghost" size="sm" onClick={handleView}>
                    <Eye className="h-4 w-4" />
                </Button>
            </TooltipTrigger>
            <TooltipContent>View Document</TooltipContent>
        </Tooltip>
      </TooltipProvider>
      
      {currentStatus !== 'verified' && (
          <TooltipProvider>
            <Tooltip>
                <TooltipTrigger asChild>
                    <Button variant="ghost" size="sm" className="text-green-600" onClick={() => updateStatus('verified')}>
                        <CheckCircle className="h-4 w-4" />
                    </Button>
                </TooltipTrigger>
                <TooltipContent>Approve</TooltipContent>
            </Tooltip>
          </TooltipProvider>
      )}

      {currentStatus !== 'rejected' && (
           <TooltipProvider>
            <Tooltip>
                <TooltipTrigger asChild>
                    <Button variant="ghost" size="sm" className="text-red-500" onClick={() => updateStatus('rejected')}>
                        <XCircle className="h-4 w-4" />
                    </Button>
                </TooltipTrigger>
                <TooltipContent>Reject</TooltipContent>
            </Tooltip>
          </TooltipProvider>
      )}
    </div>
  );
}
