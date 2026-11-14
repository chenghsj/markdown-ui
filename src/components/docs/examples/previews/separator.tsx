import { Separator } from "@/components/ui/separator";

export default function Preview() {
  return (
    <div className="w-full max-w-sm">
      <h3 className="font-semibold">Markdown UI</h3>
      <p className="text-muted-foreground">Components in a plain text style.</p>
      <Separator className="my-4" />
      <div className="flex h-5 items-center gap-4">
        <span>Docs</span>
        <Separator orientation="vertical" />
        <span>Components</span>
        <Separator orientation="vertical" />
        <span>Style</span>
      </div>
    </div>
  );
}
