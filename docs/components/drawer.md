<script setup>
import { ref } from "vue";
import { KwButton, KwDrawer } from "kwenzio-ui";

const positions = ["left", "right", "top", "bottom", "full"];
const open = ref(null);
</script>

# Drawer

`KwDrawer` shows a panel at one side of the screen, for example filters or a menu. It wraps PrimeVue's Drawer and adds the Kwenzio styles.

## When to use

- For content that is related to the page but not always needed: filters, settings, details of an item.
- For the navigation menu on a small screen.

## When not to use

- For a short task in the middle of the screen. Use [Dialog](./dialog).
- For a few actions next to a button. Use [Popover](./popover).

**Related:** [Dialog](./dialog), [Popover](./popover).

## Import

```ts
import { KwDrawer } from "kwenzio-ui";
```

## Examples

### Positions

`v-model:visible` opens and closes the drawer. `position` is `left` (the default), `right`, `top`, `bottom` or `full`. `header` is the title. The `footer` slot stays at the bottom.

<div class="vp-raw flex flex-wrap gap-kw-2 rounded-kw-md border border-kw-border p-kw-4">
  <KwButton v-for="p in positions" :key="p" :label="p" severity="secondary" @click="open = p" />
  <KwDrawer
    v-for="p in positions"
    :key="p"
    :visible="open === p"
    :position="p"
    header="Filters"
    @update:visible="open = null"
  >
    <p class="m-0 text-kw-fg-muted">Drawer at the {{ p }} position.</p>
    <template #footer>
      <KwButton label="Apply" fluid @click="open = null" />
    </template>
  </KwDrawer>
</div>

```vue
<script setup>
import { ref } from "vue";
const visible = ref(false);
</script>

<template>
  <KwButton label="Filters" @click="visible = true" />
  <KwDrawer v-model:visible="visible" position="right" header="Filters">
    ...
    <template #footer>
      <KwButton label="Apply" fluid @click="visible = false" />
    </template>
  </KwDrawer>
</template>
```

The left and right drawers are `w-80`, and the top and bottom drawers are `h-40`. Change the size with `class`, for example `class="w-96!"`.

### Close icon

The close button uses Lucide's `X` icon. To use another icon, give the `closeicon` slot, and bind the slot scope to your icon: `v-bind="scope"`. PrimeVue's `closeIcon` class prop also replaces it.

## Accessibility

`KwDrawer` renders a `<div>` with `role="dialog"`. With `modal` (the default), it also has `aria-modal="true"`.

| Key | Action |
| --- | --- |
| <kbd>Tab</kbd> | Moves focus to the next element in the drawer. The focus stays in the drawer. The close button shows a focus ring. |
| <kbd>Shift</kbd> + <kbd>Tab</kbd> | Moves focus to the previous element in the drawer. |
| <kbd>Escape</kbd> | Closes the drawer. `:close-on-escape="false"` stops this. |

- With `header`, `KwDrawer` adds `aria-labelledby`, so the title names the drawer. PrimeVue does not do this. Without `header`, give the drawer a name with `aria-label`.
- The close button has the name "Close", from PrimeVue's locale (`locale.aria.close`).
- In a right-to-left page, the `left` drawer is still on the left. Choose the position from the page direction.

## Pass Through

Use `pt` to add classes or attributes to each part. Each part has a `data-kw-section` attribute, and the root also has `data-kw-name="drawer"`.

| Section | Element |
| --- | --- |
| `mask` | The layer behind the drawer. With `modal`, it is the backdrop. |
| `root` | The drawer `<div>`. `data-p` has the position. |
| `header` | The row with the title and the close button. |
| `title` | The title, from `header`. |
| `content` | The content. It scrolls. |
| `footer` | The footer, from the `footer` slot. |

The close button gets the [Button](./button) styles, and the global `pt` with the key `button`.

```vue
<KwDrawer v-model:visible="visible" header="Menu" :pt="{ root: { class: 'w-64!' } }">...</KwDrawer>
```

To style every drawer in your app, use the global `pt` with the key `drawer`:

```ts
app.use(KwenzioUI, {
  pt: { drawer: { header: { class: "border-b border-kw-border" } } },
});
```

## API

`KwDrawer` takes all the props, slots and events of [PrimeVue 4's Drawer](https://v4.primevue.org/drawer/#api), with these changes:

| PrimeVue | KwDrawer |
| --- | --- |
| `pt` | The Kwenzio `pt` (see [Pass Through](#pass-through)). |
| `ptOptions`, `unstyled`, `dt` | Removed. `KwDrawer` is always unstyled, and Kwenzio gives the styles. |
| `closeicon` slot | The scope also has the icon's Kwenzio classes and attributes. |
