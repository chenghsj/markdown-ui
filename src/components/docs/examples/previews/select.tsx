import { useId, useState } from "react";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function SelectPreview() {
  const id = useId();
  const [framework, setFramework] = useState("");
  return (
    <div className="grid max-w-sm gap-3">
      <Label htmlFor={id}>Framework</Label>
      <Select value={framework} onValueChange={setFramework}>
        <SelectTrigger id={id}>
          <SelectValue placeholder="Choose a framework" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Frameworks</SelectLabel>
            <SelectItem value="vite">Vite</SelectItem>
            <SelectItem value="remix">Remix</SelectItem>
            <SelectItem value="astro">Astro</SelectItem>
            <SelectItem value="legacy" disabled>
              Legacy (unavailable)
            </SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
      <p role="status">
        {framework ? `Selected: ${framework}.` : "No framework selected."}
      </p>
    </div>
  );
}
