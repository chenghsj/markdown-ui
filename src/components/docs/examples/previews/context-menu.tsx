import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  ContextMenu,
  ContextMenuTrigger,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuCheckboxItem,
} from "@/components/ui/context-menu";

export default function ContextMenuPreview() {
  const [bookmarked, setBookmarked] = useState(false);
  const [message, setMessage] = useState("No action selected");
  return (
    <div className="grid gap-3">
      <ContextMenu>
        <ContextMenuTrigger asChild>
          <Button variant="outline" className="justify-self-center">
            Right-click here
          </Button>
        </ContextMenuTrigger>
        <ContextMenuContent className="w-48">
          <ContextMenuItem inset onSelect={() => setMessage("Link copied")}>
            Copy link
          </ContextMenuItem>
          <ContextMenuItem inset onSelect={() => setMessage("Preview opened")}>
            Open preview
          </ContextMenuItem>
          <ContextMenuSeparator />
          <ContextMenuCheckboxItem
            checked={bookmarked}
            onCheckedChange={(checked) => setBookmarked(checked === true)}
          >
            Bookmark
          </ContextMenuCheckboxItem>
        </ContextMenuContent>
      </ContextMenu>
      <p role="status">
        {message}. {bookmarked ? "Bookmarked." : "Not bookmarked."}
      </p>
    </div>
  );
}
