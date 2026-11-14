import * as React from "react";
import { cn } from "cn";
import { Switch as SwitchPrimitive } from "radix-ui";

function Switch({
  className,
  size = "default",
  ...props
}: React.ComponentProps<typeof SwitchPrimitive.Root> & {
  size?: "sm" | "default";
}) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      data-size={size}
      className={cn(
        "peer group/switch inline-flex h-[33px] w-[5ch] shrink-0 items-center justify-center rounded-none border-0 bg-transparent font-mono text-muted-foreground shadow-none before:whitespace-pre before:content-['[_]'_/_''] data-[state=checked]:bg-transparent data-[state=checked]:text-primary data-[state=checked]:before:content-['[x]'_/_''] focus-visible:outline-solid focus-visible:outline-1 focus-visible:outline-ring focus-visible:outline-offset-[3px] disabled:cursor-not-allowed disabled:opacity-45",
        className,
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className={cn("hidden")}
      />
    </SwitchPrimitive.Root>
  );
}

export { Switch };
