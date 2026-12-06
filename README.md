# Kwenzio UI

**SaaS components for Vue 3, built on PrimeVue in unstyled mode and styled with Tailwind CSS v4.**

---

## Why kwenzio-ui

Building a SaaS product shouldn't mean rebuilding the same UI foundations over and over again.

While frameworks like PrimeVue provide a solid set of components, building a cohesive product experience still requires significant effort. Styling components, maintaining visual consistency, handling common interaction patterns, and adapting components to your product's design system can quickly become repetitive.

That's why this library exists.

Built on top of PrimeVue's unstyled components, it provides a thoughtfully designed collection of reusable Vue components that help you focus on building your product rather than reinventing its interface.

Our goal is simple: less time building UI foundations, more time building products.

## What You Get

Everything you need to build consistent, polished SaaS interfaces without starting from scratch.

- **Carefully Crafted Components:** A growing collection of reusable Vue components designed for real-world application interfaces.
- **Consistent Design System:** Unified styling, spacing, typography, and interaction patterns across components.
- **Flexible Customization:** Make components your own without fighting against predefined styles or rigid design decisions.
- **Built on PrimeVue:** Leverage the accessibility, interaction logic, and reliability of PrimeVue's unstyled components.
- **Developer-Friendly APIs:** Intuitive component interfaces that feel natural in Vue applications.
- **Composable by Design:** Combine components and customize their behavior to fit your application's needs.
- **SaaS-Ready UI:** Build dashboards, settings pages, forms, data tables, and other common application interfaces faster.

### Clean-room promise

