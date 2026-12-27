import { Link } from "react-router-dom";
import { InstallCommand } from "@/components/docs/install-command";
import { componentCatalog, componentPath } from "@/lib/catalog";

export default function ComponentsPage() {
  return (
    <div className="article-layout components-layout">
      <main id="main" className="docs-article">
        <div className="docs-breadcrumb">
          <Link to="/docs/installation">Docs</Link>
          <span>/</span>
          <span>Components</span>
        </div>
        <div className="article-heading">
          <h1>Components</h1>
          <p>
            Markdown UI is a set of {componentCatalog.length} editable React
            components that look like plain text. It is built on shadcn/ui,
            Tailwind CSS v4, and Radix.
          </p>
        </div>
        <section className="docs-section" aria-labelledby="install">
          <h2 id="install">Install the theme</h2>
          <InstallCommand />
          <p className="section-note">
            Then import the stylesheet and add the components you need. The{" "}
            <Link to="/docs/installation">installation guide</Link> has every
            step.
          </p>
        </section>
        <section className="docs-section" aria-labelledby="all-components">
          <h2 id="all-components">All components</h2>
          <ul className="components-grid">
            {componentCatalog.map((item) => (
              <li key={item.slug}>
                <Link to={componentPath(item.slug)}>{item.title}</Link>
              </li>
            ))}
          </ul>
        </section>
        <footer className="docs-footer">
          Markdown UI is available under the MIT License.
        </footer>
      </main>
    </div>
  );
}
