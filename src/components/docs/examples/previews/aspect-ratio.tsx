import { AspectRatio } from "@/components/ui/aspect-ratio";

export default function Preview() {
  return (
    <div className="w-full max-w-sm">
      <AspectRatio
        ratio={16 / 9}
        className="flex items-center justify-center bg-muted border border-dashed"
      >
        <span>16 : 9</span>
      </AspectRatio>
    </div>
  );
}
