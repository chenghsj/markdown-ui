import { ScrollArea } from "@/components/ui/scroll-area";

export default function Preview() {
  return (
    <ScrollArea
      className="h-56 w-full max-w-sm border p-4"
      tabIndex={0}
      aria-label="Recent notes"
    >
      <h3 className="font-semibold mb-3">Recent notes</h3>
      {Array.from({ length: 24 }, (_, index) => (
        <p className="border-t py-2" key={index}>
          Note {String(index + 1).padStart(2, "0")}
        </p>
      ))}
    </ScrollArea>
  );
}
