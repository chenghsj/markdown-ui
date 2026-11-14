import { Skeleton } from "@/components/ui/skeleton";

export default function Preview() {
  return (
    <div
      className="flex w-full max-w-sm gap-3"
      role="status"
      aria-label="Loading profile"
    >
      <Skeleton className="size-8 shrink-0" />
      <div className="grid min-w-0 flex-1 gap-2">
        <Skeleton className="h-3 w-3/4" />
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-1/2" />
      </div>
      <span className="sr-only">Loading profile...</span>
    </div>
  );
}
