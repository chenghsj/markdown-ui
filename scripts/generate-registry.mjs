import { readFile, readdir, writeFile } from "node:fs/promises";
import { basename, extname } from "node:path";
import assert from "node:assert/strict";
import { registrySchema } from "shadcn/schema";

const origin =
  process.env.REGISTRY_ORIGIN?.replace(/\/$/, "") || "http://localhost:3000";
const rawBase = process.env.BASE_PATH?.trim() || "/";
if (
  !/^\/(?!\/)/.test(rawBase) ||
  /[?#\\]/.test(rawBase) ||
  rawBase.split("/").some((part) => part === "." || part === "..")
) {
  throw new Error("BASE_PATH must be an absolute URL pathname.");
}
const base = `${rawBase.replace(/\/+$/, "")}/`;
const packageJson = JSON.parse(await readFile("package.json", "utf8"));
const repository = new URL(packageJson.repository.url).pathname
  .slice(1)
  .replace(/\.git$/, "");
const address = (name) => `${repository}/${name}`;
const sourcePaths = (await readdir("src/components/ui"))
  .filter((path) => extname(path) === ".tsx")
  .map((path) => `src/components/ui/${path}`)
  .sort();
const componentNames = new Set(
  sourcePaths.map((path) => basename(path, ".tsx")),
);
const items = [
  {
    name: "markdown-ui-theme",
    type: "registry:style",
    title: "Markdown UI theme",
    description:
      "One-time tokens and document defaults for Markdown UI components.",
    dependencies: [
      "@fontsource/ibm-plex-mono@5.3.0",
      `tw-animate-css@${packageJson.dependencies["tw-animate-css"]}`,
    ],
    files: [
      {
        path: "registry/markdown-ui/markdown-ui-theme.css",
        type: "registry:file",
        target: "~/styles/markdown-ui-theme.css",
      },
    ],
  },
];
const importPattern =
  /(?:import|export)\s+(?:[^;]*?\sfrom\s*)?["']([^"']+)["']/g;
for (const path of sourcePaths) {
  const name = basename(path, ".tsx");
  const source = await readFile(path, "utf8");
  const local = new Set();
  const packages = new Set();
  for (const [, specifier] of source.matchAll(importPattern)) {
    if (specifier.startsWith("@/components/ui/")) {
      const dependency = specifier.slice("@/components/ui/".length);
      if (!componentNames.has(dependency))
        throw new Error(`${name} imports missing component ${dependency}`);
      if (dependency !== name) local.add(dependency);
    } else if (specifier === "@/hooks/use-mobile") {
      local.add("use-mobile");
    } else if (specifier === "@/lib/utils") {
      local.add("utils");
    } else if (
      specifier !== "react" &&
      specifier !== "react-dom" &&
      !specifier.startsWith(".")
    ) {
      const packageName = specifier.startsWith("@")
        ? specifier.split("/").slice(0, 2).join("/")
        : specifier.split("/")[0];
      if (!packageJson.dependencies[packageName])
        throw new Error(`${name} imports unlisted package ${packageName}`);
      packages.add(`${packageName}@${packageJson.dependencies[packageName]}`);
    }
  }
  items.push({
    name,
    type: "registry:ui",
    title: name
      .split("-")
      .map((part) => part[0].toUpperCase() + part.slice(1))
      .join(" "),
    registryDependencies: [...local].sort().map(address),
    dependencies: [...packages].sort(),
    files: [{ path, type: "registry:ui" }],
  });
}
for (const [name, path, type] of [
  ["utils", "src/lib/utils.ts", "registry:lib"],
  ["use-mobile", "src/hooks/use-mobile.ts", "registry:hook"],
]) {
  const source = await readFile(path, "utf8");
  const packages = [...source.matchAll(importPattern)]
    .map(([, specifier]) => specifier)
    .filter((specifier) => specifier !== "react" && specifier !== "react-dom")
    .map((specifier) => `${specifier}@${packageJson.dependencies[specifier]}`);
  items.push({
    name,
    type,
    title: name,
    dependencies: packages,
    files: [{ path, type }],
  });
}
const manifest = registrySchema.parse({
  $schema: "https://ui.shadcn.com/schema/registry.json",
  name: "markdown-ui",
  items,
  homepage: packageJson.homepage,
});
const source = `${JSON.stringify(manifest, null, 2)}\n`;
if (process.argv.includes("--check")) {
  assert.equal(
    await readFile("registry.json", "utf8"),
    source,
    "GitHub registry is stale. Run pnpm registry:build and commit registry.json.",
  );
  console.log(`GitHub source registry is up to date: ${items.length} entries.`);
} else {
  await writeFile("registry.json", source);
  const httpManifest = {
    ...manifest,
    homepage: origin + base,
    items: manifest.items.map((item) => ({
      ...item,
      ...(item.registryDependencies && {
        registryDependencies: item.registryDependencies.map((dependency) => {
          assert.ok(dependency.startsWith(`${repository}/`));
          return `${origin}${base}r/${dependency.slice(repository.length + 1)}.json`;
        }),
      }),
    })),
  };
  await writeFile(
    "registry.http.json",
    `${JSON.stringify(registrySchema.parse(httpManifest), null, 2)}\n`,
  );
  console.log(
    `Generated ${items.length} GitHub registry entries and HTTP endpoints for ${origin}${base}`,
  );
}
