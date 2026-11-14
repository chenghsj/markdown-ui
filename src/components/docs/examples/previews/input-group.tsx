import { useId, useState } from "react";
import { Search, X } from "lucide-react";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Label } from "@/components/ui/label";

export default function InputGroupPreview() {
  const id = useId();
  const [query, setQuery] = useState("");
  return (
    <div className="grid max-w-md gap-3">
      <Label htmlFor={id}>Search documentation</Label>
      <InputGroup>
        <InputGroupInput
          id={id}
          placeholder="Search components…"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <InputGroupAddon>
          <Search aria-hidden="true" />
        </InputGroupAddon>
        <InputGroupAddon align="inline-end">
          <InputGroupButton
            aria-label="Clear search"
            disabled={!query}
            onClick={() => setQuery("")}
            size="icon-xs"
          >
            <X aria-hidden="true" />
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
      <p role="status">
        {query ? `Search query: “${query}”.` : "Type to start searching."}
      </p>
    </div>
  );
}
