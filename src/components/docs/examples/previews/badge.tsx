import { Badge } from "@/components/ui/badge";

export default function Preview() {
  return (
    <div className="flex flex-wrap gap-3">
      <Badge>Published</Badge>
      <Badge variant="secondary">Draft</Badge>
      <Badge variant="outline">v0.1</Badge>
      <Badge variant="destructive">Failed</Badge>
    </div>
  );
}
