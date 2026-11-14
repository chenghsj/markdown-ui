import { useId, useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export default function DatePickerInputPreview() {
  const id = useId();
  const [date, setDate] = useState("");
  const [time, setTime] = useState("09:00");
  const [schedule, setSchedule] = useState("");
  return (
    <form
      className="grid w-full max-w-sm gap-3"
      onSubmit={(event) => {
        event.preventDefault();
        setSchedule(`${date} at ${time}`);
      }}
      onReset={() => {
        setDate("");
        setTime("09:00");
        setSchedule("");
      }}
    >
      <Label htmlFor={`${id}-date`}>Meeting date</Label>
      <Input
        id={`${id}-date`}
        type="date"
        value={date}
        onChange={(event) => setDate(event.target.value)}
        required
      />
      <Label htmlFor={`${id}-time`}>Local time</Label>
      <Input
        id={`${id}-time`}
        type="time"
        value={time}
        onChange={(event) => setTime(event.target.value)}
        required
        aria-describedby={`${id}-zone`}
      />
      <p id={`${id}-zone`} className="text-sm text-muted-foreground">
        Uses the local date and time you enter, without a time zone conversion.
      </p>
      <div className="flex flex-wrap gap-3">
        <Button type="submit">Schedule locally</Button>
        <Button type="reset" variant="outline">
          Reset
        </Button>
      </div>
      <p role="status">
        {schedule ? `Scheduled for ${schedule}.` : "No meeting scheduled."}
      </p>
    </form>
  );
}
