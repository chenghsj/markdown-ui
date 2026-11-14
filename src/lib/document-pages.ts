import { componentCatalog, componentPath } from "./catalog.ts";

const installation = {
  title: "Installation · Markdown UI",
  description:
    "Install the editable Markdown style with the official shadcn CLI.",
};

const components = {
  title: "Components · Markdown UI",
  description:
    "Browse all Markdown UI components with live previews, installation instructions, and usage examples.",
};

export const documentPages = [
  ...componentCatalog.map((item) => ({
    path: componentPath(item.slug),
    title: `${item.title} · Markdown UI`,
    description: item.description,
  })),
  { path: "/docs/installation", ...installation },
  { path: "/docs/components", ...components },
  {
    path: "/docs/themes",
    title: "Themes · Markdown UI",
    description:
      "Choose a color palette, preview light and dark appearances, and copy the CSS for your project.",
  },
  { path: "/docs", ...installation },
  { path: "/", ...components },
];

export const missingDocument = {
  title: "Page not found · Markdown UI",
  description:
    "This documentation page does not exist. Browse the component catalogue or installation guide.",
};
