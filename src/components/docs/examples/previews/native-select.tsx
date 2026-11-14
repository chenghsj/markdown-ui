import { useId, useState } from "react";
import { Label } from "@/components/ui/label";
import {
  NativeSelect,
  NativeSelectOptGroup,
  NativeSelectOption,
} from "@/components/ui/native-select";

export default function NativeSelectPreview() {
  const id = useId();
  const [region, setRegion] = useState("taipei");
  return (
    <div className="grid max-w-sm gap-3">
      <Label htmlFor={id}>Region</Label>
      <NativeSelect
        id={id}
        value={region}
        onChange={(event) => setRegion(event.target.value)}
      >
        <NativeSelectOptGroup label="Asia Pacific">
          <NativeSelectOption value="taipei">Taipei</NativeSelectOption>
          <NativeSelectOption value="tokyo">Tokyo</NativeSelectOption>
          <NativeSelectOption value="singapore">Singapore</NativeSelectOption>
        </NativeSelectOptGroup>
        <NativeSelectOption value="other" disabled>
          More regions coming soon
        </NativeSelectOption>
      </NativeSelect>
      <p role="status">Region: {region}.</p>
    </div>
  );
}
