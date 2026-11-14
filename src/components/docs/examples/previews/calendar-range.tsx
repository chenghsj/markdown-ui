import { useState } from "react";
import type { DateRange } from "react-day-picker";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";

export default function CalendarRangePreview() {
  const [range, setRange] = useState<DateRange | undefined>();
  const format = (date: Date) =>
    date.toLocaleDateString("en-US", { dateStyle: "medium" });
  return (
    <div className="grid justify-items-start gap-3">
      <Calendar
        mode="range"
        selected={range}
        onSelect={setRange}
        defaultMonth={new Date(2026, 9, 1)}
        captionLayout="dropdown"
        startMonth={new Date(2020, 0, 1)}
        endMonth={new Date(2030, 11, 31)}
        numberOfMonths={2}
        aria-label="Choose a reading retreat range"
      />
      <p role="status">
        {range?.from
          ? `${format(range.from)}${range.to ? ` to ${format(range.to)}` : ": choose an end date."}`
          : "Choose a start and end date."}
      </p>
      <Button
        variant="outline"
        disabled={!range}
        onClick={() => setRange(undefined)}
      >
        Clear range
      </Button>
    </div>
  );
}
