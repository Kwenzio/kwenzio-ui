<script setup>
import { ref } from "vue";
import { KwButton, KwInplace, KwInputText } from "kwenzio-ui";

const company = ref("Acme Inc.");
const draft = ref(company.value);
const save = (close) => {
  company.value = draft.value.trim() || company.value;
  close();
};
const active = ref(false);
</script>

# Inplace

`KwInplace` shows a value as text. When the user clicks it, it changes to an editor, for example an input. It wraps PrimeVue's Inplace and adds the Kwenzio styles and keyboard fixes.

## When to use

- To edit one value in a page that is mostly for reading, for example a name in a settings page or a title in a header.
- To show content only when the user asks for it, for example a secret key.

## When not to use

- For a form with many fields. Show the fields, with a Save button.
- When the user must see that the value can change. A text that looks like a button is hard to find. Add a pencil icon, or use a field.
- To show more text in a panel. Use [Panel](./panel) with `toggleable`.

**Related:** [InputText](./input-text), [Panel](./panel).

## Import

```ts
import { KwInplace } from "kwenzio-ui";
```

## Examples

### Edit a value

The `display` slot shows the value. The `content` slot shows the editor. Its scope has `closeCallback`, which closes the editor. When the editor opens, the focus goes to its first field.

<div class="vp-raw rounded-kw-md border border-kw-border p-kw-4">
  <KwInplace @open="draft = company">
    <template #display>{{ company }}</template>
    <template #content="{ closeCallback }">
      <KwInputText v-model="draft" aria-label="Company name" @keydown.enter="save(closeCallback)" />
      <KwButton label="Save" @click="save(closeCallback)" />
      <KwButton label="Cancel" severity="secondary" text @click="closeCallback" />
    </template>
  </KwInplace>
</div>

```vue
<script setup lang="ts">
import { ref } from "vue";

const company = ref("Acme Inc.");
const draft = ref(company.value);
const save = (close: () => void) => {
  company.value = draft.value.trim() || company.value;
  close();
};
</script>

<template>
  <KwInplace @open="draft = company">
    <template #display>{{ company }}</template>
    <template #content="{ closeCallback }">
      <KwInputText v-model="draft" aria-label="Company name" @keydown.enter="save(closeCallback)" />
      <KwButton label="Save" @click="save(closeCallback)" />
      <KwButton label="Cancel" severity="secondary" text @click="closeCallback" />
    </template>
  </KwInplace>
</template>
```

Edit a draft, not the saved value. Then Cancel and Escape do not change the saved value.

### Open and close from your code

`v-model:active` is `true` when the content shows.

<div class="vp-raw flex flex-col items-start gap-kw-3 rounded-kw-md border border-kw-border p-kw-4">
  <KwInplace v-model:active="active">
    <template #display>Show the API key</template>
    <template #content><code>kw_test_51Hx…a9F2</code></template>
  </KwInplace>
  <KwButton :label="active ? 'Hide' : 'Show'" size="small" severity="secondary" @click="active = !active" />
</div>

```vue
<KwInplace v-model:active="active">
  <template #display>Show the API key</template>
  <template #content><code>kw_test_51Hx…a9F2</code></template>
</KwInplace>
```

When your code opens the content, the focus does not move. Only a click, Enter or Space moves it.

### Disabled

<div class="vp-raw rounded-kw-md border border-kw-border p-kw-4">
  <KwInplace disabled>
    <template #display>Acme Inc. (read only)</template>
    <template #content><KwInputText aria-label="Company name" /></template>
  </KwInplace>
</div>

```vue
<KwInplace disabled>
  <template #display>Acme Inc. (read only)</template>
  <template #content><KwInputText aria-label="Company name" /></template>
</KwInplace>
```

## Accessibility

The display is a `<div>` with `role="button"`. Its text is its name.

| Key | Function |
| --- | --- |
| <kbd>Tab</kbd> | Moves the focus to the display. |
| <kbd>Enter</kbd>, <kbd>Space</kbd> | Opens the content and moves the focus to its first field. |
| <kbd>Escape</kbd> | In the content: closes it and moves the focus back to the display. |

`KwInplace` changes these PrimeVue 4.5.5 behaviors:

- PrimeVue opens the display only with Enter. `KwInplace` also opens it with Space, as a native button does.
- When it opens, PrimeVue removes the focused display and does not move the focus. So the focus goes to the page. `KwInplace` moves it to the first element in the content that can get the focus.
- PrimeVue has no Escape key. In `KwInplace`, Escape closes the content, unless an element in the content already used Escape (for example an open Select panel). The event stops there, so a Dialog around the Inplace stays open.
- A disabled PrimeVue display stays in the Tab order. In `KwInplace`, it gets `aria-disabled="true"` and `tabindex="-1"`, as a native disabled button.

Other notes:

- If the display has no text (for example only an icon), give it a name: `:pt="{ display: { 'aria-label': 'Edit the company name' } }"`.
- Each field in the content needs a name, for example `aria-label`.
- The root has `aria-live="polite"`, so a screen reader reads the content when it opens.

## Pass Through

Use `pt` to add classes or attributes to each part. Each part has a `data-kw-section` attribute, and the root also has `data-kw-name="inplace"`.

| Section | Element |
| --- | --- |
| `root` | The container. |
| `display` | The button that shows the value. It has `data-p-disabled`. |
| `content` | The container of the editor. |

```vue
<KwInplace :pt="{ display: { class: 'border border-dashed border-kw-border-strong' } }">
  <template #display>Add a description</template>
  <template #content><KwInputText aria-label="Description" /></template>
</KwInplace>
```

To change a Kwenzio class for the same CSS property, add the `!` modifier (for example `px-kw-3!`). Without it, the order in Tailwind's CSS file decides.

To style every inplace in your app, use the global `pt` with the key `inplace`:

```ts
app.use(KwenzioUI, {
  pt: { inplace: { display: { class: "font-semibold" } } },
});
```

## API

`KwInplace` takes all the props, events and slots of [PrimeVue 4's Inplace](https://v4.primevue.org/inplace/#api), with these changes:

| PrimeVue | KwInplace |
| --- | --- |
| `pt` | The Kwenzio `pt` (see [Pass Through](#pass-through)). |
| `ptOptions`, `unstyled`, `dt` | Removed. `KwInplace` is always unstyled, and Kwenzio gives the styles. |
