import { useId, useState, useSyncExternalStore } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";

function subscribe(callback: () => void) {
  const query = window.matchMedia("(min-width: 768px)");
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

function desktopSnapshot() {
  return window.matchMedia("(min-width: 768px)").matches;
}

export default function ResponsiveDrawerPreview() {
  const desktop = useSyncExternalStore(subscribe, desktopSnapshot, () => false);
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("Weekend reading");
  const [savedName, setSavedName] = useState("Weekend reading");
  const id = useId();
  const form = (
    <form
      className="grid gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        setSavedName(name.trim());
        setOpen(false);
      }}
    >
      <Label htmlFor={id}>Reading list name</Label>
      <Input
        id={id}
        value={name}
        onChange={(event) => setName(event.target.value)}
        required
        pattern={".*\\S.*"}
      />
      <div className="flex flex-wrap gap-3">
        <Button type="submit">Save list name</Button>
        <Button
          type="button"
          variant="outline"
          onClick={() => {
            setName(savedName);
            setOpen(false);
          }}
        >
          Cancel
        </Button>
      </div>
    </form>
  );
  return (
    <div className="grid gap-3">
      {desktop ? (
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button variant="outline">Edit reading list</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Edit reading list</DialogTitle>
              <DialogDescription>
                A dialog on wide screens, a drawer below 768px.
              </DialogDescription>
            </DialogHeader>
            {form}
          </DialogContent>
        </Dialog>
      ) : (
        <Drawer open={open} onOpenChange={setOpen}>
          <DrawerTrigger asChild>
            <Button variant="outline">Edit reading list</Button>
          </DrawerTrigger>
          <DrawerContent>
            <div className="mx-auto grid w-full max-w-md gap-4 overflow-y-auto p-4">
              <DrawerHeader className="p-0">
                <DrawerTitle>Edit reading list</DrawerTitle>
                <DrawerDescription>
                  A drawer on narrow screens, a dialog at 768px and above.
                </DrawerDescription>
              </DrawerHeader>
              {form}
            </div>
          </DrawerContent>
        </Drawer>
      )}
      <p role="status">Saved list: {savedName}</p>
    </div>
  );
}
