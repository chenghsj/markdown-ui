import { useId, useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export default function FieldPreview() {
  const id = useId();
  const [name, setName] = useState("");
  const invalid = name.length > 0 && name.trim().length < 3;
  return (
    <FieldSet className="max-w-md">
      <FieldLegend>Workspace settings</FieldLegend>
      <FieldGroup>
        <Field data-invalid={invalid}>
          <FieldLabel htmlFor={id}>Workspace name</FieldLabel>
          <Input
            id={id}
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="My workspace"
            aria-invalid={invalid}
            aria-describedby={`${id}-description${invalid ? ` ${id}-error` : ""}`}
          />
          <FieldDescription id={`${id}-description`}>
            Use at least three characters.
          </FieldDescription>
          {invalid && (
            <FieldError id={`${id}-error`}>
              The name must have at least three characters.
            </FieldError>
          )}
        </Field>
        <Field orientation="horizontal">
          <Checkbox id={`${id}-public`} />
          <FieldLabel htmlFor={`${id}-public`}>
            Make this workspace public
          </FieldLabel>
        </Field>
      </FieldGroup>
    </FieldSet>
  );
}
