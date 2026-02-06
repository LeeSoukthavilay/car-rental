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
import { Upload, Loader2, Check, ChevronsUpDown } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { uploadDocument } from "@/actions/upload-document";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";

interface DocumentUploadProps {
  customers: { id: number; name: string; email: string }[];
}

export function DocumentUpload({ customers }: DocumentUploadProps) {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [openCombobox, setOpenCombobox] = useState(false);
  const [selectedCustomerId, setSelectedCustomerId] = useState<string>("");
  const [file, setFile] = useState<File | null>(null);

  const handleUpload = async () => {
    if (!selectedCustomerId || !file) {
        alert("Please select a customer and a file");
        return;
    }

    setLoading(true);
    try {
        const formData = new FormData();
        formData.append("customerId", selectedCustomerId);
        formData.append("file", file);

        const result = await uploadDocument(formData);

        if (result.success) {
            setIsOpen(false);
            setFile(null);
            setSelectedCustomerId("");
            // router.refresh() is called in the server action, but we might need it client side to update the list immediately if the server action doesn't trigger a full page reload visible here.
            // But revalidatePath should handle it.
        } else {
            alert(result.error || "Upload failed");
        }
    } catch (e) {
        console.error(e);
        alert("Error uploading");
    } finally {
        setLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button>
            <Upload className="mr-2 h-4 w-4" /> Upload Document
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Upload Document</DialogTitle>
          <DialogDescription>
             Upload a document (PNG, JPG) for a customer.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="space-y-2 flex flex-col">
            <Label>Customer</Label>
            <Popover open={openCombobox} onOpenChange={setOpenCombobox}>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  role="combobox"
                  aria-expanded={openCombobox}
                  className="w-full justify-between"
                >
                  {selectedCustomerId
                    ? customers.find((customer) => customer.id.toString() === selectedCustomerId)?.name
                    : "Select customer..."}
                  <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-[--radix-popover-trigger-width] p-0">
                <Command>
                  <CommandInput placeholder="Search customer..." />
                  <CommandList>
                    <CommandEmpty>No customer found.</CommandEmpty>
                    <CommandGroup>
                        {customers.map((customer) => (
                        <CommandItem
                            key={customer.id}
                            value={customer.name}
                            onSelect={() => {
                                setSelectedCustomerId(customer.id.toString());
                                setOpenCombobox(false);
                            }}
                        >
                            <Check
                            className={cn(
                                "mr-2 h-4 w-4",
                                selectedCustomerId === customer.id.toString() ? "opacity-100" : "opacity-0"
                            )}
                            />
                            {customer.name} ({customer.email})
                        </CommandItem>
                        ))}
                    </CommandGroup>
                  </CommandList>
                </Command>
              </PopoverContent>
            </Popover>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="file">Document File</Label>
            <Input 
                id="file" 
                type="file" 
                accept="image/png, image/jpeg, image/jpg"
                onChange={(e) => setFile(e.target.files?.[0] || null)} 
            />
          </div>
        </div>
        <DialogFooter>
          <Button type="submit" onClick={handleUpload} disabled={loading || !selectedCustomerId || !file}>
            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Upload
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
