import { Link } from "react-router-dom";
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
            Browse all {componentCatalog.length} components in Markdown UI. Each
            component includes a live preview, installation instructions, and a
            usage example.
          </p>
        </div>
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
