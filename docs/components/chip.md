<script setup>
import { h, ref } from "vue";
import { KwChip } from "kwenzio-ui";

// a small inline icon and photo for the demos. Use your own in your app
const StarIcon = (props) =>
  h("svg", { ...props, width: 16, height: 16, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": 2, "stroke-linejoin": "round", "aria-hidden": "true" }, [h("path", { d: "M12 2l3 7h7l-5.5 4.5 2 7.5-6.5-4.5-6.5 4.5 2-7.5L2 9h7z" })]);
const photo = "data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 96 96%22%3E%3Crect width=%2296%22 height=%2296%22 fill=%22%23f6ad86%22/%3E%3Ccircle cx=%2248%22 cy=%2238%22 r=%2216%22 fill=%22%232c2c54%22/%3E%3Cpath d=%22M16 96a32 28 0 0 1 64 0z%22 fill=%22%232c2c54%22/%3E%3C/svg%3E";

const skills = ref(["Vue", "TypeScript", "Tailwind"]);
const remove = (skill) => (skills.value = skills.value.filter((s) => s !== skill));
</script>

# Chip

`KwChip` shows a compact value, for example a selected filter or a person. The user can remove it. It wraps PrimeVue's Chip and adds the Kwenzio styles.

## When to use

- To show the values that the user selected: filters, skills, recipients.
- To show a person or an item in a compact form, with an image or an icon.

## When not to use

- To show a status. Use [Tag](./tag).
- To show a count. Use [Badge](./badge).
- To make a list of values that the user types. Use AutoComplete with `multiple` (coming soon).

**Related:** [Tag](./tag), [Avatar](./avatar).

## Import

```ts
import { KwChip } from "kwenzio-ui";
```

## Examples

### Label, icon and image

<div class="vp-raw flex flex-wrap items-center gap-kw-3 rounded-kw-md border border-kw-border p-kw-4">
  <KwChip label="Vue" />
  <KwChip label="Featured">
    <template #icon="scope"><StarIcon v-bind="scope" /></template>
  </KwChip>
  <KwChip label="Jane Doe" :image="photo" />
</div>

```vue
<KwChip label="Vue" />

<KwChip label="Featured">
  <template #icon="scope">
    <StarIcon v-bind="scope" />
  </template>
</KwChip>

<KwChip label="Jane Doe" image="/photos/jane.jpg" />
```

### Removable

`removable` adds a remove button. The chip hides itself and emits `remove`. Update your data in the `remove` event.

<div class="vp-raw flex flex-wrap items-center gap-kw-3 rounded-kw-md border border-kw-border p-kw-4">
  <KwChip v-for="s in skills" :key="s" :label="s" removable @remove="remove(s)" />
</div>

```vue
<script setup lang="ts">
const skills = ref(["Vue", "TypeScript", "Tailwind"]);
const remove = (skill: string) => (skills.value = skills.value.filter((s) => s !== skill));
</script>

<template>
  <KwChip v-for="s in skills" :key="s" :label="s" removable @remove="remove(s)" />
</template>
```

## Accessibility

`KwChip` renders a `<div>` with `aria-label` set to the `label`.

| Key | Action |
| --- | --- |
| <kbd>Tab</kbd> | Moves focus to the remove button. A focus ring shows. |
| <kbd>Enter</kbd>, <kbd>Space</kbd> | Removes the chip. |
| <kbd>Backspace</kbd> | Removes the chip. |

- The remove button is Lucide's `CircleX` icon. To use another icon, give the `removeicon` slot. Its scope has `removeCallback` and `keydownCallback`: connect them to `click` and `keydown`, and give the element `tabindex="0"`, `role="button"` and `aria-label`.
- The remove button has `role="button"` and the name "Close", from PrimeVue's locale (`locale.aria.close`). Translate it with PrimeVue's locale.
- After a remove, focus is lost. If the user removes many chips, move the focus to the next chip or to the input.

::: info A fix in KwChip
PrimeVue 4.5's remove icon cannot get focus and is hidden from screen readers. `KwChip` makes it a focusable button with a name, and adds the <kbd>Space</kbd> key.
:::

## Pass Through

Use `pt` to add classes or attributes to each part. Each part has a `data-kw-section` attribute, and the root also has `data-kw-name="chip"`.

| Section | Element |
| --- | --- |
| `root` | The `<div>` element. |
| `image` | The `<img>`, with `image`. |
| `icon` | The icon. With the `icon` slot, it is in the slot scope. |
| `label` | The label text. |
| `removeIcon` | The remove button, with `removable`. |

```vue
<KwChip label="Vue" :pt="{ root: { class: 'font-semibold' } }" />
```

To style every chip in your app, use the global `pt` with the key `chip`:

```ts
app.use(KwenzioUI, {
  pt: { chip: { label: { class: "font-semibold" } } },
});
```

## API

`KwChip` takes all the props, slots and events of [PrimeVue 4's Chip](https://v4.primevue.org/chip/#api), with these changes:

| PrimeVue | KwChip |
| --- | --- |
| `pt` | The Kwenzio `pt` (see [Pass Through](#pass-through)). |
| `ptOptions`, `unstyled`, `dt` | Removed. `KwChip` is always unstyled, and Kwenzio gives the styles. |
| `icon` slot | Has a scope with the icon's classes and attributes. PrimeVue's slot has no scope. |
