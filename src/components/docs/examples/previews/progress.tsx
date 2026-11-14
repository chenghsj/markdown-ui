import { useState } from "react";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";

export default function Preview() {
  const [value, setValue] = useState(40);
  return (
    <div className="grid gap-4 w-full max-w-sm">
      <Progress value={value} aria-label="Import progress" />
      <p role="status">Import progress: {value}%</p>
      <Button
        onClick={() => setValue(value === 100 ? 0 : Math.min(100, value + 20))}
      >
        {value === 100 ? "Start again" : "Advance import"}
      </Button>
    </div>
  );
}
