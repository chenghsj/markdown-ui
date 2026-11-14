import {
  createContext,
  useContext,
  useLayoutEffect,
  useState,
  type ReactNode,
} from "react";
import {
  defaultPalette,
  initializeDocumentTheme,
  themePalettes,
  type Appearance,
  type ThemePalette,
} from "@/lib/theme-palettes";

type Theme = { appearance: Appearance; palette: ThemePalette };
type ThemeContextValue = Theme & {
  setAppearance: (appearance: Appearance) => void;
  setPalette: (palette: ThemePalette) => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

function applyTheme({ appearance, palette }: Theme) {
  const root = document.documentElement;
  root.classList.toggle("dark", appearance === "dark");
  root.dataset.palette = palette.id;
  for (const [property, value] of Object.entries(palette[appearance])) {
    if (palette.id === defaultPalette.id) root.style.removeProperty(property);
    else root.style.setProperty(property, value);
  }
}

export function initializeTheme(): Theme {
  return initializeDocumentTheme(themePalettes);
}

export function ThemeProvider({
  children,
  initialTheme,
}: {
  children: ReactNode;
  initialTheme: Theme;
}) {
  const [theme, setTheme] = useState(initialTheme);
  useLayoutEffect(() => {
    applyTheme(theme);
    try {
      localStorage.setItem("markdown-ui-theme", theme.appearance);
      localStorage.setItem("markdown-ui-palette", theme.palette.id);
    } catch {}
  }, [theme]);
  return (
    <ThemeContext.Provider
      value={{
        ...theme,
        setAppearance: (appearance) =>
          setTheme((current) => ({ ...current, appearance })),
        setPalette: (palette) =>
          setTheme((current) => ({ ...current, palette })),
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const theme = useContext(ThemeContext);
  if (!theme) throw new Error("useTheme must be used inside ThemeProvider.");
  return theme;
}
