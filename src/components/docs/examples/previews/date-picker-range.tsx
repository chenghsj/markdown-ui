import { useId, useState } from "react";
import type { DateRange } from "react-day-picker";
import { CalendarIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";

export default function DatePickerRangePreview() {
  const id = useId();
  const [range, setRange] = useState<DateRange | undefined>();
  const [open, setOpen] = useState(false);
  const format = (date: Date) =>
    date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  const label = range?.from
    ? `${format(range.from)}${range.to ? ` – ${format(range.to)}` : " – …"}`
    : "Pick a date range";
  return (
    <div className="grid gap-3">
      <Label htmlFor={id}>Reading retreat</Label>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button id={id} variant="outline">
            <CalendarIcon aria-hidden="true" />
            {label}
          </Button>
        </PopoverTrigger>
        <PopoverContent
          align="start"
          className="w-auto max-w-[calc(100vw-2rem)] p-0"
        >
          <Calendar
            mode="range"
            selected={range}
            onSelect={setRange}
            defaultMonth={new Date(2026, 9, 1)}
            aria-label="Choose retreat dates"
            autoFocus
          />
          <div className="flex justify-between gap-3 px-3 pb-3">
            <Button variant="ghost" onClick={() => setRange(undefined)}>
              Clear
            </Button>
            <Button onClick={() => setOpen(false)}>Done</Button>
          </div>
        </PopoverContent>
      </Popover>
      <p role="status">
        {range?.from && range.to
          ? `Selected: ${label}.`
          : "Choose both dates, then press Done."}
      </p>
    </div>
  );
}
