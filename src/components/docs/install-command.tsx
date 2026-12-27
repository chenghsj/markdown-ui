import { CodeBlock } from "./code-block";

export function InstallCommand({ component }: { component?: string }) {
  const items = component
    ? component.split(/\s+/).map((value) => {
        return value.match(/([^/]+)\.json$/)?.[1] ?? value;
      })
    : ["markdown-ui-theme"];
  return (
    <CodeBlock
      wrap
      code={`pnpm dlx shadcn@latest add ${items.map((name) => `chenghsj/markdown-ui/${name}`).join(" ")}`}
    />
  );
}
