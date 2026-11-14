import { useId, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
} from "@/components/ui/sheet";

export default function SheetPreview() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("Workspace");
  const [savedName, setSavedName] = useState("Workspace");
  const nameId = useId();
  return (
    <div className="grid gap-3">
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <Button variant="outline">Workspace settings</Button>
        </SheetTrigger>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Workspace settings</SheetTitle>
            <SheetDescription>
              Update the display name for your workspace.
            </SheetDescription>
          </SheetHeader>
          <form
            className="grid gap-4 px-4"
            onSubmit={(event) => {
              event.preventDefault();
              setSavedName(name);
              setOpen(false);
            }}
          >
            <Label htmlFor={nameId}>Workspace name</Label>
            <Input
              id={nameId}
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
            />
            <SheetFooter className="px-0">
              <Button type="submit">Save workspace</Button>
            </SheetFooter>
          </form>
        </SheetContent>
      </Sheet>
      <p role="status">Workspace: {savedName}</p>
    </div>
  );
}
