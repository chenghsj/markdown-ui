import { useState } from "react";
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageFooter,
  MessageGroup,
  MessageHeader,
} from "@/components/ui/message";
import { Bubble, BubbleContent } from "@/components/ui/bubble";
import { Button } from "@/components/ui/button";

export default function Preview() {
  const [sent, setSent] = useState(false);
  return (
    <div className="grid w-full max-w-sm gap-5">
      <MessageGroup className="gap-5">
        <Message>
          <MessageAvatar className="h-8">JL</MessageAvatar>
          <MessageContent>
            <MessageHeader>Jamie</MessageHeader>
            <Bubble variant="secondary">
              <BubbleContent>Your notes are ready for review.</BubbleContent>
            </Bubble>
            <MessageFooter>10:24 AM</MessageFooter>
          </MessageContent>
        </Message>
        {sent && (
          <Message align="end">
            <MessageContent>
              <MessageHeader>You</MessageHeader>
              <Bubble>
                <BubbleContent>Thanks! I will read them now.</BubbleContent>
              </Bubble>
              <MessageFooter>Sent locally</MessageFooter>
            </MessageContent>
          </Message>
        )}
      </MessageGroup>
      <Button variant="outline" onClick={() => setSent(!sent)}>
        {sent ? "Reset conversation" : "Send a reply"}
      </Button>
    </div>
  );
}
