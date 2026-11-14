import { useState } from "react";
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/components/ui/message-scroller";
import { Bubble, BubbleContent } from "@/components/ui/bubble";
import { Button } from "@/components/ui/button";

export default function Preview() {
  const [count, setCount] = useState(8);
  return (
    <div className="grid w-full max-w-sm gap-4">
      <MessageScrollerProvider>
        <MessageScroller className="h-64 border">
          <MessageScrollerViewport
            aria-label="Reading conversation"
            tabIndex={0}
          >
            <MessageScrollerContent className="gap-4 p-4">
              {Array.from({ length: count }, (_, index) => (
                <MessageScrollerItem
                  messageId={`note-${index + 1}`}
                  key={index}
                >
                  <Bubble
                    variant={index % 2 ? "secondary" : "outline"}
                    align={index % 2 ? "start" : "end"}
                  >
                    <BubbleContent>
                      Reading note {index + 1}. Keep the useful parts close.
                    </BubbleContent>
                  </Bubble>
                </MessageScrollerItem>
              ))}
            </MessageScrollerContent>
          </MessageScrollerViewport>
          <MessageScrollerButton />
        </MessageScroller>
      </MessageScrollerProvider>
      <Button variant="outline" onClick={() => setCount(count + 1)}>
        Add message
      </Button>
      <span className="sr-only" role="status">
        {count} messages
      </span>
    </div>
  );
}
