import { useState } from "react";
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockTitle,
} from "@/components/ui/code-block";
import { Button } from "@/components/ui/button";

const code = `export function greeting(name: string) {
  return \`Hello, \${name}.\`;
}

greeting("Markdown UI");`;

export default function Preview() {
  const [numbered, setNumbered] = useState(true);
  return (
    <div className="grid w-full gap-4">
      <CodeBlock>
        <CodeBlockHeader>
          <CodeBlockTitle>greeting.ts</CodeBlockTitle>
          <CodeBlockActions>
            <CodeBlockCopyButton value={code} />
          </CodeBlockActions>
        </CodeBlockHeader>
        <CodeBlockContent lineNumbers={numbered}>{code}</CodeBlockContent>
      </CodeBlock>
      <Button
        variant="outline"
        className="justify-self-start"
        aria-pressed={numbered}
        onClick={() => setNumbered(!numbered)}
      >
        Line numbers {numbered ? "on" : "off"}
      </Button>
    </div>
  );
}
