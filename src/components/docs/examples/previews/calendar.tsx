import { useState } from "react";
import { Calendar } from "@/components/ui/calendar";

export default function CalendarPreview() {
  const [date, setDate] = useState<Date | undefined>(new Date(2026, 9, 26));
  return (
    <div className="grid justify-items-start gap-3">
      <Calendar
        mode="single"
        selected={date}
        onSelect={setDate}
        defaultMonth={new Date(2026, 9, 1)}
        disabled={{ dayOfWeek: [0, 6] }}
        aria-label="Choose a weekday"
      />
      <p role="status">
        {date
          ? new Intl.DateTimeFormat("en-US", { dateStyle: "long" }).format(date)
          : "Choose a weekday."}
      </p>
    </div>
  );
}
