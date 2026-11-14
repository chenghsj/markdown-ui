import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, type Plugin } from "vite";
import { registrySchema } from "shadcn/schema";
import { documentPages, missingDocument } from "./src/lib/document-pages.ts";

import {
  initializeDocumentTheme,
  themePalettes,
} from "./src/lib/theme-palettes.ts";

const projectRoot = dirname(fileURLToPath(import.meta.url));
const configuredBase = process.env.BASE_PATH?.trim() || "/";
if (
  !configuredBase.startsWith("/") ||
  configuredBase.startsWith("//") ||
  /[?#\\]/.test(configuredBase) ||
  configuredBase
    .split("/")
    .some((segment) => segment === "." || segment === "..")
) {
  throw new Error(
    "BASE_PATH must be an absolute URL pathname, such as /markdown-ui/.",
  );
}
const base = `${configuredBase.replace(/\/+$/, "")}/`;
const escapeHtml = (value: string) =>
  value.replace(
    /[&<>"']/g,
    (character) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        character
      ] ?? character,
  );

function themeBootstrap(): Plugin {
  return {
    name: "markdown-ui-theme-bootstrap",
    transformIndexHtml() {
      return [
        {
          tag: "script",
          children: `(${initializeDocumentTheme.toString()})(${JSON.stringify(themePalettes)});`,
          injectTo: "head-prepend",
        },
      ];
    },
  };
}

function staticDocuments(): Plugin {
  let outputDirectory = "";
  return {
    name: "markdown-ui-static-documents",
    apply: "build",
    configResolved(config) {
      outputDirectory = resolve(config.root, config.build.outDir);
    },
    async writeBundle() {
      const shell = await readFile(
        resolve(outputDirectory, "index.html"),
        "utf8",
      );
      const render = (page: { title: string; description: string }) =>
        shell
          .replace(
            /<title>.*?<\/title>/,
            `<title>${escapeHtml(page.title)}</title>`,
          )
          .replace(
            /<meta name="description" content="[^"]*"\s*\/>/,
            `<meta name="description" content="${escapeHtml(page.description)}" />`,
          );
      for (const page of documentPages) {
        const target = resolve(outputDirectory, `.${page.path}`, "index.html");
        await mkdir(dirname(target), { recursive: true });
        await writeFile(target, render(page));
      }
      await writeFile(
        resolve(outputDirectory, "404.html"),
        render(missingDocument),
      );
      const registryPath = resolve(outputDirectory, "r/registry.json");
      const registryIndex = registrySchema.parse(
        JSON.parse(await readFile(registryPath, "utf8")),
      );
      await writeFile(
        registryPath,
        `${JSON.stringify({ ...registryIndex, homepage: undefined }, null, 2)}\n`,
      );
    },
  };
}

export default defineConfig({
  base,
  plugins: [react(), tailwindcss(), themeBootstrap(), staticDocuments()],
  resolve: { alias: { "@": resolve(projectRoot, "src") } },
  server: { port: 3000, host: "127.0.0.1" },
  preview: { port: 3000, host: "127.0.0.1" },
});
