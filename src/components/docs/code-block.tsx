import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CodeBlock({
  code,
  wrap = false,
}: {
  code: string;
  /** Break long lines instead of scrolling. For commands, where line breaks carry no meaning. */
  wrap?: boolean;
}) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  return (
    <div className={wrap ? "code-block code-block-wrap" : "code-block"}>
      <pre>
        <code>{code}</code>
      </pre>
      <Button
        variant="ghost"
        size="icon"
        aria-label={status === "copied" ? "Copied code" : "Copy code"}
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(code);
            setStatus("copied");
          } catch {
            setStatus("failed");
          }
        }}
      >
        {status === "copied" ? <Check /> : <Copy />}
      </Button>
      <span className="sr-only" role="status">
        {status === "copied"
          ? "Code copied."
          : status === "failed"
            ? "Copy failed. Select and copy the code manually."
            : ""}
      </span>
    </div>
  );
}
