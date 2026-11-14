import { Spinner } from "@/components/ui/spinner";

export default function Preview() {
  return (
    <div className="flex items-center gap-3" role="status">
      <Spinner />
      <span>Preparing your workspace...</span>
    </div>
  );
}
