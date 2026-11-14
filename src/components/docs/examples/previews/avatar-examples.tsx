import { useState } from "react";
import { Check } from "lucide-react";
import {
  Avatar,
  AvatarImage,
  AvatarFallback,
  AvatarBadge,
  AvatarGroup,
  AvatarGroupCount,
} from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

const portrait = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 80 80"><rect width="80" height="80" fill="#d2dfcc"/><circle cx="40" cy="29" r="14" fill="#354a37"/><path d="M12 80a28 28 0 0 1 56 0" fill="#354a37"/></svg>')}`;

export default function AvatarExamplesPreview() {
  const [showImage, setShowImage] = useState(true);
  return (
    <div className="grid gap-5">
      <div className="flex flex-wrap items-center gap-4">
        <Avatar size="sm">
          <AvatarImage src={portrait} alt="Alex Morgan" />
          <AvatarFallback>AM</AvatarFallback>
        </Avatar>
        <Avatar>
          <AvatarImage src={portrait} alt="Alex Morgan" />
          <AvatarFallback>AM</AvatarFallback>
          <AvatarBadge aria-label="Online" />
        </Avatar>
        <Avatar size="lg">
          <AvatarImage src={portrait} alt="Alex Morgan" />
          <AvatarFallback>AM</AvatarFallback>
          <AvatarBadge aria-label="Verified">
            <Check aria-hidden="true" />
          </AvatarBadge>
        </Avatar>
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <Avatar>
          <AvatarImage
            src={showImage ? portrait : "data:image/png;base64,invalid"}
            alt="Jordan Lee"
          />
          <AvatarFallback>JL</AvatarFallback>
        </Avatar>
        <Button variant="outline" onClick={() => setShowImage(!showImage)}>
          {showImage ? "Show failed image fallback" : "Load image"}
        </Button>
      </div>
      <AvatarGroup aria-label="Workspace members">
        <Avatar>
          <AvatarImage src={portrait} alt="Alex Morgan" />
          <AvatarFallback>AM</AvatarFallback>
        </Avatar>
        <Avatar>
          <AvatarFallback>JL</AvatarFallback>
        </Avatar>
        <Avatar>
          <AvatarFallback>MK</AvatarFallback>
        </Avatar>
        <AvatarGroupCount aria-label="4 more members">+4</AvatarGroupCount>
      </AvatarGroup>
      <p role="status">
        {showImage
          ? "Image loaded from a local data URL."
          : "The invalid image uses the initials fallback."}
      </p>
    </div>
  );
}
