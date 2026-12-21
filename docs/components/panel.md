<script setup>
import { ref } from "vue";
import { KwPanel, KwButton } from "kwenzio-ui";

const collapsed = ref(false);
</script>

# Panel

`KwPanel` is a box with a header and content. With `toggleable`, a button in the header shows and hides the content. It wraps PrimeVue's Panel and adds the Kwenzio styles.

## When to use

- To group related content on a dashboard or a settings page, under a title.
- With `toggleable`, when the user can hide content that is not always necessary.

## When not to use

- For a list of sections where only one is open at a time. Use [Accordion](./accordion).
- For a group of form fields. Use [Fieldset](./fieldset).
- For a summary of one item, with an image or actions. Use [Card](./card).

**Related:** [Card](./card), [Accordion](./accordion), [Fieldset](./fieldset).

## Import

```ts
import { KwPanel } from "kwenzio-ui";
```

## Examples

### Basic

`header` is the title.

<div class="vp-raw max-w-lg">
  <KwPanel header="Revenue">
    <p class="m-0">Revenue grew 12% this month. Most of the growth came from annual plans.</p>
  </KwPanel>
</div>

```vue
<KwPanel header="Revenue">
  <p>Revenue grew 12% this month.</p>
</KwPanel>
```

### Toggleable

`toggleable` adds a toggle button. `v-model:collapsed` is `true` when the content is hidden.

<div class="vp-raw flex max-w-lg flex-col gap-kw-4">
  <KwPanel v-model:collapsed="collapsed" header="Revenue" toggleable>
    <p class="m-0">Revenue grew 12% this month.</p>
  </KwPanel>
  <KwPanel header="Churn" toggleable collapsed>
    <p class="m-0">Churn fell to 2.1%.</p>
  </KwPanel>
</div>

```vue
<KwPanel v-model:collapsed="collapsed" header="Revenue" toggleable>
  <p>Revenue grew 12% this month.</p>
</KwPanel>
```

The icons are Lucide's `Minus` and `Plus`. To use other icons, give the `toggleicon` slot, and bind its scope to get the styles: `<template #toggleicon="{ collapsed, ...attrs }"><ChevronDown v-bind="attrs" /></template>`. The toggle button gets the [Button](./button) styles.

### Icons and footer

The `icons` slot adds controls to the header, before the toggle button. The `footer` slot is below the content.

<div class="vp-raw max-w-lg">
  <KwPanel header="Team" toggleable>
    <template #icons>
      <KwButton label="Edit" size="small" severity="secondary" text />
    </template>
    <p class="m-0">5 members, 2 invitations.</p>
    <template #footer>
      <KwButton label="Invite" size="small" />
    </template>
  </KwPanel>
</div>

```vue
<KwPanel header="Team" toggleable>
  <template #icons>
    <KwButton label="Edit" size="small" severity="secondary" text />
  </template>
  <p>5 members, 2 invitations.</p>
  <template #footer>
    <KwButton label="Invite" size="small" />
  </template>
</KwPanel>
```

## Accessibility

The content is a `role="region"`. The header names it.

| Key | Action |
| --- | --- |
| <kbd>Tab</kbd> | Moves focus to the toggle button, with `toggleable`. A focus ring shows. |
| <kbd>Enter</kbd> <kbd>Space</kbd> | Shows or hides the content. |

- The toggle button has `aria-expanded` and `aria-controls`. Its name is the `header`.
- With the `header` slot and no `header` prop, the toggle button has no name. Give it one with `toggle-button-props`. Keep the default look in the same object: `:toggle-button-props="{ severity: 'secondary', text: true, rounded: true, ariaLabel: 'Revenue' }"`.
- The title is a `<span>`, not a heading. To put the panel in the page outline, give a heading in the `header` slot, and bind the slot's `id`, so the region keeps its name: `<template #header="{ id }"><h2 :id="id">Revenue</h2></template>`.
- PrimeVue 4.5.5 gives the title and the toggle button the same `id`. The region gets its name from the title, so screen readers are not affected.

## Pass Through

Use `pt` to add classes or attributes to each part. Each part has a `data-kw-section` attribute, and the root also has `data-kw-name="panel"`. The `data-p` attribute of the root and the header has `toggleable`.

| Section | Element |
| --- | --- |
| `root` | The panel. |
| `header` | The header row. |
| `title` | The title, from the `header` prop. |
| `headerActions` | The box around the `icons` slot and the toggle button. |
| `contentContainer` | The region that shows and hides. |
| `contentWrapper` | The box around the content and the footer. |
| `content` | The default slot. |
| `footer` | The `footer` slot. |

```vue
<KwPanel header="Revenue" :pt="{ root: { class: 'bg-kw-bg!' } }">…</KwPanel>
```

The `!` modifier makes your class win over the Kwenzio class for the same CSS property. Without it, the order in Tailwind's CSS file decides.

To style every panel in your app, use the global `pt` with the key `panel`. To style the toggle button, use the key `button`.

## API

`KwPanel` takes all the props, slots and events of [PrimeVue 4's Panel](https://v4.primevue.org/panel/#api), with these changes:

| PrimeVue | KwPanel |
| --- | --- |
| `pt` | The Kwenzio `pt` (see [Pass Through](#pass-through)). It has no `pcToggleButton` section: use the global `button` key. |
| `ptOptions`, `unstyled`, `dt` | Removed. `KwPanel` is always unstyled, and Kwenzio gives the styles. |
| `toggleicon` slot | Its scope also has the icon's classes and attributes. |
