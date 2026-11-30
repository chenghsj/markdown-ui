# Markdown UI

Editable React components with a Markdown-inspired style, built on [shadcn/ui](https://ui.shadcn.com), Radix primitives, and Tailwind CSS v4. IBM Plex Mono, a 24px rhythm, bracketed buttons, text switches, and light and dark themes.

[Documentation](https://chenghsj.github.io/markdown-ui/) · [Components](https://chenghsj.github.io/markdown-ui/docs/components/) · [Themes](https://chenghsj.github.io/markdown-ui/docs/themes/) · [Installation](https://chenghsj.github.io/markdown-ui/docs/installation/)

## Features

- Install individual components directly from GitHub as editable source with the official shadcn CLI.
- Share fonts, semantic tokens, and document defaults through a single theme stylesheet.
- Preview components, copy usage examples, and explore color palettes in the documentation.
- Apply light and dark themes across the document, including dialogs, menus, and popovers rendered in portals.
- Host the documentation and registry together as a static site.

## Install

Start with a React project configured for **shadcn/ui, Tailwind CSS v4, and Radix components**. See the [shadcn installation guide](https://ui.shadcn.com/docs/installation) to set up a project.

### 1. Add the shared theme

Run this from the project where you want to use Markdown UI. The CLI reads the root `registry.json` and source files directly from the public GitHub repository:

```sh
pnpm dlx shadcn@latest add chenghsj/markdown-ui/markdown-ui-theme
```

This installs `styles/markdown-ui-theme.css` and its font and animation dependencies. Install the theme once per project.

### 2. Import the stylesheet

Import it after Tailwind in your global CSS. For `src/index.css`:

```css
@import "tailwindcss";
@import "../styles/markdown-ui-theme.css";
```

For `src/styles/globals.css`, use `../../styles/markdown-ui-theme.css` instead. Adjust the relative path to match your global stylesheet.

### 3. Activate the theme

Add `data-markdown-ui` to the root `<html>` element:

```html
<html lang="en" data-markdown-ui></html>
```

For dark mode, add the `dark` class to the same element:

```html
<html lang="en" data-markdown-ui class="dark"></html>
```

The root marker ensures portaled content inherits the theme. This version supports full-document themes and Radix components; subtree themes and Base UI components are outside its scope.

### 4. Add components

Install the components you need:

```sh
pnpm dlx shadcn@latest add chenghsj/markdown-ui/button
pnpm dlx shadcn@latest add chenghsj/markdown-ui/dialog
```

Each item installs its React source, required Markdown UI components, and npm dependencies. The CLI respects your project's configured component aliases. Review overwrite prompts when installing over components you have customized.

With the standard `@/components/ui` alias:

```tsx
import { Button } from "@/components/ui/button";

export function SaveButton() {
  return <Button variant="outline">Save changes</Button>;
}
```

Edit `styles/markdown-ui-theme.css` to change shared tokens, and edit the installed TSX files to customize individual components. The documentation previews the same component source distributed by the registry.

### Explore and validate the GitHub registry

```sh
pnpm dlx shadcn@latest list chenghsj/markdown-ui
pnpm dlx shadcn@latest view chenghsj/markdown-ui/button
pnpm dlx shadcn@latest registry validate chenghsj/markdown-ui
```

GitHub installs work without configuring a registry namespace or waiting for a Directory listing. The CLI uses the repository's default branch. Add `#<tag-or-commit>` to an item address to select a particular revision. See [GitHub Registries](https://ui.shadcn.com/docs/registry/github) for details.

## Develop

Use Node.js 22.12 or newer and the pnpm version pinned in `package.json`.

```sh
git clone https://github.com/chenghsj/markdown-ui.git
cd markdown-ui
corepack enable
pnpm install --frozen-lockfile
pnpm dev
```

Open [localhost:3000](http://localhost:3000). The documentation shows GitHub install addresses in both local previews and the published site.

After changing component source or dependencies, regenerate the manifests:

```sh
pnpm registry:build
```

Commit the updated root `registry.json` together with the source changes. CI checks that the committed manifest matches the source. You can also test the generated HTTP endpoints from another shadcn project while the dev server is running:

```sh
pnpm dlx shadcn@latest add http://localhost:3000/r/button.json
```

### Checks

```sh
pnpm typecheck
pnpm lint
pnpm format:check
pnpm registry:source:check
pnpm build
```

The build validates usage examples, generates and checks both GitHub and HTTP registry manifests, builds the documentation, and checks static routes and assets. Use `pnpm preview` to inspect the production output locally.

### Project structure

| Path                                         | Purpose                                                         |
| -------------------------------------------- | --------------------------------------------------------------- |
| `src/components/ui/`                         | Canonical component source distributed by the registry          |
| `registry/markdown-ui/markdown-ui-theme.css` | Shared fonts, tokens, and document defaults                     |
| `src/components/docs/`                       | Documentation shell, previews, and usage examples               |
| `src/pages/`                                 | Installation, component catalogue, and theme pages              |
| `scripts/`                                   | Registry generation and validation checks                       |
| `registry.json`                              | Committed GitHub source registry with repository item addresses |
| `registry.http.json`                         | Generated manifest for the HTTP registry build                  |
| `public/r/`                                  | Generated registry catalog and installable item JSON            |
| `dist/`                                      | Generated static site for deployment                            |

`registry.json` is generated from source and committed so GitHub can serve it directly. Its registry dependencies use `chenghsj/markdown-ui/{item}` addresses. `registry.http.json` and `public/r/` are generated and excluded from Git; their dependencies use the configured HTTP deployment URL. Run `pnpm registry:build` or `pnpm build` to regenerate both formats.

## GitHub Pages

The [Pages workflow](.github/workflows/pages.yml) checks and builds the project on pull requests to `main`. Pushes to `main` also deploy `dist/` to:

[https://chenghsj.github.io/markdown-ui/](https://chenghsj.github.io/markdown-ui/)

GitHub Pages continues to host the documentation and the existing HTTP registry endpoints. The workflow reads the site's origin and base path so HTTP dependencies and documentation links resolve to the deployment. GitHub registry installs read directly from the repository and do not depend on this deployment. In a fork, enable **Settings → Pages → Build and deployment → Source → GitHub Actions** before deploying. You can also run the workflow manually from the Actions tab.

To reproduce the current deployment build locally:

```sh
REGISTRY_ORIGIN=https://chenghsj.github.io BASE_PATH=/markdown-ui/ pnpm build
```

To host elsewhere, use your own origin and deployment path, then publish `dist/`:

```sh
REGISTRY_ORIGIN=https://example.com BASE_PATH=/markdown-ui/ pnpm build
```

Set `BASE_PATH=/` for a site hosted at the domain root. Use the same environment values when running `pnpm registry:check` separately after a deployment build. The registry catalog is served at `r/registry.json`, alongside the individual `r/{name}.json` items.

## License

[MIT](LICENSE). Built on the open-source shadcn/ui and Radix ecosystems.
