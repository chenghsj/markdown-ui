import { useId, useState } from "react";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function TextareaPreview() {
  const id = useId();
  const [message, setMessage] = useState("");
  return (
    <div className="grid max-w-md gap-3">
      <Label htmlFor={id}>Project notes</Label>
      <Textarea
        id={id}
        placeholder="Describe what you are building…"
        value={message}
        onChange={(event) => setMessage(event.target.value)}
        maxLength={200}
        aria-describedby={`${id}-count`}
      />
      <p id={`${id}-count`}>{message.length}/200 characters</p>
      <Label htmlFor={`${id}-disabled`}>Archived note</Label>
      <Textarea
        id={`${id}-disabled`}
        disabled
        defaultValue="This project is read only."
      />
    </div>
  );
}
