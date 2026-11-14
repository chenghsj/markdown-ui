import { useId, useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function InputPreview() {
  const id = useId();
  const [email, setEmail] = useState("");
  const invalid = email.length > 0 && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  return (
    <div className="grid max-w-sm gap-3">
      <Label htmlFor={id}>Email address</Label>
      <Input
        id={id}
        type="email"
        autoComplete="email"
        placeholder="you@example.com"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        aria-invalid={invalid}
        aria-describedby={invalid ? `${id}-error` : undefined}
      />
      {invalid && (
        <p id={`${id}-error`} role="alert">
          Enter a complete email address.
        </p>
      )}
      <Label htmlFor={`${id}-disabled`}>Account ID</Label>
      <Input id={`${id}-disabled`} disabled defaultValue="workspace_001" />
    </div>
  );
}
