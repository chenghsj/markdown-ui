import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const sides: Array<"top" | "right" | "bottom" | "left"> = [
  "top",
  "right",
  "bottom",
  "left",
];

export default function SheetSidesPreview() {
  return (
    <div className="flex flex-wrap gap-3">
      {sides.map((side) => (
        <Sheet key={side}>
          <SheetTrigger asChild>
            <Button variant="outline">Open {side} sheet</Button>
          </SheetTrigger>
          <SheetContent side={side} className="max-h-dvh overflow-y-auto">
            <SheetHeader>
              <SheetTitle>
                {side.charAt(0).toUpperCase() + side.slice(1)} sheet
              </SheetTitle>
              <SheetDescription>
                This panel opens from the {side} edge. Press Escape or use the
                close button to return to the example.
              </SheetDescription>
            </SheetHeader>
            <p className="px-4 text-sm">
              Use the side prop to position a panel for the task.
            </p>
            <SheetFooter>
              <SheetClose asChild>
                <Button variant="outline">Close {side} sheet</Button>
              </SheetClose>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      ))}
    </div>
  );
}
