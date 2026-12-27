import { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useLocation } from "react-router-dom";
import { Github, Menu, Moon, Search, Sun } from "lucide-react";
import { componentCatalog, componentPath } from "@/lib/catalog";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Toaster } from "@/components/ui/toast";
import { useTheme } from "@/components/docs/theme-provider";

function CatalogNavigation({ onNavigate }: { onNavigate?: () => void }) {
  const { pathname: currentPathname } = useLocation();
  const pathname = currentPathname.replace(/\/$/, "") || "/";
  return (
    <nav aria-label="Documentation">
      <p className="nav-heading">Getting started</p>
      <Link
        to="/docs/installation"
        aria-current={pathname === "/docs/installation" ? "page" : undefined}
        onClick={onNavigate}
      >
        Installation
      </Link>
      <Link
        to="/docs/components"
        aria-current={pathname === "/docs/components" ? "page" : undefined}
        onClick={onNavigate}
      >
        Components
      </Link>
      <Link
        to="/docs/themes"
        aria-current={pathname === "/docs/themes" ? "page" : undefined}
        onClick={onNavigate}
      >
        Themes
      </Link>
      <p className="nav-heading">
        Components <span>{componentCatalog.length}</span>
      </p>
      {componentCatalog.map((item) => (
        <Link
          key={item.slug}
          to={componentPath(item.slug)}
          aria-current={
            pathname === componentPath(item.slug) ? "page" : undefined
          }
          onClick={onNavigate}
        >
          {item.title}
        </Link>
      ))}
    </nav>
  );
}

function CatalogueSearch() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const results = componentCatalog.filter((item) =>
    `${item.title} ${item.description}`
      .toLowerCase()
      .includes(query.toLowerCase()),
  );
  const selectedSlug = results[index]?.slug;
  useEffect(() => {
    if (open && selectedSlug)
      document
        .getElementById(`search-result-${selectedSlug}`)
        ?.scrollIntoView({ block: "nearest" });
  }, [open, selectedSlug]);
  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key === "k") {
        event.preventDefault();
        setOpen((current) => !current);
      }
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, []);
  return (
    <Dialog
      open={open}
      onOpenChange={(value) => {
        setOpen(value);
        setQuery("");
        setIndex(0);
      }}
    >
      <DialogTrigger asChild>
        <button className="search-trigger" aria-label="Search documentation">
          <Search aria-hidden="true" size={15} />
          <span>Search documentation...</span>
          <kbd>⌘ K</kbd>
        </button>
      </DialogTrigger>
      <DialogContent
        className="search-dialog"
        onOpenAutoFocus={(event) => {
          event.preventDefault();
          input.current?.focus();
        }}
      >
        <DialogTitle>Search documentation</DialogTitle>
        <DialogDescription>
          Find a component. Use ↑/↓ or Ctrl+N/P to choose a result.
        </DialogDescription>
        <Input
          ref={input}
          aria-label="Search components"
          placeholder="Type a component name..."
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setIndex(0);
          }}
          onKeyDown={(event) => {
            if (event.nativeEvent.isComposing) return;
            const controlKey =
              event.ctrlKey &&
              !event.metaKey &&
              !event.altKey &&
              !event.shiftKey;
            if (
              event.key === "ArrowDown" ||
              (controlKey && event.key.toLowerCase() === "n")
            ) {
              event.preventDefault();
              setIndex((current) =>
                Math.max(0, Math.min(current + 1, results.length - 1)),
              );
            }
            if (
              event.key === "ArrowUp" ||
              (controlKey && event.key.toLowerCase() === "p")
            ) {
              event.preventDefault();
              setIndex((current) => Math.max(current - 1, 0));
            }
            if (event.key === "Enter" && results[index]) {
              event.preventDefault();
              document
                .getElementById(`search-result-${results[index].slug}`)
                ?.click();
            }
          }}
          role="combobox"
          aria-expanded={open}
          aria-autocomplete="list"
          aria-controls="search-results"
          aria-activedescendant={
            results[index] ? `search-result-${results[index].slug}` : undefined
          }
        />
        <div
          id="search-results"
          role="listbox"
          aria-label="Matching components"
          className="search-results"
        >
          {results.length ? (
            results.map((item, resultIndex) => (
              <Link
                role="option"
                aria-selected={resultIndex === index}
                id={`search-result-${item.slug}`}
                className={resultIndex === index ? "search-selected" : ""}
                to={componentPath(item.slug)}
                key={item.slug}
                onMouseMove={() => setIndex(resultIndex)}
                onClick={() => setOpen(false)}
              >
                <span>{item.title}</span>
                <small>{item.description}</small>
              </Link>
            ))
          ) : (
            <p className="search-empty">
              No components match “{query}”. Try a shorter name.
            </p>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function DocsShell({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { appearance, setAppearance } = useTheme();
  const dark = appearance === "dark";
  const toggleTheme = () => setAppearance(dark ? "light" : "dark");
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <header className="docs-header">
        <div className="header-inner">
          <Dialog open={menuOpen} onOpenChange={setMenuOpen}>
            <DialogTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="mobile-menu"
                aria-label="Open navigation"
              >
                <Menu />
              </Button>
            </DialogTrigger>
            <DialogContent className="mobile-navigation">
              <DialogTitle>Markdown UI</DialogTitle>
              <DialogDescription>
                Documentation and component catalogue.
              </DialogDescription>
              <CatalogNavigation onNavigate={() => setMenuOpen(false)} />
            </DialogContent>
          </Dialog>
          <Link className="wordmark" to="/docs/components">
            <span aria-hidden="true">[m]</span>
            <span>Markdown UI</span>
          </Link>
          <nav className="header-links" aria-label="Main">
            <NavLink to="/docs/installation">Docs</NavLink>
            <NavLink to="/docs/components">Components</NavLink>
            <NavLink to="/docs/themes">Themes</NavLink>
          </nav>
          <div className="header-actions">
            <CatalogueSearch />
            <Button asChild variant="ghost" size="icon">
              <a
                href="https://github.com/chenghsj/markdown-ui"
                target="_blank"
                rel="noreferrer"
                aria-label="Markdown UI on GitHub"
              >
                <Github />
              </a>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              aria-label={dark ? "Use light theme" : "Use dark theme"}
              onClick={toggleTheme}
            >
              {dark ? <Sun /> : <Moon />}
            </Button>
          </div>
        </div>
      </header>
      <div className="docs-layout">
        <aside className="docs-sidebar">
          <CatalogNavigation />
        </aside>
        <div className="docs-content">{children}</div>
      </div>
      <Toaster theme={dark ? "dark" : "light"} />
    </>
  );
}
