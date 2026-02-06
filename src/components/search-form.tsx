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
import { CalendarIcon, Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

export function SearchForm() {
  const router = useRouter();
  const [type, setType] = useState<string>("");
  const [date, setDate] = useState<Date>();
  const [location, setLocation] = useState("");

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (type && type !== "all") params.append("type", type);
    if (location) params.append("location", location);
    // Date would need better handling in real app (start/end)
    
    router.push(`/cars?${params.toString()}`);
  };

  return (
    <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl shadow-lg mt-8 max-w-4xl mx-auto border border-white/20">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="space-y-2 text-left">
          <label className="text-sm font-medium ml-1">Car Type</label>
          <Select onValueChange={setType}>
            <SelectTrigger className="bg-white/10 border-white/20 text-white placeholder:text-gray-400">
              <SelectValue placeholder="Select Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="Sedan">Sedan</SelectItem>
              <SelectItem value="SUV">SUV</SelectItem>
              <SelectItem value="Truck">Truck</SelectItem>
              <SelectItem value="Luxury">Luxury</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2 text-left">
          <label className="text-sm font-medium ml-1">Pick-up Date</label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant={"outline"}
                className={cn(
                  "w-full justify-start text-left font-normal bg-white/10 border-white/20 text-white hover:bg-white/20 hover:text-white",
                  !date && "text-muted-foreground"
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {date ? format(date, "PPP") : <span>Pick a date</span>}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0">
              <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                initialFocus
              />
            </PopoverContent>
          </Popover>
        </div>

        <div className="space-y-2 text-left">
          <label className="text-sm font-medium ml-1">Location</label>
          <Select onValueChange={setLocation} value={location}>
            <SelectTrigger className="bg-white/10 border-white/20 text-white placeholder:text-gray-400">
              <SelectValue placeholder="Select Location" />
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

        <div className="flex items-end">
          <Button
            size="lg"
            className="w-full text-lg font-semibold bg-primary hover:bg-primary/90 text-primary-foreground"
            onClick={handleSearch}
          >
            <Search className="mr-2 h-5 w-5" />
            Search Cars
          </Button>
        </div>
      </div>
    </div>
  );
}
