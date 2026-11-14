import { useState } from "react";
import { Slider } from "@/components/ui/slider";

export default function SliderPreview() {
  const [range, setRange] = useState([25, 75]);
  return (
    <fieldset className="grid w-full max-w-sm gap-4">
      <legend>Price range</legend>
      <Slider
        min={0}
        max={100}
        step={5}
        value={range}
        onValueChange={setRange}
      />
      <p role="status">
        ${range[0]} to ${range[1]}
      </p>
      <p>Use the arrow keys to adjust either endpoint.</p>
    </fieldset>
  );
}
