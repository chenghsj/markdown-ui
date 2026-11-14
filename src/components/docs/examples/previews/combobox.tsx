import { useId, useState } from "react";
import { Check, ChevronsUpDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
} from "@/components/ui/command";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";

export default function ComboboxPreview() {
  const [open, setOpen] = useState(false);
  const [framework, setFramework] = useState("");
  const listId = useId();
  const frameworks = ["Vite", "Remix", "Astro", "SvelteKit"];
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          aria-controls={listId}
          aria-label="Choose framework"
          className="w-56 justify-between"
        >
          {framework || "Choose framework"}
          <ChevronsUpDown aria-hidden="true" />
        </Button>
      </PopoverTrigger>
      <PopoverContent id={listId} className="w-56 p-0">
        <Command>
          <CommandInput
            aria-label="Search frameworks"
            placeholder="Search frameworks..."
          />
          <CommandList>
            <CommandEmpty>No framework found.</CommandEmpty>
            <CommandGroup heading="Frameworks">
              {frameworks.map((item) => (
                <CommandItem
                  key={item}
                  value={item}
                  onSelect={() => {
                    setFramework(item);
                    setOpen(false);
                  }}
                >
                  {item}
                  {framework === item && <Check aria-hidden="true" />}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
