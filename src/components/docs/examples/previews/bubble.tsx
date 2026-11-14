import { useState } from "react";
import { Heart } from "lucide-react";
import {
  Bubble,
  BubbleContent,
  BubbleGroup,
  BubbleReactions,
} from "@/components/ui/bubble";
import { Button } from "@/components/ui/button";

export default function Preview() {
  const [liked, setLiked] = useState(false);
  return (
    <BubbleGroup className="w-full max-w-sm gap-6">
      <Bubble variant="secondary">
        <BubbleContent>Did you save the reading notes?</BubbleContent>
      </Bubble>
      <Bubble align="end">
        <BubbleContent>All saved. Ready for the next chapter.</BubbleContent>
        <BubbleReactions>
          <Button
            variant="ghost"
            size="sm"
            aria-label="Like message"
            aria-pressed={liked}
            onClick={() => setLiked(!liked)}
          >
            <Heart aria-hidden="true" /> {liked ? 1 : 0}
          </Button>
        </BubbleReactions>
      </Bubble>
    </BubbleGroup>
  );
}
