import { FileText } from "lucide-react";
import {
  Item,
  ItemMedia,
  ItemContent,
  ItemTitle,
  ItemDescription,
  ItemActions,
} from "@/components/ui/item";
import { Button } from "@/components/ui/button";

export default function Preview({ docsBase = "/" }: { docsBase?: string }) {
  return (
    <Item variant="outline" className="w-full">
      <ItemMedia variant="icon">
        <FileText />
      </ItemMedia>
      <ItemContent>
        <ItemTitle>Getting started.md</ItemTitle>
        <ItemDescription>
          A guide to installing the Markdown style.
        </ItemDescription>
      </ItemContent>
      <ItemActions>
        <Button variant="outline" asChild>
          <a href={`${docsBase}docs/installation`}>Read</a>
        </Button>
      </ItemActions>
    </Item>
  );
}
