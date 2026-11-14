import { Button } from "@/components/ui/button";
import {
  HoverCard,
  HoverCardTrigger,
  HoverCardContent,
} from "@/components/ui/hover-card";

export default function HoverCardPreview() {
  return (
    <HoverCard>
      <HoverCardTrigger asChild>
        <Button variant="link" asChild>
          <a
            href="https://github.com/shadcn-ui/ui"
            target="_blank"
            rel="noreferrer"
          >
            @shadcn
          </a>
        </Button>
      </HoverCardTrigger>
      <HoverCardContent>
        <div className="grid gap-2">
          <h3>shadcn/ui</h3>
          <p>
            Beautifully designed, accessible components you can customize and
            extend.
          </p>
          <p>Open source on GitHub.</p>
        </div>
      </HoverCardContent>
    </HoverCard>
  );
}
