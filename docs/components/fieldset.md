<script setup>
import { ref } from "vue";
import { KwFieldset, KwInputText } from "kwenzio-ui";

const collapsed = ref(false);
</script>

# Fieldset

`KwFieldset` groups related form fields under a legend. With `toggleable`, the legend shows and hides the fields. It wraps PrimeVue's Fieldset and adds the Kwenzio styles.

## When to use

- To group the fields of one topic in a form, for example a billing address.
- With `toggleable`, for optional or advanced fields.

## When not to use

- For content that is not a group of fields. Use [Panel](./panel).
- For a group of radio buttons with a label, a plain `<fieldset>` with a `<legend>` is enough.

**Related:** [Panel](./panel), [Accordion](./accordion), [InputText](./input-text).

## Import

```ts
import { KwFieldset } from "kwenzio-ui";
```

## Examples

### Basic

`legend` is the label of the group.

<div class="vp-raw max-w-lg">
  <KwFieldset legend="Billing address">
    <div class="flex flex-col gap-kw-3">
      <KwInputText aria-label="Street" placeholder="Street" fluid />
      <KwInputText aria-label="City" placeholder="City" fluid />
    </div>
  </KwFieldset>
</div>

```vue
<KwFieldset legend="Billing address">
  <KwInputText v-model="street" aria-label="Street" fluid />
  <KwInputText v-model="city" aria-label="City" fluid />
</KwFieldset>
```

### Toggleable

`toggleable` makes the legend a button. `v-model:collapsed` is `true` when the fields are hidden.

<div class="vp-raw flex max-w-lg flex-col gap-kw-4">
  <KwFieldset v-model:collapsed="collapsed" legend="Advanced settings" toggleable>
    <p class="m-0">These settings change how invoices are sent.</p>
  </KwFieldset>
  <KwFieldset legend="Notes" toggleable collapsed>
    <p class="m-0">Notes for the team.</p>
  </KwFieldset>
</div>

```vue
<KwFieldset v-model:collapsed="collapsed" legend="Advanced settings" toggleable>
  …
</KwFieldset>
```

The icons are Lucide's `Minus` and `Plus`. To use other icons, give the `toggleicon` slot, and bind its scope to get the styles: `<template #toggleicon="{ collapsed, ...attrs }"><ChevronDown v-bind="attrs" /></template>`.

## Accessibility

`KwFieldset` renders a `<fieldset>` and a `<legend>`, so a screen reader reads the legend as the name of the group.

| Key | Action |
| --- | --- |
| <kbd>Tab</kbd> | Moves focus to the legend button, with `toggleable`. A focus ring shows. Then it moves to the fields. |
| <kbd>Enter</kbd> <kbd>Space</kbd> | Shows or hides the fields. |

- The legend button has `aria-expanded` and `aria-controls`. Its name is the `legend`.
- With the `legend` slot, the slot gives the content of the legend. With `toggleable`, put a `<button>` in it and call `toggleCallback` from the slot scope.

## Pass Through

Use `pt` to add classes or attributes to each part. Each part has a `data-kw-section` attribute, and the root also has `data-kw-name="fieldset"`. The `data-p` attribute of the root and the legend has `toggleable`.

| Section | Element |
| --- | --- |
| `root` | The `<fieldset>`. |
| `legend` | The `<legend>`. |
| `legendLabel` | The legend text. |
| `toggleButton` | The legend button, with `toggleable`. |
| `toggleIcon` | Its icon. |
| `contentContainer` | The region that shows and hides. |
| `contentWrapper` | The box around the content. |
| `content` | The default slot. |

```vue
<KwFieldset legend="Billing address" :pt="{ root: { class: 'bg-kw-surface' } }">…</KwFieldset>
```

To style every fieldset in your app, use the global `pt` with the key `fieldset`.

## API

`KwFieldset` takes all the props, slots and events of [PrimeVue 4's Fieldset](https://v4.primevue.org/fieldset/#api), with these changes:

| PrimeVue | KwFieldset |
| --- | --- |
| `pt` | The Kwenzio `pt` (see [Pass Through](#pass-through)). |
| `ptOptions`, `unstyled`, `dt` | Removed. `KwFieldset` is always unstyled, and Kwenzio gives the styles. |
| `toggleicon` slot | Its scope also has the icon's classes and attributes. |
