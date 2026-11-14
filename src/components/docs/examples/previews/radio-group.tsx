import { useId, useState } from "react";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

export default function RadioGroupPreview() {
  const id = useId();
  const [plan, setPlan] = useState("personal");
  return (
    <fieldset className="grid gap-4">
      <legend>Choose a workspace plan</legend>
      <RadioGroup value={plan} onValueChange={setPlan}>
        <div className="flex items-center gap-2">
          <RadioGroupItem value="personal" id={`${id}-personal`} />
          <Label htmlFor={`${id}-personal`}>Personal</Label>
        </div>
        <div className="flex items-center gap-2">
          <RadioGroupItem value="team" id={`${id}-team`} />
          <Label htmlFor={`${id}-team`}>Team</Label>
        </div>
        <div className="flex items-center gap-2">
          <RadioGroupItem value="enterprise" id={`${id}-enterprise`} disabled />
          <Label htmlFor={`${id}-enterprise`}>Enterprise (unavailable)</Label>
        </div>
      </RadioGroup>
      <p role="status">Selected plan: {plan}.</p>
    </fieldset>
  );
}
