import { useId } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function LabelPreview() {
  const id = useId();
  return (
    <div className="grid max-w-sm gap-3">
      <Label htmlFor={id}>Display name</Label>
      <Input id={id} placeholder="Ada Lovelace" />
      <p>Click the label to focus its input.</p>
      <div className="flex items-center gap-2">
        <Checkbox id={`${id}-remember`} />
        <Label htmlFor={`${id}-remember`}>Remember this device</Label>
      </div>
    </div>
  );
}
