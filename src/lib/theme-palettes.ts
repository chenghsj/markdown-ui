export type Appearance = "light" | "dark";

const originalLight = {
  "--markdown-primary": "#3f3f3f",
  "--markdown-soft": "#606060",
  "--markdown-text": "#454545",
  "--markdown-comment": "#6f6f6f",
  "--markdown-surface": "#f8f8f6",
  "--markdown-dim": "#d1d1ce",
  "--background": "#f4f4f2",
  "--secondary": "#e9e9e6",
  "--destructive": "#c81e1e",
  "--chart-1": "#606060",
  "--chart-2": "#858582",
  "--chart-3": "#a5a5a0",
  "--chart-4": "#bcbcb5",
  "--chart-5": "#d1d1c8",
};

type PaletteTokens = Record<keyof typeof originalLight, string>;
const originalDark: PaletteTokens = {
  "--markdown-primary": "#d6d6d6",
  "--markdown-soft": "#b8b8b8",
  "--markdown-text": "#cecece",
  "--markdown-comment": "#a5a5a5",
  "--markdown-surface": "#323232",
  "--markdown-dim": "#4f4f4f",
  "--background": "#2b2b2b",
  "--secondary": "#3b3b3b",
  "--destructive": "#ff6b6b",
  "--chart-1": "#cecece",
  "--chart-2": "#ababab",
  "--chart-3": "#909090",
  "--chart-4": "#757575",
  "--chart-5": "#5f5f5f",
};

type Palette = {
  id: string;
  name: string;
  description: string;
  light: PaletteTokens;
  dark: PaletteTokens;
};

export const themePalettes = [
  {
    id: "original",
    name: "Original",
    description: "Quiet, neutral grays.",
    light: originalLight,
    dark: originalDark,
  },
  {
    id: "paper",
    name: "Paper",
    description: "Warm ink on soft paper.",
    light: {
      "--markdown-primary": "#574638",
      "--markdown-soft": "#68594a",
      "--markdown-text": "#4f463b",
      "--markdown-comment": "#756958",
      "--markdown-surface": "#fcf7ed",
      "--markdown-dim": "#d6c9b5",
      "--background": "#f6efe1",
      "--secondary": "#eae0ce",
      "--destructive": "#b02d22",
      "--chart-1": "#68513a",
      "--chart-2": "#8b704b",
      "--chart-3": "#a88b62",
      "--chart-4": "#bda783",
      "--chart-5": "#d2c4a8",
    },
    dark: {
      "--markdown-primary": "#e8d4b5",
      "--markdown-soft": "#cbbb9f",
      "--markdown-text": "#dfd3bf",
      "--markdown-comment": "#b6a88f",
      "--markdown-surface": "#322d25",
      "--markdown-dim": "#554b3d",
      "--background": "#26221c",
      "--secondary": "#3e372c",
      "--destructive": "#ff9383",
      "--chart-1": "#e8d4b5",
      "--chart-2": "#cbb48d",
      "--chart-3": "#af946c",
      "--chart-4": "#8b7655",
      "--chart-5": "#6b5c44",
    },
  },
  {
    id: "forest",
    name: "Forest",
    description: "Deep greens, a softer pace.",
    light: {
      "--markdown-primary": "#285440",
      "--markdown-soft": "#47614e",
      "--markdown-text": "#354d3e",
      "--markdown-comment": "#5e715f",
      "--markdown-surface": "#f6faf3",
      "--markdown-dim": "#c4d2c0",
      "--background": "#eff5eb",
      "--secondary": "#e0eadb",
      "--destructive": "#b52e30",
      "--chart-1": "#285440",
      "--chart-2": "#487758",
      "--chart-3": "#71916a",
      "--chart-4": "#94ac86",
      "--chart-5": "#b7c7a5",
    },
    dark: {
      "--markdown-primary": "#b7d9a8",
      "--markdown-soft": "#afc5aa",
      "--markdown-text": "#d1dfca",
      "--markdown-comment": "#9fb198",
      "--markdown-surface": "#27372c",
      "--markdown-dim": "#465d48",
      "--background": "#1d2a22",
      "--secondary": "#324737",
      "--destructive": "#ff9793",
      "--chart-1": "#b7d9a8",
      "--chart-2": "#95bd86",
      "--chart-3": "#78a170",
      "--chart-4": "#5f8059",
      "--chart-5": "#486443",
    },
  },
  {
    id: "ocean",
    name: "Ocean",
    description: "Cool blues with clear contrast.",
    light: {
      "--markdown-primary": "#245779",
      "--markdown-soft": "#42657d",
      "--markdown-text": "#344f63",
      "--markdown-comment": "#5c7182",
      "--markdown-surface": "#f5fafc",
      "--markdown-dim": "#c2d3de",
      "--background": "#edf5f9",
      "--secondary": "#dceaf2",
      "--destructive": "#ba303a",
      "--chart-1": "#245779",
      "--chart-2": "#367e9c",
      "--chart-3": "#5c9fb4",
      "--chart-4": "#88bac8",
      "--chart-5": "#afd3dc",
    },
    dark: {
      "--markdown-primary": "#9bd0ed",
      "--markdown-soft": "#a6c4d6",
      "--markdown-text": "#c9dce7",
      "--markdown-comment": "#97afbf",
      "--markdown-surface": "#243746",
      "--markdown-dim": "#425e71",
      "--background": "#1b2b38",
      "--secondary": "#2d4558",
      "--destructive": "#ff96a0",
      "--chart-1": "#9bd0ed",
      "--chart-2": "#74b3d1",
      "--chart-3": "#5394b3",
      "--chart-4": "#40758f",
      "--chart-5": "#335b71",
    },
  },
  {
    id: "amber",
    name: "Amber",
    description: "Golden warmth, grounded in ink.",
    light: {
      "--markdown-primary": "#78500b",
      "--markdown-soft": "#79613c",
      "--markdown-text": "#5f4b2d",
      "--markdown-comment": "#7b6b50",
      "--markdown-surface": "#fffaed",
      "--markdown-dim": "#decda9",
      "--background": "#fbf3df",
      "--secondary": "#f0e3c4",
      "--destructive": "#b02d22",
      "--chart-1": "#78500b",
      "--chart-2": "#a97415",
      "--chart-3": "#c79738",
      "--chart-4": "#d9b76a",
      "--chart-5": "#e7d09b",
    },
    dark: {
      "--markdown-primary": "#f0ca7c",
      "--markdown-soft": "#d1bb91",
      "--markdown-text": "#e6d8bd",
      "--markdown-comment": "#bca983",
      "--markdown-surface": "#383020",
      "--markdown-dim": "#5e4f31",
      "--background": "#2b251a",
      "--secondary": "#483c26",
      "--destructive": "#ff9685",
      "--chart-1": "#f0ca7c",
      "--chart-2": "#d5ad56",
      "--chart-3": "#b58d3c",
      "--chart-4": "#90702f",
      "--chart-5": "#705728",
    },
  },
  {
    id: "violet",
    name: "Violet",
    description: "Muted plum with a little character.",
    light: {
      "--markdown-primary": "#65467e",
      "--markdown-soft": "#705e80",
      "--markdown-text": "#554560",
      "--markdown-comment": "#796a85",
      "--markdown-surface": "#fcf8fe",
      "--markdown-dim": "#d7c9df",
      "--background": "#f5eff8",
      "--secondary": "#e9deef",
      "--destructive": "#b62d49",
      "--chart-1": "#65467e",
      "--chart-2": "#8b65a2",
      "--chart-3": "#aa8aba",
      "--chart-4": "#c0a9cc",
      "--chart-5": "#d5c6dd",
    },
    dark: {
      "--markdown-primary": "#d9b8ee",
      "--markdown-soft": "#c7b3d3",
      "--markdown-text": "#e0d2e9",
      "--markdown-comment": "#b7a3c3",
      "--markdown-surface": "#352a3e",
      "--markdown-dim": "#5c466b",
      "--background": "#292130",
      "--secondary": "#44344f",
      "--destructive": "#ff94ad",
      "--chart-1": "#d9b8ee",
      "--chart-2": "#bd93d6",
      "--chart-3": "#9c74b7",
      "--chart-4": "#7e5897",
      "--chart-5": "#614475",
    },
  },
] satisfies Palette[];

