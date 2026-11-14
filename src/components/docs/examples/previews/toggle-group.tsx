import { useState } from "react";
import { AlignCenter, AlignLeft, AlignRight } from "lucide-react";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

export default function ToggleGroupPreview() {
  const [alignment, setAlignment] = useState("left");
  return (
    <div className="grid justify-items-start gap-3">
      <ToggleGroup
        type="single"
        variant="outline"
        value={alignment}
        onValueChange={(value) => {
          if (value) setAlignment(value);
        }}
        aria-label="Text alignment"
      >
        <ToggleGroupItem value="left" aria-label="Align left">
          <AlignLeft aria-hidden="true" />
        </ToggleGroupItem>
        <ToggleGroupItem value="center" aria-label="Align center">
          <AlignCenter aria-hidden="true" />
        </ToggleGroupItem>
        <ToggleGroupItem value="right" aria-label="Align right">
          <AlignRight aria-hidden="true" />
        </ToggleGroupItem>
      </ToggleGroup>
      <p role="status">Alignment: {alignment}.</p>
    </div>
  );
}
