import { Check, FileText, Search } from "lucide-react";
import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceDescription,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@/components/ui/trace";

export default function Preview() {
  return (
    <Trace>
      <TraceLine>
        <TraceIcon>
          <Check />
        </TraceIcon>
        <TraceTitle>Opened reading workspace</TraceTitle>
      </TraceLine>
      <TraceCollapsible>
        <TraceCollapsibleTrigger>
          <TraceLine>
            <TraceIcon>
              <Search />
            </TraceIcon>
            <TraceTitle>Searched your notes</TraceTitle>
            <TraceDescription>3 results</TraceDescription>
          </TraceLine>
        </TraceCollapsibleTrigger>
        <TraceCollapsibleContent>
          <ul className="grid gap-2">
            <li>Architecture notes.md</li>
            <li>Reading list.md</li>
            <li>Project journal.md</li>
          </ul>
        </TraceCollapsibleContent>
      </TraceCollapsible>
      <TraceCollapsible>
        <TraceCollapsibleTrigger>
          <TraceLine>
            <TraceIcon>
              <FileText />
            </TraceIcon>
            <TraceTitle>Saved reading-summary.md</TraceTitle>
          </TraceLine>
        </TraceCollapsibleTrigger>
        <TraceCollapsibleContent>
          Three notes collected into one summary. The local demo did not write
          any files.
        </TraceCollapsibleContent>
      </TraceCollapsible>
    </Trace>
  );
}
