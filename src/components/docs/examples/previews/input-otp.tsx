import { useId, useState } from "react";
import { REGEXP_ONLY_DIGITS } from "input-otp";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { Label } from "@/components/ui/label";

export default function InputOTPPreview() {
  const id = useId();
  const [value, setValue] = useState("");
  return (
    <div className="grid gap-3">
      <Label htmlFor={id}>Verification code</Label>
      <InputOTP
        id={id}
        maxLength={6}
        pattern={REGEXP_ONLY_DIGITS}
        value={value}
        onChange={setValue}
        aria-describedby={`${id}-help`}
      >
        <InputOTPGroup>
          {[0, 1, 2].map((index) => (
            <InputOTPSlot key={index} index={index} />
          ))}
        </InputOTPGroup>
        <InputOTPSeparator />
        <InputOTPGroup>
          {[3, 4, 5].map((index) => (
            <InputOTPSlot key={index} index={index} />
          ))}
        </InputOTPGroup>
      </InputOTP>
      <p id={`${id}-help`} role="status">
        {value.length === 6
          ? "Code entered. Ready to verify."
          : "Enter the six digit code from your authenticator."}
      </p>
    </div>
  );
}
