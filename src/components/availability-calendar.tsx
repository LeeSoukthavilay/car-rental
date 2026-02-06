"use client";

import { Calendar } from "@/components/ui/calendar";
import { useState } from "react";
import { DateRange } from "react-day-picker";
import { addDays, isWithinInterval } from "date-fns";

interface AvailabilityCalendarProps {
  bookedDates: { start: Date; end: Date }[];
}

export function AvailabilityCalendar({ bookedDates }: AvailabilityCalendarProps) {
  const [range, setRange] = useState<DateRange | undefined>();

  // Function to disable booked dates
  const isDateDisabled = (date: Date) => {
    return bookedDates.some((booking) =>
      isWithinInterval(date, { start: booking.start, end: booking.end })
    );
  };

  return (
    <div className="flex flex-col items-center">
      <Calendar
        mode="range"
        selected={range}
        onSelect={setRange}
        disabled={isDateDisabled}
        numberOfMonths={1}
        className="rounded-md border shadow"
      />
    </div>
  );
}
