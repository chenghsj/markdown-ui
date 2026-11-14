import { useState, type ComponentProps } from "react";
import { Loader2, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

const sizes = [
  { size: "xs", iconSize: "icon-xs" },
  { size: "sm", iconSize: "icon-sm" },
  { size: "default", iconSize: "icon" },
  { size: "lg", iconSize: "icon-lg" },
] satisfies {
  size: ComponentProps<typeof Button>["size"];
  iconSize: ComponentProps<typeof Button>["size"];
}[];

export default function ButtonSizesPreview() {
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(false);
  return (
    <div className="grid gap-6">
      <div className="grid grid-cols-2 items-end gap-6 sm:grid-cols-4">
        {sizes.map(({ size, iconSize }) => (
          <div key={size} className="grid justify-items-start gap-2">
            <span className="text-xs text-muted-foreground">{size}</span>
            <div className="flex h-11 items-center">
              <Button size={size} onClick={() => setCount(count + 1)}>
                Button
              </Button>
            </div>
            <div className="flex h-11 items-center">
              <Button
                size={iconSize}
                variant="outline"
                aria-label={`Add note (${iconSize})`}
                onClick={() => setCount(count + 1)}
              >
                <Plus aria-hidden="true" />
              </Button>
            </div>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Button disabled={loading} onClick={() => setLoading(true)}>
          {loading && <Loader2 className="animate-spin" aria-hidden="true" />}
          {loading ? "Saving…" : "Start saving"}
        </Button>
        {loading && (
          <Button variant="outline" onClick={() => setLoading(false)}>
            Finish saving
          </Button>
        )}
        <Button asChild variant="link">
          <a href="#preview">Back to preview</a>
        </Button>
      </div>
      <p role="status">
        Notes added: {count}.{" "}
        {loading
          ? "Saving locally. Press Finish saving to complete."
          : "Ready."}
      </p>
    </div>
  );
}
