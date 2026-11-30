import { Link } from "react-router-dom";
import { InstallCommand } from "@/components/docs/install-command";
import { CodeBlock } from "@/components/docs/code-block";

export default function InstallationPage() {
  return (
    <div className="article-layout">
      <main id="main" className="docs-article">
        <div className="docs-breadcrumb">
          <span>Docs</span>
          <span>/</span>
          <span>Getting started</span>
        </div>
        <div className="article-heading">
          <h1>Installation</h1>
          <p>Editable Markdown UI components for Tailwind v4 and Radix.</p>
        </div>
        <section id="requirements" className="docs-section">
          <h2>Requirements</h2>
          <p>
            Start with an initialized shadcn project using Tailwind v4 and Radix
            components. The theme applies to the full document, including
            portaled dialogs and menus.
          </p>
          <p>
            New to shadcn/ui? Follow the{" "}
            <a
              href="https://ui.shadcn.com/docs/installation"
              target="_blank"
              rel="noreferrer"
            >
              official installation guide
            </a>{" "}
            first.
          </p>
        </section>
        <section id="install" className="docs-section">
          <h2>1. Install the theme once</h2>
          <p>
            Run the official CLI from your project. It reads the registry and
            component source directly from the public GitHub repository.
          </p>
          <InstallCommand />
          <p>
            This installs theme tokens, document defaults, and IBM Plex Mono. It
            does not install components.
          </p>
        </section>
        <section id="stylesheet" className="docs-section">
          <h2>2. Import the stylesheet</h2>
          <p>
            Import it after Tailwind in your global CSS. For{" "}
            <code>src/index.css</code> use:
          </p>
          <CodeBlock
            code={
              '@import "tailwindcss";\n@import "../styles/markdown-ui-theme.css";'
            }
          />
          <p>
            For <code>src/styles/globals.css</code>, use{" "}
            <code>../../styles/markdown-ui-theme.css</code>. The stylesheet
            declares the Tailwind v4 color mappings, chart tokens, and sidebar
            tokens used by the components.
          </p>
        </section>
        <section id="activate" className="docs-section">
          <h2>3. Activate the theme</h2>
          <p>
            Add the marker to the root HTML element. Your theme switch can add
            or remove <code>dark</code> on the same element.
          </p>
          <CodeBlock
            code={
              '<html lang="en" data-markdown-ui>\n  <body>\n    <div id="root"></div>\n  </body>\n</html>\n\n<!-- Dark theme -->\n<html lang="en" data-markdown-ui class="dark">'
            }
          />
        </section>
        <section id="components" className="docs-section">
          <h2>4. Add components as needed</h2>
          <p>
            Each component page installs the Markdown UI source and its local
            dependencies. Import from the standard component path.
          </p>
          <CodeBlock
            code={
              'import { Button } from "@/components/ui/button";\n\nexport function SaveButton() {\n  return <Button variant="outline">Save changes</Button>;\n}'
            }
          />
          <InstallCommand component="button" />
        </section>
        <section id="customize" className="docs-section">
          <h2>Make it yours</h2>
          <p>
            Edit <code>styles/markdown-ui-theme.css</code> for shared tokens,
            and edit each installed component source for its own appearance. Use
            the same root marker so portaled content inherits the style.
          </p>
          <p>
            Every component in the catalogue includes a working local preview,
            its installation command, and a complete usage example.
          </p>
          <p>
            Components use Radix primitives and the full-document root marker.
          </p>
          <Link to="/docs/components">Explore components →</Link>
        </section>
        <footer className="docs-footer">
          Markdown UI is available under the MIT License.
        </footer>
      </main>
      <aside className="docs-toc">
        <p>On this page</p>
        <nav aria-label="On this page">
          {[
            ["requirements", "Requirements"],
            ["install", "Install the theme"],
            ["stylesheet", "Stylesheet"],
            ["activate", "Activate the theme"],
            ["components", "Add components"],
            ["customize", "Customize"],
          ].map(([id, label]) => (
            <a href={`#${id}`} key={id}>
              {label}
            </a>
          ))}
        </nav>
      </aside>
    </div>
  );
}
