import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import { registryItemSchema, registrySchema } from "shadcn/schema";

const manifest = registrySchema.parse(
  JSON.parse(await readFile("registry.json", "utf8")),
);
const httpManifest = registrySchema.parse(
  JSON.parse(await readFile("registry.http.json", "utf8")),
);
const packageJson = JSON.parse(await readFile("package.json", "utf8"));
const repository = new URL(packageJson.repository.url).pathname
  .slice(1)
  .replace(/\.git$/, "");
assert.equal(manifest.homepage, packageJson.homepage);
assert.deepEqual(
  httpManifest.items.map((item) => item.name),
  manifest.items.map((item) => item.name),
);
const names = new Set(manifest.items.map((item) => item.name));
const sources = (await readdir("src/components/ui"))
  .filter((path) => path.endsWith(".tsx"))
  .map((path) => path.slice(0, -4))
  .sort();
assert.deepEqual(
  manifest.items
    .filter((item) => item.type === "registry:ui")
    .map((item) => item.name)
    .sort(),
  sources,
);
assert.ok(names.has("markdown-ui-theme"));
assert.ok(names.has("utils"));
assert.ok(names.has("use-mobile"));
const themeCss = await readFile(
  "registry/markdown-ui/markdown-ui-theme.css",
  "utf8",
);
assert.doesNotMatch(
  themeCss,
  /\[data-slot=|\[data-sonner-toast\]|\[data-variant/,
);
const origin =
  process.env.REGISTRY_ORIGIN?.replace(/\/$/, "") || "http://localhost:3000";
const base = `${(process.env.BASE_PATH?.trim() || "/").replace(/\/+$/, "")}/`;
for (const item of manifest.items) {
  const httpItem = httpManifest.items.find((entry) => entry.name === item.name);
  assert.ok(httpItem);
  for (const file of item.files ?? []) {
    assert.ok(
      !("content" in file),
      "GitHub items must reference source files.",
    );
    await readFile(file.path, "utf8");
  }
  for (const dependency of item.registryDependencies ?? []) {
    assert.ok(dependency.startsWith(`${repository}/`));
    assert.ok(names.has(dependency.slice(repository.length + 1)));
  }
  const built = registryItemSchema.parse(
    JSON.parse(await readFile(`public/r/${item.name}.json`, "utf8")),
  );
  assert.equal(built.name, item.name);
  assert.equal(built.type, item.type);
  assert.deepEqual(built.dependencies ?? [], item.dependencies ?? []);
  if (
    built.type === "registry:ui" ||
    built.type === "registry:lib" ||
    built.type === "registry:hook"
  ) {
    assert.ok(
      built.files?.every((file) => file.target === undefined),
      `${item.name} must respect consumer aliases.`,
    );
  }
  if (item.name === "markdown-ui-theme") {
    assert.deepEqual(
      built.registryDependencies ?? [],
      [],
      "Theme setup must not install starter components.",
    );
  }
  assert.deepEqual(
    built.registryDependencies ?? [],
    httpItem.registryDependencies ?? [],
  );
  assert.deepEqual(
    built.registryDependencies ?? [],
    (item.registryDependencies ?? []).map(
      (dependency) =>
        `${origin}${base}r/${dependency.slice(repository.length + 1)}.json`,
    ),
  );
  for (const dependency of built.registryDependencies ?? []) {
    const dependencyName = dependency.match(/\/r\/([^/]+)\.json$/)?.[1];
    assert.ok(
      names.has(dependencyName),
      `${item.name} has unknown dependency ${dependency}`,
    );
    assert.equal(dependency, `${origin}${base}r/${dependencyName}.json`);
  }
  for (const file of built.files ?? []) {
    assert.equal(
      file.content,
      await readFile(file.path, "utf8"),
      `Rebuild stale ${file.path}`,
    );
  }
}
const endpoints = (await readdir("public/r"))
  .filter((path) => path.endsWith(".json"))
  .sort();
assert.deepEqual(
  endpoints,
  [...names]
    .map((name) => `${name}.json`)
    .concat("registry.json")
    .sort(),
);
assert.ok(!endpoints.includes("markdown-ui.json"));
console.log(
  `GitHub and HTTP registry schemas, ${sources.length} component sources, dependencies, and endpoints passed.`,
);
