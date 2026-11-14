import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const sections = [
  "Choose a document",
  "Set a reading goal",
  "Save useful passages",
  "Organize your notes",
  "Review recent changes",
  "Share a reading list",
  "Export your documents",
  "Update your preferences",
];

export default function ScrollableDialogPreview() {
  const [read, setRead] = useState(false);
  return (
    <div className="grid gap-3">
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="outline">Open reading guide</Button>
        </DialogTrigger>
        <DialogContent className="max-h-[80vh] grid-rows-[auto_minmax(0,1fr)_auto] overflow-hidden p-0">
          <DialogHeader className="border-b p-6 pr-12">
            <DialogTitle>Reading guide</DialogTitle>
            <DialogDescription>
              Scroll the guide. The footer stays visible while you read.
            </DialogDescription>
          </DialogHeader>
          <div
            className="min-h-0 space-y-6 overflow-y-auto px-6 py-2"
            tabIndex={0}
            aria-label="Guide sections"
          >
            {sections.map((title, index) => (
              <section key={title}>
                <h3 className="font-medium">
                  {index + 1}. {title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Keep your reading workspace focused on one task at a time. Use
                  a clear title and a short note so you can find this item again
                  when you return to your workspace.
                </p>
              </section>
            ))}
          </div>
          <DialogFooter className="border-t bg-background px-6 py-4">
            <DialogClose asChild>
              <Button onClick={() => setRead(true)}>Done reading</Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <p role="status">
        {read
          ? "Guide marked as read locally."
          : "Guide not yet marked as read."}
      </p>
    </div>
  );
}
