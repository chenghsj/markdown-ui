import { useState } from "react";
import { FileText, X } from "lucide-react";
import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentTitle,
} from "@/components/ui/attachment";
import { Button } from "@/components/ui/button";

export default function Preview() {
  const [attached, setAttached] = useState(true);
  return (
    <div className="grid w-full max-w-sm gap-4">
      {attached ? (
        <Attachment className="w-full">
          <AttachmentMedia>
            <FileText />
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>reading-notes.md</AttachmentTitle>
            <AttachmentDescription>Markdown · 2.4 KB</AttachmentDescription>
          </AttachmentContent>
          <AttachmentActions>
            <AttachmentAction
              aria-label="Remove reading notes"
              onClick={() => setAttached(false)}
            >
              <X />
            </AttachmentAction>
          </AttachmentActions>
        </Attachment>
      ) : (
        <p role="status">No files attached.</p>
      )}
      <Button variant="outline" onClick={() => setAttached(!attached)}>
        {attached ? "Remove attachment" : "Attach reading notes"}
      </Button>
    </div>
  );
}
