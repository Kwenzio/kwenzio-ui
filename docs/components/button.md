<script setup>
import { h } from "vue";
import { KwButton } from "kwenzio-ui";

// a small inline icon for the demos. Use any icon set in your app
const PlusIcon = (props) =>
  h("svg", { ...props, width: 16, height: 16, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": 2, "stroke-linecap": "round", "aria-hidden": "true" }, [h("path", { d: "M12 5v14M5 12h14" })]);

const severities = [undefined, "secondary", "success", "info", "warn", "danger", "help", "contrast"];
</script>

# Button

`KwButton` starts an action, for example "Save" or "Delete". It wraps PrimeVue's Button and adds the Kwenzio styles.

## When to use

- To start an action on the current page: save a form, open a dialog, delete a record.
- Use one primary button for the main action of a view. Use `secondary`, `outlined` or `text` for the other actions.

## When not to use

- To go to another page. Use a link (`<a>` or `RouterLink`). Screen readers announce links and buttons differently.
- To choose one option from a group. Use [SelectButton](./select-button).

**Related:** [Badge](./badge), [SelectButton](./select-button), [ConfirmDialog](./confirm-dialog).

## Import

```ts
import { KwButton } from "kwenzio-ui";
```

## Examples

### Severities

`severity` sets the color. With no `severity`, the button is primary.

<div class="vp-raw flex flex-wrap items-center gap-kw-3 rounded-kw-md border border-kw-border p-kw-4">
  <KwButton v-for="s in severities" :key="s ?? 'primary'" :label="s ?? 'primary'" :severity="s" />
</div>

```vue
<KwButton label="Save" />
<KwButton label="Cancel" severity="secondary" />
<KwButton label="Approve" severity="success" />
<KwButton label="Details" severity="info" />
<KwButton label="Archive" severity="warn" />
<KwButton label="Delete" severity="danger" />
<KwButton label="Help" severity="help" />
<KwButton label="Export" severity="contrast" />
```

### Variants

`variant` sets the look: `outlined`, `text` or `link`. With no `variant`, the button is filled.

<div class="vp-raw flex flex-wrap items-center gap-kw-3 rounded-kw-md border border-kw-border p-kw-4">
  <KwButton label="Outlined" variant="outlined" />
  <KwButton label="Text" variant="text" />
  <KwButton label="Link" variant="link" />
  <KwButton label="Delete" variant="outlined" severity="danger" />
</div>

```vue
<KwButton label="Outlined" variant="outlined" />
<KwButton label="Text" variant="text" />
<KwButton label="Link" variant="link" />
<KwButton label="Delete" variant="outlined" severity="danger" />
```

### Sizes and shapes

<div class="vp-raw flex flex-wrap items-center gap-kw-3 rounded-kw-md border border-kw-border p-kw-4">
  <KwButton label="Small" size="small" />
  <KwButton label="Normal" />
  <KwButton label="Large" size="large" />
  <KwButton label="Rounded" rounded />
  <KwButton label="Raised" raised />
</div>

```vue
<KwButton label="Small" size="small" />
<KwButton label="Normal" />
<KwButton label="Large" size="large" />
<KwButton label="Rounded" rounded />
<KwButton label="Raised" raised />
<KwButton label="Fluid" fluid /> <!-- full width -->
```

### Icons

Kwenzio gives no default content icon. Put your icon in the `icon` slot, and bind the slot scope to it: `v-bind="scope"`. The scope has the icon's classes and its `data-kw-section` attribute.

An icon-only button has no visible text, so it needs `aria-label`.

<div class="vp-raw flex flex-wrap items-center gap-kw-3 rounded-kw-md border border-kw-border p-kw-4">
  <KwButton label="Add">
    <template #icon="scope"><PlusIcon v-bind="scope" /></template>
  </KwButton>
  <KwButton label="Add" icon-pos="right" variant="outlined">
    <template #icon="scope"><PlusIcon v-bind="scope" /></template>
  </KwButton>
  <KwButton aria-label="Add" severity="secondary">
    <template #icon="scope"><PlusIcon v-bind="scope" /></template>
  </KwButton>
</div>

```vue
<KwButton label="Add">
  <template #icon="scope">
    <PlusIcon v-bind="scope" />
  </template>
</KwButton>

<!-- icon-only: aria-label is required -->
<KwButton aria-label="Add" severity="secondary">
  <template #icon="scope">
    <PlusIcon v-bind="scope" />
  </template>
</KwButton>
```

`icon-pos` puts the icon at the `left` (default), `right`, `top` or `bottom`. In a right-to-left page, `left` is the start side.

### States

<div class="vp-raw flex flex-wrap items-center gap-kw-3 rounded-kw-md border border-kw-border p-kw-4">
  <KwButton label="Disabled" disabled />
  <KwButton label="Loading" loading />
</div>

```vue
<KwButton label="Disabled" disabled />
<KwButton label="Loading" loading />
```

`loading` shows a spinner and disables the button, so the user cannot click it two times.

The spinner is Lucide's `LoaderCircle`. To use another icon, give the `loadingicon` slot and bind its scope: `<template #loadingicon="scope"><MySpinner v-bind="scope" /></template>`.

## Accessibility

`KwButton` renders a native `<button type="button">`.

| Key | Action |
| --- | --- |
| <kbd>Tab</kbd> | Moves focus to the button. A focus ring shows. |
| <kbd>Enter</kbd> | Starts the action. |
| <kbd>Space</kbd> | Starts the action. |

- The accessible name is the `label`. For an icon-only button, give `aria-label`.
- A disabled or loading button is not in the Tab order. If the user must know why an action is not available, show the reason as text near the button.
- Mark decorative icons with `aria-hidden="true"`.

## Pass Through

Use `pt` to add classes or attributes to each part. Each part has a `data-kw-section` attribute, and the root also has `data-kw-name="button"`.

| Section | Element |
| --- | --- |
| `root` | The `<button>` element. |
| `loadingIcon` | The spinner, while `loading`. |
| `icon` | The icon. With the `icon` slot, it is in the slot scope. |
| `label` | The label text. |

```vue
<!-- add classes -->
<KwButton label="Save" :pt="{ root: { class: 'uppercase tracking-wide' } }" />

<!-- function form: PrimeVue's props and state -->
<KwButton
  label="Save"
  :pt="{ root: ({ props, state }) => ({ class: state.disabled ? '' : 'shadow-kw-sm' }) }"
/>
```

To style every button in your app, use the global `pt` with the key `button`:

```ts
app.use(KwenzioUI, {
  pt: { button: { root: { class: "uppercase" } } },
});
```

## API

`KwButton` takes all the props, slots and events of [PrimeVue 4's Button](https://v4.primevue.org/button/#api), with these changes:

| PrimeVue | KwButton |
| --- | --- |
| `pt` | The Kwenzio `pt` (see [Pass Through](#pass-through)). |
| `ptOptions`, `unstyled`, `dt` | Removed. `KwButton` is always unstyled, and Kwenzio gives the styles. |

The `badge` prop shows a badge with the [KwBadge](./badge) styles and the global `badge` pt.
