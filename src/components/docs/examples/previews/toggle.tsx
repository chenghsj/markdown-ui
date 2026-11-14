import { useState } from "react";
import { Bold, Italic, Underline } from "lucide-react";
import { Toggle } from "@/components/ui/toggle";

export default function TogglePreview() {
  const [pressed, setPressed] = useState(false);
  return (
    <div className="grid justify-items-start gap-3">
      <div className="flex items-center gap-2">
        <Toggle
          aria-label="Toggle bold"
          pressed={pressed}
          onPressedChange={setPressed}
        >
          <Bold aria-hidden="true" /> Bold
        </Toggle>
        <Toggle aria-label="Toggle italic" variant="outline">
          <Italic aria-hidden="true" />
        </Toggle>
        <Toggle aria-label="Toggle underline" disabled>
          <Underline aria-hidden="true" />
        </Toggle>
      </div>
      <p role="status">Bold is {pressed ? "on" : "off"}.</p>
    </div>
  );
}
