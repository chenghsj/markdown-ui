import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from "@/components/ui/collapsible";

export default function CollapsiblePreview() {
  const [open, setOpen] = useState(false);
  return (
    <Collapsible
      open={open}
      onOpenChange={setOpen}
      className="flex w-full max-w-sm flex-col gap-3"
    >
      <CollapsibleTrigger asChild>
        <Button variant="outline">
          {open ? "Hide" : "Show"} project files
        </Button>
      </CollapsibleTrigger>
      <CollapsibleContent>
        <ul className="grid gap-2">
          <li>components.json</li>
          <li>package.json</li>
          <li>README.md</li>
        </ul>
      </CollapsibleContent>
    </Collapsible>
  );
}
