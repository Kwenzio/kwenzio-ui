# Contributing to Kwenzio UI

Thank you for your interest in Kwenzio UI. This guide tells you how to set up the project, what a good contribution looks like, and the rules that keep the library consistent and safe to use under the MIT license.

> [!NOTE]
> Kwenzio UI is in early development (version `0.x`). The APIs can change. Before you start large work, open an issue so that we can agree on the approach first.

## Ways to contribute

- **Report a bug.** Open an issue. Include the versions of Kwenzio UI, Vue, PrimeVue and Tailwind, the steps to reproduce the bug, and what you expected.
- **Suggest a component or feature.** Open an issue that describes the real use case. We add a prop or a component only when a real use needs it.
- **Improve the documentation.** Fixes to the [documentation site](https://ui.kwenzio.com) (`docs/`), the README, the stories and code comments are welcome.
- **Write code.** Fix a bug, or build a new component after we agree on it in an issue.

## Before you start

- **Open an issue first** for any new component, any new public prop, emit, slot or export, and any change to existing public API. Each public API is a promise to users, and it is hard to remove later.
- **Ask before you add, remove or upgrade a dependency.** See [Dependencies and licenses](#dependencies-and-licenses).
- **Keep each pull request to one change.** Small pull requests are easier to review and safer to merge.

## Development setup

### Prerequisites

- **Node.js 22** or newer.
- **pnpm 12.** It is the only supported package manager. npm and yarn fail in this project, because `devEngines` in `package.json` requires pnpm.

### Install

```sh
git clone git@github.com:Kwenzio/kwenzio-ui.git
cd kwenzio-ui
pnpm install
pnpm exec playwright install chromium   # one time: the browser that the tests use
```

### Scripts

| Command             | What it does                                                             |
| ------------------- | ------------------------------------------------------------------------ |
| `pnpm story:dev`    | Starts the Histoire playground.                                          |
| `pnpm story:build`  | Builds the playground as a static site.                                  |
| `pnpm test`         | Runs the tests in watch mode, in a real Chromium browser.                |
| `pnpm test:run`     | Runs the tests one time.                                                 |
| `pnpm typecheck`    | Type-checks everything: library, config files, stories, tests and docs.  |
| `pnpm build`        | Builds the library into `dist/`.                                         |
| `pnpm docs:dev`     | Starts the documentation site.                                           |
| `pnpm docs:build`   | Builds the documentation site into `docs/.vitepress/dist/`.              |
| `pnpm docs:preview` | Serves the built documentation site. Restart it after each `docs:build`. |

### Project structure

```
src/                      The library. Only its build output goes to npm.
  index.ts                The public API. Users can import only what is exported here.
  config.ts               The KwenzioUI plugin and the global PT types.
  components/KwX/         One folder for each component:
    KwX.vue                 the component,
    types.ts                its props, PT sections and KwenzioGlobalPT key,
    KwX.story.vue           its story,
    KwX.test.ts             its tests.
  composables/            Shared composables (for example usePassThrough).
  utils/                  Shared pure functions.
  theme/theme.css         The design tokens, for dark mode and light mode.
  theme/primevue.ts       primevuePT: the Kwenzio styles for PrimeVue components.
  theme/kwenzio.ts        kwenzioPT: the Kwenzio styles for Kwenzio components.
playground/               The Histoire setup. Not published.
docs/                     The documentation site (VitePress). Not published to npm.
```

Sub-components that only one component uses go in the folder of that component.

## Making a change

1. Fork the repository and create a branch from `master`.
2. Make your change. Keep it to the files that the change needs.
3. Add or update the tests and the stories.
4. Run the checks below. All of them must pass.
5. Open a pull request.

### Checks

```sh
pnpm typecheck   # no errors
pnpm test:run    # all tests pass
pnpm build       # no errors
```

`pnpm build` checks only the library code. `pnpm typecheck` also checks the stories and the tests, so run both.

For a visual change, open the playground (`pnpm story:dev`). Look at the `"Unstyled"` variant and the styled variant, in dark mode and in light mode.

If you changed the documentation site, also run `pnpm docs:build`.

If your change affects what goes into the package (for example a new export path or a new file type), also run `pnpm pack --dry-run` and check the file list.

## Component checklist

Every new component must:

1. **Have a name that starts with `Kw`** (for example `KwStatCard`), and its own folder with that name in `src/components/`. The prefix prevents name conflicts with PrimeVue components and with components in the user's app.
2. **Use `<script setup lang="ts">`** and the type-based macros: `defineProps<…>()` (with `withDefaults` for default values), `defineEmits<…>()`, `defineSlots<…>()` and `defineModel()`.
3. **Give every public prop, emit and slot a type and a short comment** that says what it does.
4. **Have a `pt` prop.** Apply it with `usePassThrough()` to every element that a user can style. Call `ptm()` in the template, not one time in `setup`, so that function-form `pt` values always get the current state.
5. **Register its key in `KwenzioGlobalPT`** with `declare module`, so that users can style it in the global configuration.
6. **Be exported from `src/index.ts`.**
7. **Have a story** (`KwX.story.vue`) next to the component, with:
   - A variant with the title `"Unstyled"`. The playground gives this variant no theme. The component must still be usable there.
   - A styled variant. It must use only `pt`, `data-*` attributes and slots. It must not use CSS selectors that depend on the internal structure (for example `.kw-x > div > ul`). If the styled variant needs such a selector, the `pt` API is missing a section. Fix the component.
8. **Have a test file** (`KwX.test.ts`) next to the component, for keyboard use, focus, ARIA and states.

### TypeScript rules

- Do not use `any`. If a type is difficult, ask in the issue or the pull request.
- Do not remove or weaken a type to make the build pass.
- When an exported value has a type from PrimeVue, write the type explicitly and import it from `primevue/<component>`. An inferred type can point to `@primevue/core`, which causes error TS2742 for users.

### Code rules

- No `console.log` in library code.
- Code in `src/` must never import from `playground/`.
- Never edit `dist/` or `node_modules/`.
- Do not copy PrimeVue source code into this repository. Import PrimeVue components one at a time (for example `import Select from "primevue/select"`).
- PrimeVue is always in **unstyled mode**. Do not use its styled mode, its design tokens, its `p-*` CSS classes or any PrimeVue preset.
- Only PrimeVue 4 is supported. Do not upgrade to PrimeVue 5. Its license is not MIT. See the [README](./README.md#why-primevue-4-only).

## Styling rules

- All styles are **Tailwind CSS v4** classes, delivered through `pt`.
- **Write each Tailwind class as one full string.** Never build a class name from parts (for example `` `bg-${color}-500` ``). Tailwind reads files as text and does not run code, so a class built at runtime gets no CSS.
  - Correct: `props.danger ? "bg-red-500" : "bg-blue-500"`.
- Do not prefix Tailwind classes, and do not use Tailwind's `prefix()` option. A prefix applies to the whole app, so every user would have to prefix their own classes too.
- Use the `kw-` prefix for the library's own names (hook classes such as `kw-stat-card`, and the `data-kw-*` attributes).
- **No hard-coded colors** in components (for example `#4f46e5`). Use the Kwenzio design tokens, so that users can change the theme in one place.
- **Use only the semantic token classes** (for example `bg-kw-surface`, `text-kw-fg`, `p-kw-4`, `rounded-kw-md`).
  - Do not use a brand token (`var(--kw-…)`) in a component. A brand token makes no Tailwind class.
  - Do not use Tailwind's default palette (for example `bg-blue-500`).
  - Do not use Tailwind's `dark:` variant. The semantic tokens change value in light mode by themselves.
- **Put default styles in the presets:** `primevuePT` (`src/theme/primevue.ts`) for PrimeVue components and `kwenzioPT` (`src/theme/kwenzio.ts`) for Kwenzio components.
- **Ask in an issue before you add, rename or remove a token.** Tokens are public API. A new color needs a brand token (with a dark value and the same light value in both light-mode blocks of `theme.css`) and a semantic token that points at it.
- A component must look correct in **dark mode** (the default) and in **light mode**.
- **Style every state**, not only the normal state: hover, focus, active, disabled, invalid, loading and selected, where the state exists. Unstyled mode removes all of these styles.
- For a state attribute, write `value || undefined`, not `value` (for example `:data-disabled="disabled || undefined"`). Vue 3 renders `false` as `data-disabled="false"`, and the `[data-disabled]` selector still matches it.
- The `data-kw-name` and `data-kw-section` attributes are public API. Do not rename or remove them.
- **Icons:**
  - **Content icons** (for example the picture in `KwEmptyState`) come only from slots. The library gives no default content icon.
  - **Control icons** (for example close, chevrons, check) use [Lucide](https://lucide.dev) (`@lucide/vue`). Each control icon must have a slot, so the user can replace it.
  - Do not use PrimeIcons. PrimeIcons 8 does not have the MIT license.

## Accessibility rules

- Every interactive part must work with the keyboard only: Tab, Enter, Space, Escape, and the arrow keys where they are usual.
- Focus must be visible. Unstyled mode removes PrimeVue's focus styles, so every interactive part needs a focus style.
- Do not remove or change PrimeVue's ARIA attributes or keyboard behavior with `pt`.
- Use the correct HTML element first (`<button>`, `<a>`, `<label>`). Add ARIA attributes only when HTML is not enough.
- Every icon-only button needs an accessible name (`aria-label`).
- Text and background colors must meet the WCAG AA contrast level.

## Clean-room rules

Kwenzio UI includes free equivalents of components that PrimeTek sells as PrimeUI PRO (for example a Scheduler or a Text Editor). To keep the library safe under the MIT license:

- **Never read or copy PrimeUI PRO code, PrimeBlocks code or PrimeTek templates.** Do not use their demo pages as a design source.
- Build from your own designs and from public specifications, such as the [WAI-ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/) and [RFC 5545](https://datatracker.ietf.org/doc/html/rfc5545) for calendar data.
- If you have read the source code of a paid PrimeTek product, do not contribute an equivalent of that product.

Code that is similar to licensed code can cause a legal problem for every user of this library. If you are not sure, ask in the issue before you start.

## Dependencies and licenses

- Ask in an issue before you add, remove or upgrade a dependency.
- Every dependency that goes to users must have a **permissive license** (for example MIT, ISC or Apache-2.0). Check the license before you propose it. A dependency with a stricter license gives its terms to every user of this library.
- `vue` and `primevue` are peer dependencies. Never bundle them.
- Always commit `pnpm-lock.yaml` with a dependency change.
- Do not set an entry in `allowBuilds` (`pnpm-workspace.yaml`) to `true` without discussion. An install script can run any code on the computer.

## Commit messages

Use [Conventional Commits](https://www.conventionalcommits.org), with the description in the imperative mood ("add KwStatCard", not "added KwStatCard"):

```
feat: add KwStatCard
fix: keep focus in KwCommandPalette after Escape
docs: explain the pt merge order
```

The usual types are `feat`, `fix`, `docs`, `test`, `refactor` and `chore`.

Do not commit `dist/`, `node_modules/`, `.histoire/`, secrets, tokens or `.env` files.

## Pull requests

A good pull request:

- Links to the issue that it solves.
- Describes what changed and why.
- Lists any change to public API (a new, changed or removed export, prop, emit, slot or default value). In version `0.x`, breaking changes are permitted, but each one must be clearly stated.
- Includes screenshots of the `"Unstyled"` variant and the styled variant for a visual change.
- Says what you did not test.
- Passes `pnpm typecheck`, `pnpm test:run` and `pnpm build`.

## Reporting security issues

Do not report a security vulnerability in a public issue. Follow the steps in [SECURITY.md](./SECURITY.md).

## License

By contributing, you agree that your contributions are licensed under the [MIT License](./LICENSE).
