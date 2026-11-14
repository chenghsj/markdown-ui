import { useId, useState } from "react";
import { CalendarIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

export default function DatePickerPreview() {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [date, setDate] = useState<Date | undefined>();
  return (
    <div className="grid justify-items-start gap-3">
      <Label htmlFor={id}>Schedule date</Label>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button id={id} variant="outline">
            <CalendarIcon aria-hidden="true" />
            {date
              ? new Intl.DateTimeFormat("en-US", { dateStyle: "long" }).format(
                  date,
                )
              : "Pick a date"}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <Calendar
            mode="single"
            selected={date}
            defaultMonth={date ?? new Date(2026, 9, 1)}
            onSelect={(value) => {
              setDate(value);
              setOpen(false);
            }}
            autoFocus
            aria-label="Schedule date"
          />
        </PopoverContent>
      </Popover>
      <p role="status">{date ? "Date selected." : "No date selected."}</p>
    </div>
  );
}
