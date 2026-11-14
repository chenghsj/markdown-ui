import { CodeBlock } from "./code-block";

function registryUrl(name: string) {
  const origin = import.meta.env.VITE_REGISTRY_ORIGIN || window.location.origin;
  return new URL(`${import.meta.env.BASE_URL}r/${name}.json`, origin).href;
}

export function InstallCommand({ component }: { component?: string }) {
  const items = component
    ? component.split(/\s+/).map((value) => {
        return value.match(/([^/]+)\.json$/)?.[1] ?? value;
      })
    : ["markdown-ui-theme"];
  return (
    <CodeBlock
      code={`pnpm dlx shadcn@4.22.1 add ${items.map(registryUrl).join(" ")}`}
    />
  );
}
