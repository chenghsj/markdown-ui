import { Kbd, KbdGroup } from "@/components/ui/kbd";

export default function Preview() {
  return (
    <p className="flex items-center gap-3">
      Open search{" "}
      <KbdGroup>
        <Kbd>⌘</Kbd>
        <Kbd>K</Kbd>
      </KbdGroup>
    </p>
  );
}