export type ThemePalette = (typeof themePalettes)[number];
export type PaletteId = ThemePalette["id"];
export const defaultPalette = themePalettes[0];

export function findPalette(value: string | null): ThemePalette {
  return (
    themePalettes.find((palette) => palette.id === value) ?? defaultPalette
  );
}

export function paletteCss(palette: ThemePalette): string {
  return (["light", "dark"] satisfies Appearance[])
    .map((appearance) => {
      const selector = `html[data-markdown-ui]${appearance === "dark" ? ".dark" : ""}`;
      const declarations = Object.entries(palette[appearance])
        .map(([property, value]) => `  ${property}: ${value};`)
        .join("\n");
      return `${selector} {\n${declarations}\n}`;
    })
    .join("\n\n");
}

export function initializeDocumentTheme(palettes: readonly ThemePalette[]) {
  let savedAppearance: string | null = null;
  let savedPalette: string | null = null;
  try {
    savedAppearance = localStorage.getItem("markdown-ui-theme");
    savedPalette = localStorage.getItem("markdown-ui-palette");
  } catch {}
  const appearance: Appearance =
    savedAppearance === "light" || savedAppearance === "dark"
      ? savedAppearance
      : window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
  const palette =
    palettes.find((entry) => entry.id === savedPalette) ?? palettes[0];
  const root = document.documentElement;
  root.classList.toggle("dark", appearance === "dark");
  root.dataset.palette = palette.id;
  for (const [property, value] of Object.entries(palette[appearance])) {
    if (palette.id === palettes[0].id) root.style.removeProperty(property);
    else root.style.setProperty(property, value);
  }
  return { appearance, palette };
}
