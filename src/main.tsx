import {
  StrictMode,
  Suspense,
  useEffect,
  useLayoutEffect,
  useRef,
} from "react";
import { createRoot } from "react-dom/client";
import {
  BrowserRouter,
  Link,
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigationType,
  useParams,
} from "react-router-dom";
import { DocsShell } from "@/components/docs/shell";
import { ComponentPage } from "@/components/docs/component-page";
import { componentCatalog } from "@/lib/catalog";
import { documentPages, missingDocument } from "@/lib/document-pages";
import InstallationPage from "./pages/installation";
import ComponentsPage from "./pages/components";
import ThemesPage from "./pages/themes";
import {
  ThemeProvider,
  initializeTheme,
} from "@/components/docs/theme-provider";
import "./styles/globals.css";

function DocumentNavigation() {
  const location = useLocation();
  const navigationType = useNavigationType();
  const positions = useRef(new Map<string, number>());

  useEffect(() => {
    const pathname = location.pathname.replace(/\/$/, "") || "/";
    const page =
      documentPages.find((entry) => entry.path === pathname) ?? missingDocument;
    document.title = page.title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", page.description);
  }, [location.pathname]);

  useLayoutEffect(() => {
    if (location.hash) {
      document
        .getElementById(decodeURIComponent(location.hash.slice(1)))
        ?.scrollIntoView();
    } else {
      window.scrollTo({
        top:
          navigationType === "POP"
            ? (positions.current.get(location.key) ?? 0)
            : 0,
        behavior: "instant",
      });
    }
    const savedPositions = positions.current;
    return () => {
      savedPositions.set(location.key, window.scrollY);
    };
  }, [location.key, location.hash, navigationType]);

  return null;
}

function MissingPage() {
  return (
    <div className="article-layout">
      <main id="main" className="docs-article">
        <div className="article-heading">
          <h1>Page not found</h1>
          <p>This documentation page does not exist.</p>
        </div>
        <p>
          <Link to="/docs/components">Browse components</Link> or read the{" "}
          <Link to="/docs/installation">installation guide</Link>.
        </p>
      </main>
    </div>
  );
}

function ComponentRoute() {
  const { slug } = useParams();
  const item = componentCatalog.find((entry) => entry.slug === slug);
  return item ? <ComponentPage key={item.slug} item={item} /> : <MissingPage />;
}

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <DocumentNavigation />
      <DocsShell>
        <Suspense
          fallback={
            <main id="main" className="docs-article p-8" role="status">
              Loading example…
            </main>
          }
        >
          <Routes>
            <Route
              path="/"
              element={<Navigate to="/docs/components" replace />}
            />
            <Route
              path="/docs"
              element={<Navigate to="/docs/installation" replace />}
            />
            <Route path="/docs/installation" element={<InstallationPage />} />
            <Route path="/docs/components" element={<ComponentsPage />} />
            <Route path="/docs/themes" element={<ThemesPage />} />
            <Route path="/docs/components/:slug" element={<ComponentRoute />} />
            <Route path="*" element={<MissingPage />} />
          </Routes>
        </Suspense>
      </DocsShell>
    </BrowserRouter>
  );
}

const root = document.getElementById("root");
if (!root) throw new Error("The application root element is missing.");
const initialTheme = initializeTheme();
createRoot(root).render(
  <StrictMode>
    <ThemeProvider initialTheme={initialTheme}>
      <App />
    </ThemeProvider>
  </StrictMode>,
);
