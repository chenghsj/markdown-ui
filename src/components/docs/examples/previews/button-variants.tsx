import { useState, type ComponentProps } from "react";
import { Button } from "@/components/ui/button";

const variants = [
  "default",
  "secondary",
  "outline",
  "ghost",
  "destructive",
  "link",
] satisfies ComponentProps<typeof Button>["variant"][];

export default function ButtonVariantsPreview() {
  const [selected, setSelected] = useState("none");
  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap gap-3">
        {variants.map((variant) => (
          <Button
            key={variant}
            variant={variant}
            onClick={() => setSelected(variant)}
          >
            {variant}
          </Button>
        ))}
      </div>
      <p role="status">Last pressed: {selected}.</p>
    </div>
  );
}
