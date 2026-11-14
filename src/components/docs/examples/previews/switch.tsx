import { useId, useState } from "react";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

export default function SwitchPreview() {
  const id = useId();
  const [enabled, setEnabled] = useState(true);
  return (
    <div className="grid gap-4">
      <div className="flex items-center gap-3">
        <Switch id={id} checked={enabled} onCheckedChange={setEnabled} />
        <Label htmlFor={id}>Desktop notifications</Label>
      </div>
      <div className="flex items-center gap-3">
        <Switch id={`${id}-disabled`} disabled />
        <Label htmlFor={`${id}-disabled`}>Managed by your administrator</Label>
      </div>
      <p role="status">Notifications are {enabled ? "on" : "off"}.</p>
    </div>
  );
}
