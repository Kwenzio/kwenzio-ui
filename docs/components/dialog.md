<script setup>
import { ref } from "vue";
import { KwButton, KwDialog, KwInputText } from "kwenzio-ui";

const basic = ref(false);
const report = ref(false);
</script>

# Dialog

`KwDialog` shows content in a window above the page. The user must close it to go back to the page. It wraps PrimeVue's Dialog and adds the Kwenzio styles.

## When to use

- For a short task that must not leave the page, for example "Edit profile".
- To show details that need more space than a [Popover](./popover).

## When not to use

- For a yes/no question. Use [ConfirmDialog](./confirm-dialog).
- For a panel at the side of the page, for example filters. Use [Drawer](./drawer).
- For a long form or many steps. Use a page.

**Related:** [ConfirmDialog](./confirm-dialog), [Drawer](./drawer), [Popover](./popover).

## Import

```ts
import { KwDialog } from "kwenzio-ui";
```

## Examples

### Basic

`v-model:visible` opens and closes the dialog. `header` is the title. `modal` adds a backdrop and blocks the page. Set the width with `class` or `style`.

<div class="vp-raw rounded-kw-md border border-kw-border p-kw-4">
  <KwButton label="Edit profile" @click="basic = true" />
  <KwDialog v-model:visible="basic" modal header="Edit profile" class="w-md">
    <p class="m-0 mb-kw-4 text-kw-fg-muted">Update your name.</p>
    <label for="docs-dialog-name" class="mb-kw-1 block text-kw-body-sm font-semibold">Name</label>
    <KwInputText id="docs-dialog-name" fluid />
    <template #footer>
      <KwButton label="Cancel" severity="secondary" variant="text" @click="basic = false" />
      <KwButton label="Save" @click="basic = false" />
    </template>
  </KwDialog>
</div>

```vue
<script setup>
import { ref } from "vue";
const visible = ref(false);
</script>

<template>
  <KwButton label="Edit profile" @click="visible = true" />
  <KwDialog v-model:visible="visible" modal header="Edit profile" class="w-md">
    <label for="name">Name</label>
    <KwInputText id="name" fluid />
    <template #footer>
      <KwButton label="Cancel" severity="secondary" variant="text" @click="visible = false" />
      <KwButton label="Save" @click="visible = false" />
    </template>
  </KwDialog>
</template>
```

### Maximizable

`maximizable` adds a button that makes the dialog fill the screen. The content scrolls when it is too long.

<div class="vp-raw rounded-kw-md border border-kw-border p-kw-4">
  <KwButton label="Open report" severity="secondary" @click="report = true" />
  <KwDialog v-model:visible="report" modal maximizable header="Monthly report" class="w-lg">
    <p v-for="n in 12" :key="n" class="m-0 mb-kw-2">Line {{ n }} of the report.</p>
  </KwDialog>
</div>

```vue
<KwDialog v-model:visible="visible" modal maximizable header="Monthly report" class="w-lg">
  ...
</KwDialog>
```

### Icons

The close and maximize buttons use Lucide's `X`, `Maximize2` and `Minimize2` icons. To use other icons, give the `closeicon` or `maximizeicon` slot, and bind the slot scope to your icon: `v-bind="scope"`. PrimeVue's `closeIcon`, `maximizeIcon` and `minimizeIcon` class props also replace them.

## Accessibility

`KwDialog` renders a `<div>` with `role="dialog"`. With `modal`, it also has `aria-modal="true"`. `aria-labelledby` points to the title.

| Key | Action |
| --- | --- |
| <kbd>Tab</kbd> | Moves focus to the next element in the dialog. The focus stays in the dialog. The header buttons show a focus ring. |
| <kbd>Shift</kbd> + <kbd>Tab</kbd> | Moves focus to the previous element in the dialog. |
| <kbd>Escape</kbd> | Closes the dialog. `:close-on-escape="false"` stops this. |

- When the dialog opens, the focus moves into it. When it closes, the focus goes back to the element that opened it.
- Without `header`, give the dialog a name: `aria-label` or `aria-labelledby`.
- The close button has the name "Close", from PrimeVue's locale (`locale.aria.close`).
- PrimeVue gives the maximize button no name. `KwDialog` gives it "Maximize" or "Minimize", in English. To translate it, give `:maximize-button-props="{ 'aria-label': '…' }"`.

## Pass Through

Use `pt` to add classes or attributes to each part. Each part has a `data-kw-section` attribute, and the root also has `data-kw-name="dialog"`.

| Section | Element |
| --- | --- |
| `mask` | The layer behind the dialog. With `modal`, it is the backdrop. |
| `root` | The dialog `<div>`. |
| `header` | The row with the title and the buttons. |
| `title` | The title, from `header`. |
| `headerActions` | The box with the maximize and close buttons. |
| `content` | The content. It scrolls. |
| `footer` | The footer, from the `footer` slot. |

The maximize and close buttons get the [Button](./button) styles, and the global `pt` with the key `button`.

```vue
<KwDialog v-model:visible="visible" header="Edit" :pt="{ content: { class: 'pb-kw-8' } }">...</KwDialog>
```

To style every dialog in your app, use the global `pt` with the key `dialog`:

```ts
app.use(KwenzioUI, {
  pt: { dialog: { root: { class: "rounded-kw-md" } } },
});
```

## API

`KwDialog` takes all the props, slots and events of [PrimeVue 4's Dialog](https://v4.primevue.org/dialog/#api), with these changes:

| PrimeVue | KwDialog |
| --- | --- |
| `pt` | The Kwenzio `pt` (see [Pass Through](#pass-through)). |
| `ptOptions`, `unstyled`, `dt` | Removed. `KwDialog` is always unstyled, and Kwenzio gives the styles. |
| `closeicon`, `maximizeicon` slots | The scope also has the icon's Kwenzio classes and attributes. |
