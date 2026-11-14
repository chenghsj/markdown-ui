import { Suspense } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import {
  componentCatalog,
  componentPath,
  type ComponentEntry,
} from "@/lib/catalog";
import { examples } from "./examples";
import type { ComponentExample } from "./examples/types";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CodeBlock } from "./code-block";
import { InstallCommand } from "./install-command";
import { TableOfContents } from "./toc";

const compositions: Record<string, string> = {
  "data-table": "table",
  "date-picker": "calendar popover",
  combobox: "command popover",
};

function ExamplePreview({ example }: { example: ComponentExample }) {
  return (
    <Tabs defaultValue="preview" className="component-tabs">
      <TabsList aria-label={`${example.title} example`}>
        <TabsTrigger value="preview">Preview</TabsTrigger>
        <TabsTrigger value="code">Code</TabsTrigger>
      </TabsList>
      <TabsContent value="preview" className="preview-panel">
        <Suspense fallback={<p role="status">Loading example…</p>}>
          <example.Preview />
        </Suspense>
      </TabsContent>
      <TabsContent value="code" className="example-code">
        <CodeBlock code={example.code} />
      </TabsContent>
    </Tabs>
  );
}

export function ComponentPage({ item }: { item: ComponentEntry }) {
  const document = examples[item.slug];
  const [primary, ...additional] = document.examples;
  const requiredComponents = [
    ...new Set([
      ...(document.install ?? compositions[item.slug] ?? item.slug).split(
        /\s+/,
      ),
      ...document.examples.flatMap((example) =>
        [
          ...example.code.matchAll(
            /from\s+["']@\/components\/ui\/([^"']+)["']/g,
          ),
        ].map((match) => match[1]),
      ),
    ]),
  ].join(" ");
  const anchors = [
    { id: "preview", title: "Preview" },
    { id: "installation", title: "Installation" },
    { id: "usage", title: "Usage" },
    ...additional.map((example) => ({
      id: `example-${example.id}`,
      title: example.title,
    })),
    { id: "notes", title: "Notes" },
  ];
  const index = componentCatalog.findIndex((entry) => entry.slug === item.slug);
  const previous = componentCatalog[index - 1];
  const next = componentCatalog[index + 1];

  return (
    <div className="article-layout">
      <main id="main" className="docs-article">
        <div className="docs-breadcrumb">
          <Link to="/docs/installation">Docs</Link>
          <span>/</span>
          <Link to="/docs/components">Components</Link>
        </div>
        <div className="article-heading">
          <h1>{item.title}</h1>
          <p>{item.description}</p>
          <a
            className="official-link"
            href={item.href}
            target="_blank"
            rel="noreferrer"
          >
            Official documentation <ExternalLink size={14} />
          </a>
        </div>
        <section id="preview" className="docs-section">
          <h2 className="sr-only">Preview</h2>
          <ExamplePreview example={primary} />
        </section>
        <section id="installation" className="docs-section">
          <h2>Installation</h2>
          <p>
            Add the Markdown UI source to your Tailwind v4, Radix shadcn
            project.
          </p>
          <InstallCommand component={requiredComponents} />
          <p className="section-note">
            Follow the{" "}
            <Link to="/docs/installation">
              one-time theme and root marker setup
            </Link>{" "}
            once. The command installs this page’s editable source and its local
            component dependencies.
          </p>
          {item.slug === "data-table" && (
            <CodeBlock code="pnpm add @tanstack/react-table@8" />
          )}
          {document.setup?.map((step) => (
            <div key={step.title} className="example-setup">
              <h3>{step.title}</h3>
              <p>{step.description}</p>
              <CodeBlock code={step.code} />
            </div>
          ))}
        </section>
        <section id="usage" className="docs-section">
          <h2>Usage</h2>
          <p>
            {document.usage ??
              "Open the Code tab on an example to copy its complete source. Install the components above and follow any setup steps before using the example in your application."}
          </p>
        </section>
        {additional.map((example) => (
          <section
            key={example.id}
            id={`example-${example.id}`}
            className="docs-section"
          >
            <h2>{example.title}</h2>
            <p>{example.description}</p>
            <ExamplePreview example={example} />
          </section>
        ))}
        <section id="notes" className="docs-section">
          <h2>Notes</h2>
          {document.notes?.map((note) => (
            <p key={note}>{note}</p>
          ))}
          <p>
            The preview uses the same editable component source you install.
            Interaction, keyboard navigation, and focus behavior come from the
            official components.
          </p>
          <p>
            State is local to this example. See the{" "}
            <a href={item.href} target="_blank" rel="noreferrer">
              official {item.title} API
            </a>{" "}
            for additional variants and composition patterns.
          </p>
        </section>
        <nav className="previous-next" aria-label="Adjacent components">
          {previous ? (
            <Link to={componentPath(previous.slug)}>
              <small>
                <ArrowLeft size={14} /> Previous
              </small>
              <span>{previous.title}</span>
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link to={componentPath(next.slug)}>
              <small>
                Next <ArrowRight size={14} />
              </small>
              <span>{next.title}</span>
            </Link>
          )}
        </nav>
        <footer className="docs-footer">
          Built with official shadcn/ui components.
          <br />
          Styled as editable plain text.
        </footer>
      </main>
      <TableOfContents anchors={anchors} />
    </div>
  );
}
