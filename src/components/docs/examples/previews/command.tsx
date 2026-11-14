import { useState } from "react";
import {
  Command,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
} from "@/components/ui/command";

export default function CommandPreview() {
  const [selection, setSelection] = useState("No command selected");
  return (
    <div className="grid w-full max-w-sm gap-3">
      <Command aria-label="Quick actions">
        <CommandInput
          aria-label="Search actions"
          placeholder="Search actions..."
        />
        <CommandList>
          <CommandEmpty>No actions found.</CommandEmpty>
          <CommandGroup heading="Quick actions">
            <CommandItem onSelect={() => setSelection("Calendar opened")}>
              Open calendar
            </CommandItem>
            <CommandItem onSelect={() => setSelection("New document created")}>
              Create document
            </CommandItem>
            <CommandItem onSelect={() => setSelection("Settings opened")}>
              Open settings
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
      <p role="status">{selection}</p>
    </div>
  );
}
