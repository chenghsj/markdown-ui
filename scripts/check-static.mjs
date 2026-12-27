import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { registrySchema } from "shadcn/schema";
import ts from "typescript";

const filesUnder = async (directory) => {
  const entries = await readdir(directory, { withFileTypes: true });
  const children = await Promise.all(
    entries.map((entry) => {
      const path = `${directory}/${entry.name}`;
      return entry.isDirectory() ? filesUnder(path) : [path];
    }),
  );
  return children.flat();
};

const rootFiles = await readdir(".");
for (const obsolete of [
  "app",
  ".next",
  "next.config.ts",
  "next.config.js",
  "next.config.mjs",
  "next-env.d.ts",
]) {
  assert.ok(
    !rootFiles.includes(obsolete),
    `Remove the obsolete framework artifact ${obsolete}.`,
  );
}
const manifest = JSON.parse(await readFile("package.json", "utf8"));
for (const name of Object.keys({
  ...manifest.dependencies,
  ...manifest.devDependencies,
})) {
  assert.ok(
    !/^(next|next-themes|eslint-config-next|@next\/.*)$/.test(name),
    `Remove the obsolete dependency ${name}.`,
  );
}
for (const file of await filesUnder("src")) {
  if (!/\.[cm]?[jt]sx?$/.test(file)) continue;
  const source = await readFile(file, "utf8");
  assert.ok(
    !/["'](?:next(?:\/[^"']*)?|next-themes)["']/.test(source),
    `Unexpected framework import in ${file}.`,
  );
  assert.ok(
    !/^\s*["']use (?:client|server)["'];?/m.test(source),
    `Unnecessary server-component directive in ${file}.`,
  );
}
assert.ok(
  (await readFile("index.html", "utf8")).includes('src="/src/main.tsx"'),
);

const indexHtml = await readFile("dist/index.html", "utf8");
const entryScript = indexHtml.match(/<script[^>]+src="([^"]+)"/);
assert.ok(entryScript, "Missing built application entry script.");
const baseMatch = entryScript[1].match(/^(\/(?:[^/]+\/)*)assets\/[^/]+\.js$/);
assert.ok(
  baseMatch,
  "The application entry must use an absolute deployment base path.",
);
const publicBase = baseMatch[1];
const deployedAssetPath = (url, sourceFile) => {
  if (!url.startsWith("/")) return resolve(dirname(sourceFile), url);
  assert.ok(
    url.startsWith(publicBase),
    `Asset ${url} does not use deployment base ${publicBase}.`,
  );
  return resolve("dist", url.slice(publicBase.length));
};
const assertHtmlAssets = async (html, sourceFile) => {
  for (const [, url] of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
    if (!/\.(?:js|css|svg|png)$/.test(url)) continue;
    assert.ok(
      (await readFile(deployedAssetPath(url, sourceFile))).length > 0,
      `Missing asset ${url} referenced by ${sourceFile}.`,
    );
  }
};
await assertHtmlAssets(indexHtml, "dist/index.html");

const catalogueSource = ts.transpileModule(
  await readFile("src/lib/catalog.ts", "utf8"),
  {
    compilerOptions: {
      target: ts.ScriptTarget.ES2022,
      module: ts.ModuleKind.ESNext,
    },
  },
).outputText;
const { componentCatalog } = await import(
  `data:text/javascript;base64,${Buffer.from(catalogueSource).toString("base64")}`
);
for (const item of componentCatalog) {
  const html = await readFile(
    `dist/docs/components/${item.slug}/index.html`,
    "utf8",
  );
  assert.ok(
    html.includes(`<title>${item.title} · Markdown UI</title>`),
    `Missing metadata for ${item.slug}.`,
  );
  await assertHtmlAssets(html, `dist/docs/components/${item.slug}/index.html`);
}
for (const path of [
  "dist/index.html",
  "dist/docs/index.html",
  "dist/docs/installation/index.html",
  "dist/docs/components/index.html",
  "dist/docs/themes/index.html",
  "dist/404.html",
  "dist/r/markdown-ui-theme.json",
]) {
  assert.ok(
    (await readFile(path)).length > 0,
    `Missing static output ${path}.`,
  );
}
for (const path of ["dist/index.html", "dist/docs/components/index.html"]) {
  const html = await readFile(path, "utf8");
  assert.ok(
    html.includes("<title>Components · Markdown UI</title>"),
    `Missing components overview metadata in ${path}.`,
  );
  await assertHtmlAssets(html, path);
}
const themesHtml = await readFile("dist/docs/themes/index.html", "utf8");
assert.ok(
  themesHtml.includes("<title>Themes · Markdown UI</title>"),
  "Missing themes metadata.",
);
await assertHtmlAssets(themesHtml, "dist/docs/themes/index.html");
assert.ok(
  (await readdir("dist")).includes(".nojekyll"),
  "The Pages artifact must disable Jekyll processing.",
);
const publishedRegistry = registrySchema.parse(
  JSON.parse(await readFile("dist/r/registry.json", "utf8")),
);
const registryOrigin =
  process.env.REGISTRY_ORIGIN?.replace(/\/$/, "") || "http://localhost:3000";
assert.equal(
  publishedRegistry.homepage,
  `${registryOrigin}${publicBase}`,
  "Published registry homepage must match the deployment origin and base path.",
);
const assets = await filesUnder("dist/assets");
assert.ok(
  assets.some((path) => path.endsWith(".woff2")),
  "The static output must contain local fonts.",
);
for (const file of assets.filter((path) => path.endsWith(".css"))) {
  const css = await readFile(file, "utf8");
  for (const [, rawUrl] of css.matchAll(/url\(([^)]+)\)/g)) {
    const url = rawUrl.replace(/^["']|["']$/g, "");
    if (/^(data:|https?:|#)/.test(url)) continue;
    const path = deployedAssetPath(url, file);
    assert.ok(
      (await readFile(path)).length > 0,
      `Missing asset ${url} referenced by ${file}.`,
    );
  }
}
console.log(
  `Static checks passed for ${componentCatalog.length} component routes at ${publicBase}, entry pages, registry, local assets, and framework cleanup.`,
);
