<script setup>
import { KwToolbar, KwButton, KwInputText } from "kwenzio-ui";
</script>

# Toolbar

`KwToolbar` is a row of controls, in 3 groups: start, center and end. It wraps PrimeVue's Toolbar and adds the Kwenzio styles.

## When to use

- For the actions of a page, a table or a list, for example "New", "Upload" and "Export".
- For the actions on selected items, for example "Archive" and "Delete".

## When not to use

- For the navigation of a site. Use [Menu](./menu) or [Tabs](./tabs).
- For the title and the main action of a page. A page header is a better fit.

**Related:** [Button](./button), [Menu](./menu).

## Import

```ts
import { KwToolbar } from "kwenzio-ui";
```

## Examples

### Basic

Put the controls in the `start`, `center` and `end` slots. The start group is at the start of the row, and the end group is at the end. On a narrow screen, the groups wrap to more rows.

<div class="vp-raw">
  <KwToolbar aria-label="Files">
    <template #start>
      <KwButton label="New" />
      <KwButton label="Upload" severity="secondary" outlined />
    </template>
    <template #center>
      <KwInputText aria-label="Search files" placeholder="Search" />
    </template>
    <template #end>
      <KwButton label="Export" severity="secondary" text />
    </template>
  </KwToolbar>
</div>

```vue
<KwToolbar aria-label="Files">
  <template #start>
    <KwButton label="New" />
    <KwButton label="Upload" severity="secondary" outlined />
  </template>
  <template #center>
    <KwInputText v-model="query" aria-label="Search files" />
  </template>
  <template #end>
    <KwButton label="Export" severity="secondary" text />
  </template>
</KwToolbar>
```

## Accessibility

The root has `role="toolbar"`.

| Key | Action |
| --- | --- |
| <kbd>Tab</kbd> | Moves focus to each control in the toolbar, one after the other. Each control shows its own focus ring. |

- Give each toolbar a name with `aria-label`, or with `aria-labelledby` (a PrimeVue prop). A name is necessary when a page has more than one toolbar.
- The WAI-ARIA toolbar pattern uses one Tab stop and the arrow keys to move between the controls. PrimeVue 4.5.5 does not do this: each control is a Tab stop. For a toolbar with many controls, this makes the Tab order long.
- An icon-only button in the toolbar needs an `aria-label`.

## Pass Through

Use `pt` to add classes or attributes to each part. Each part has a `data-kw-section` attribute, and the root also has `data-kw-name="toolbar"`.

| Section | Element |
| --- | --- |
| `root` | The toolbar. |
| `start` | The `start` slot. |
| `center` | The `center` slot. |
| `end` | The `end` slot. |

```vue
<KwToolbar :pt="{ root: { class: 'bg-kw-bg! shadow-kw-sm' } }">…</KwToolbar>
```

The `!` modifier makes your class win over the Kwenzio class for the same CSS property. Without it, the order in Tailwind's CSS file decides.

To style every toolbar in your app, use the global `pt` with the key `toolbar`.

## API

`KwToolbar` takes all the props and slots of [PrimeVue 4's Toolbar](https://v4.primevue.org/toolbar/#api), with these changes:

| PrimeVue | KwToolbar |
| --- | --- |
| `pt` | The Kwenzio `pt` (see [Pass Through](#pass-through)). |
| `ptOptions`, `unstyled`, `dt` | Removed. `KwToolbar` is always unstyled, and Kwenzio gives the styles. |
