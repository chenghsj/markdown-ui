import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  TooltipProvider,
  Tooltip,
  TooltipTrigger,
  TooltipContent,
} from "@/components/ui/tooltip";

export default function TooltipPreview() {
  const [saved, setSaved] = useState(false);
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline" onClick={() => setSaved(!saved)}>
            {saved ? "Saved" : "Save document"}
          </Button>
        </TooltipTrigger>
        <TooltipContent>
          <p>
            {saved
              ? "Document saved to your library"
              : "Save this document to your library"}
          </p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
