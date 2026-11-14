import { useId, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";

export default function PopoverPreview() {
  const [width, setWidth] = useState("320");
  const widthId = useId();
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">Set dimensions</Button>
      </PopoverTrigger>
      <PopoverContent>
        <div className="grid gap-4">
          <div className="grid gap-1">
            <h3>Dimensions</h3>
            <p>Set the width of your content in pixels.</p>
          </div>
          <Label htmlFor={widthId}>Width (px)</Label>
          <Input
            id={widthId}
            type="number"
            min="100"
            max="1200"
            value={width}
            onChange={(event) => setWidth(event.target.value)}
          />
          <p role="status">Current width: {width || "0"}px</p>
        </div>
      </PopoverContent>
    </Popover>
  );
}