The equivalents of paid components are written from scratch. They are based on our own designs and on public specifications, such as the [WAI-ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/) and [RFC 5545](https://datatracker.ietf.org/doc/html/rfc5545) (iCalendar). We never read or copy PrimeUI PRO code, PrimeBlocks code or PrimeTek templates. This keeps kwenzio-ui safe to use under the MIT license.

## Requirements

| Package                                 | Version                     | Note                                                                                       |
| --------------------------------------- | --------------------------- | ------------------------------------------------------------------------------------------ |
| [Vue](https://vuejs.org)                | 3.5 or newer                | Peer dependency.                                                                           |
| [PrimeVue](https://primevue.org)        | **4.5 or newer, but not 5** | Peer dependency. Always in unstyled mode. See [Why PrimeVue 4 only](#why-primevue-4-only). |
| [Tailwind CSS](https://tailwindcss.com) | 4                           | Your app must use Tailwind. All styles are Tailwind classes.                               |

kwenzio-ui ships as **ES modules only**, with TypeScript types included. It is tree-shakeable: your bundle gets only the parts that you import.

## Installation

```sh
pnpm add kwenzio-ui primevue vue
```

`vue` and `primevue` are **peer dependencies**. kwenzio-ui does not bundle them. It uses the copies that your app already has. Two copies of Vue or PrimeVue in one app make the bundle bigger and break shared state (for example `provide` / `inject`).

## Quick start

Install the `KwenzioUI` plugin. It also installs PrimeVue for you, in **unstyled mode**:

```ts
// main.ts
import { createApp } from "vue";
import { KwenzioUI } from "kwenzio-ui";
import App from "./App.vue";
import "./styles.css"; // your Tailwind entry file

const app = createApp(App);

app.use(KwenzioUI);

app.mount("#app");
```

`KwenzioUI` applies the Kwenzio styles to PrimeVue components (`primevuePT`) and to Kwenzio components (`kwenzioPT`). Do not call `app.use(PrimeVue)` after `KwenzioUI`. That replaces this setup.

### Plugin options

| Option     | What it does                                                                                                                                                     |
| ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `pt`       | Your global Pass Through options for Kwenzio components, keyed by component name. They add to the Kwenzio styles.                                                |
| `primevue` | Options for PrimeVue (for example `locale`, `ripple` or `pt`). Your `pt` adds to the Kwenzio styles. Set `false` if you install PrimeVue yourself.               |
| `unstyled` | `true` removes the Kwenzio styles (`primevuePT` and `kwenzioPT`). Your own `pt` stays. PrimeVue is always in unstyled mode, so this option does not change that. |

```ts
app.use(KwenzioUI, {
  pt: {
    // Kwenzio components, keyed by component name.
  },
  primevue: {
    ripple: true,
    pt: {
      button: { root: { class: "uppercase" } },
    },
  },
});
```

If your app already calls `app.use(PrimeVue)` before `KwenzioUI`, `KwenzioUI` updates that PrimeVue configuration. It sets `unstyled: true` and adds the Kwenzio styles.

The plugin is **optional** for Kwenzio components. Without it, they still use the `kwenzioPT` styles, but you cannot set `unstyled` or a global `pt`. For PrimeVue components, you must then install PrimeVue yourself, in unstyled mode. You can pass the exported `primevuePT` preset to it.

## Styling with Pass Through

Pass Through (`pt`) lets you put attributes (classes, styles, event handlers, `aria-*`, `data-*`) on the **internal elements** of a component. Each internal element is a **section** with a name, for example `root`, `title` or `icon`. Each component documents its sections.

> The examples below use `KwEmptyState`. Its sections are `root`, `icon`, `title`, `description` and `actions`.

### Global and local `pt`

You can give `pt` in two places:

```ts
// Global: applies to every KwEmptyState in the app.
app.use(KwenzioUI, {
  pt: {
    emptyState: {
      root: { class: "flex flex-col items-center gap-4 p-8 text-center" },
      title: { class: "text-lg font-semibold" },
    },
  },
});
```

```vue
<!-- Local: applies to this one instance only. -->
<KwEmptyState :pt="{ root: { class: 'bg-gray-50' } }" />
```

### Merge order

For each section, kwenzio-ui merges 4 layers in this order:

```
internal (the component's own attributes)  →  preset (kwenzioPT)  →  global (plugin)  →  local (pt prop)
```

With `unstyled: true`, the preset layer is empty.

The merge uses Vue's own [`mergeProps`](https://vuejs.org/api/render-function.html#mergeprops), so the rules are the same as for attributes in Vue templates:

| Attribute                                      | Result                                                                             |
| ---------------------------------------------- | ---------------------------------------------------------------------------------- |
| `class`                                        | **Joined.** `"internal global local"`. Strings, arrays and objects all work.       |
| `style`                                        | **Merged.** For the same property, the later layer wins.                           |
| `onClick`, `onKeydown`, …                      | **Chained.** All handlers run. A layer cannot remove the component's own behavior. |
| Any other attribute (for example `aria-label`) | **Last wins.** A local value replaces a global value.                              |

So a local `pt` **adds to** the global style. It does not replace it, and it cannot remove a global class. If two classes conflict (for example `p-8` from the global layer and `p-4` from the local layer), the order of the rules in the CSS file decides which one wins, not the layer order. Use the function form for variants instead of conflicting classes.

### Function form

A section can also be a **function**. It gets the component's `props` and its public `state`, and returns attributes. kwenzio-ui calls it at each render, so it always sees the current values:

```ts
app.use(KwenzioUI, {
  pt: {
    emptyState: {
      root: ({ props }) => ({
        class: props.compact ? "p-4 gap-2" : "p-8 gap-4",
      }),
    },
  },
});
```

> [!IMPORTANT]
> Write each Tailwind class as one full string, as in the example above. Do not build class names from parts (for example `` `p-${size}` ``). Tailwind finds classes by reading your files as text. It does not run your code, so a class built at runtime gets no CSS.

### Styling hooks: `data-kw-*`

Every Kwenzio component puts stable data attributes on its elements:

| Attribute         | Where            | Example                      |
| ----------------- | ---------------- | ---------------------------- |
| `data-kw-name`    | The root element | `data-kw-name="empty-state"` |
| `data-kw-section` | Each section     | `data-kw-section="title"`    |

State attributes (for example `data-disabled` or `data-open`) are present **only** when the state is true. So you can style states with Tailwind's `data-*` variants:

```ts
root: { class: "opacity-100 data-[disabled]:opacity-50" }
```

These attributes are public API. They are useful for tests, for analytics, and for CSS that you cannot put in `pt`.

## TypeScript

kwenzio-ui is written in strict TypeScript and ships its types.

### Typed presets

To write a preset in its own file and keep full type checking, use the exported `KwenzioGlobalPT` type:

```ts
// theme/my-pt.ts
import type { KwenzioGlobalPT } from "kwenzio-ui";

export const myPT: KwenzioGlobalPT = {
  // Autocomplete lists every component and its sections.
};
```

Then install it with `app.use(KwenzioUI, { pt: myPT })`.

The package also exports the building-block types `PassThrough`, `PTSection`, `PTAttrs` and `PTContext`.

### Extending `KwenzioGlobalPT`

`KwenzioGlobalPT` is an `interface`, so TypeScript [declaration merging](https://www.typescriptlang.org/docs/handbook/declaration-merging.html) can add keys to it. Each Kwenzio component registers its own key this way, so the global configuration only knows about components that exist:

```ts
import type { PassThrough } from "kwenzio-ui";

declare module "kwenzio-ui" {
  interface KwenzioGlobalPT {
    myWidget?: PassThrough<"root" | "label", MyWidgetContext>;
  }
}
```

### Reading the configuration

`useKwenzioConfig()` returns the active configuration inside any component `setup`. It returns an empty default when the plugin is not installed.

## Why PrimeVue 4 only

PrimeVue 4 has the **MIT license**. PrimeVue 5 does not. If kwenzio-ui depended on PrimeVue 5, every user of this MIT library would also get PrimeTek's license terms. For this reason the peer dependency is `primevue@^4.5.0`, and kwenzio-ui does not support PrimeVue 5.

kwenzio-ui also does **not** use `@primeuix/themes` or any PrimeVue preset (Aura, Lara, Nora, Material). Unstyled mode does not use them.

## Icons

The icon set is [Lucide](https://lucide.dev), through the [`@lucide/vue`](https://www.npmjs.com/package/@lucide/vue) package (ISC license).

kwenzio-ui does not use PrimeIcons. PrimeIcons 8 does not have the MIT license, and the last MIT version (7.0.0) gets no more updates.

## Development

### Prerequisites

- **Node.js 22** or newer (Vite 8 needs it).
- **A package manager.** **pnpm 12 is recommended.** npm and bun also work.
  - Only pnpm uses the committed lockfile (`pnpm-lock.yaml`), so only pnpm installs exactly the dependency versions that we test with. npm and bun resolve the versions again and make their own lockfile. Do not commit that file.
  - Only pnpm reads `pnpm-workspace.yaml`, which blocks install scripts that the project does not need.
  - **Yarn does not work yet.**
  - Use one package manager for each clone. To change, delete `node_modules/` first. The package managers cannot share it.

### Setup

```sh
git clone git@github.com:Kwenzio/kwenzio-ui.git
cd kwenzio-ui
pnpm install                              # or: npm install / bun install
pnpm exec playwright install chromium     # one time: the browser that the tests use
                                          # or: npx playwright … / bunx playwright …
```

### Scripts

The commands below use pnpm. With npm, write `npm run <script>`. With bun, write `bun run <script>`.

| Command              | What it does                                                      |
| -------------------- | ----------------------------------------------------------------- |
| `pnpm story:dev`     | Starts the Histoire playground.                                   |
| `pnpm story:build`   | Builds the playground as a static site.                           |
| `pnpm story:preview` | Serves the built playground.                                      |
| `pnpm docs:dev`      | Starts the documentation site (VitePress).                        |
| `pnpm docs:build`    | Builds the documentation site into `docs/.vitepress/dist/`.       |
| `pnpm docs:preview`  | Serves the built documentation site.                              |
| `pnpm test`          | Runs the tests in watch mode, in a real Chromium browser.         |
| `pnpm test:run`      | Runs the tests one time.                                          |
| `pnpm typecheck`     | Type-checks everything: library, config files, stories and tests. |
| `pnpm build`         | Builds the library into `dist/` (JavaScript, then `.d.ts` files). |

Before you open a pull request, run `pnpm typecheck`, `pnpm test:run` and `pnpm build`. All three must pass.

### The playground

Stories (`*.story.vue`) live next to their component in `src/`. The playground installs `KwenzioUI` with the Kwenzio presets (`src/theme/`) for every story, **except** a variant with the title `"Unstyled"`. That variant gets `unstyled: true`. That variant shows exactly what a user gets with zero styling. Every component must stay usable there.

## License

[MIT](./LICENSE)

kwenzio-ui is an independent project. It is not affiliated with or endorsed by PrimeTek. PrimeVue and PrimeUI are trademarks of their owners.
