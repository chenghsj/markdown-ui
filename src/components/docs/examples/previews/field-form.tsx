import { useId, useState } from "react";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";

export default function FieldFormPreview() {
  const id = useId();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [frequency, setFrequency] = useState("weekly");
  const [updates, setUpdates] = useState(true);
  const [submitted, setSubmitted] = useState(false);
  const [message, setMessage] = useState("No profile saved.");
  const nameError =
    submitted && name.trim().length < 3
      ? "Enter at least three characters."
      : "";
  const emailError =
    submitted && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
      ? "Enter a complete email address."
      : "";
  return (
    <form
      className="w-full max-w-xl"
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(true);
        if (name.trim().length >= 3 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
          setMessage(
            `Saved ${name.trim()} (${email}), ${updates ? frequency + " updates" : "updates off"}.`,
          );
        else setMessage("Correct the highlighted fields before saving.");
      }}
      onReset={() => {
        setName("");
        setEmail("");
        setFrequency("weekly");
        setUpdates(true);
        setSubmitted(false);
        setMessage("Profile reset.");
      }}
    >
      <FieldSet>
        <FieldLegend>Reader profile</FieldLegend>
        <FieldGroup>
          <Field orientation="responsive" data-invalid={Boolean(nameError)}>
            <FieldLabel htmlFor={`${id}-name`}>Name</FieldLabel>
            <FieldContent>
              <Input
                id={`${id}-name`}
                value={name}
                onChange={(event) => setName(event.target.value)}
                required
                aria-invalid={Boolean(nameError)}
                aria-describedby={`${id}-name-help${nameError ? ` ${id}-name-error` : ""}`}
              />
              <FieldDescription id={`${id}-name-help`}>
                Use at least three characters.
              </FieldDescription>
              {nameError && (
                <FieldError id={`${id}-name-error`}>{nameError}</FieldError>
              )}
            </FieldContent>
          </Field>
          <Field orientation="responsive" data-invalid={Boolean(emailError)}>
            <FieldLabel htmlFor={`${id}-email`}>Email</FieldLabel>
            <FieldContent>
              <Input
                id={`${id}-email`}
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
                aria-invalid={Boolean(emailError)}
                aria-describedby={emailError ? `${id}-email-error` : undefined}
              />
              {emailError && (
                <FieldError id={`${id}-email-error`}>{emailError}</FieldError>
              )}
            </FieldContent>
          </Field>
          <Field orientation="responsive">
            <FieldLabel htmlFor={`${id}-frequency`}>Frequency</FieldLabel>
            <NativeSelect
              id={`${id}-frequency`}
              value={frequency}
              onChange={(event) => setFrequency(event.target.value)}
              disabled={!updates}
            >
              <NativeSelectOption value="weekly">Weekly</NativeSelectOption>
              <NativeSelectOption value="monthly">Monthly</NativeSelectOption>
            </NativeSelect>
          </Field>
          <Field orientation="horizontal">
            <Switch
              id={`${id}-updates`}
              checked={updates}
              onCheckedChange={setUpdates}
            />
            <FieldLabel htmlFor={`${id}-updates`}>
              Receive reading updates
            </FieldLabel>
          </Field>
          <div className="flex flex-wrap gap-3">
            <Button type="submit">Save profile</Button>
            <Button type="reset" variant="outline">
              Reset profile
            </Button>
          </div>
          <p role="status">{message}</p>
        </FieldGroup>
      </FieldSet>
    </form>
  );
}
