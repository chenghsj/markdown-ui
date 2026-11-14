import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function Preview() {
  const [saved, setSaved] = useState(false);
  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap gap-3">
        <Button onClick={() => setSaved(true)}>Save changes</Button>
        <Button variant="outline" onClick={() => setSaved(false)}>
          Reset
        </Button>
        <Button disabled>Disabled</Button>
      </div>
      <p className="text-sm text-muted-foreground" role="status">
        {saved ? "Changes saved locally." : "No unsaved changes."}
      </p>
    </div>
  );
}
