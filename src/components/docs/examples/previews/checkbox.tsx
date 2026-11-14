import { useId, useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

export default function CheckboxPreview() {
  const id = useId();
  const [checked, setChecked] = useState(false);
  return (
    <div className="grid gap-4">
      <div className="flex items-center gap-2">
        <Checkbox
          id={id}
          checked={checked}
          onCheckedChange={(value) => setChecked(value === true)}
        />
        <Label htmlFor={id}>Email me product updates</Label>
      </div>
      <div className="flex items-center gap-2">
        <Checkbox id={`${id}-disabled`} disabled defaultChecked />
        <Label htmlFor={`${id}-disabled`}>Required security notices</Label>
      </div>
      <p role="status">Product updates {checked ? "enabled" : "disabled"}.</p>
    </div>
  );
}
