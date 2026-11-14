import { cn } from "cn";

function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      className={cn(
        "animate-pulse rounded-md bg-accent",
        "rounded-none font-mono shadow-none",
        className,
      )}
      {...props}
    />
  );
}

export { Skeleton };
