"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

interface SearchFiltersProps {
  initialType?: string;
}

export function SearchFilters({ initialType }: SearchFiltersProps) {
  const router = useRouter();
  const [type, setType] = useState(initialType || "all");

  const handleFilter = () => {
    const params = new URLSearchParams();
    if (type && type !== "all") params.append("type", type);
    router.push(`/cars?${params.toString()}`);
  };

  return (
    <div className="bg-card border rounded-lg p-4 mb-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="relative">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search by make or model..."
            className="pl-8"
          />
        </div>

        <Select value={type} onValueChange={setType}>
          <SelectTrigger>
            <SelectValue placeholder="Vehicle Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="Sedan">Sedan</SelectItem>
            <SelectItem value="SUV">SUV</SelectItem>
            <SelectItem value="Truck">Truck</SelectItem>
          </SelectContent>
        </Select>

        <Select>
          <SelectTrigger>
            <SelectValue placeholder="Price Range" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Any Price</SelectItem>
            <SelectItem value="low">Under ฿2,000</SelectItem>
            <SelectItem value="mid">฿2,000 - ฿5,000</SelectItem>
            <SelectItem value="high">Above ฿5,000</SelectItem>
          </SelectContent>
        </Select>

        <Button onClick={handleFilter}>Apply Filters</Button>
      </div>
    </div>
  );
}
