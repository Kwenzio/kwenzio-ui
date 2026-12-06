<script setup>
import { KwFloatLabel, KwInputText } from "kwenzio-ui";
</script>

# FloatLabel

`KwFloatLabel` shows the label of a field in the field, as a placeholder. When the field gets focus or a value, the label moves up. It wraps PrimeVue's FloatLabel and adds the Kwenzio styles.

## When to use

- In a compact form, where a label above each field takes too much space.

## When not to use

- When the user must see the label and an example value at the same time. Use a label above the field, or [IftaLabel](./ifta-label).

**Related:** [IftaLabel](./ifta-label), [InputText](./input-text), [Textarea](./textarea).

## Import

```ts
import { KwFloatLabel } from "kwenzio-ui";
```

## Examples

### Variants

Put the field first and the `<label>` after it. `variant` sets where the label goes: `over` (the default) moves it above the field, `in` moves it to the top line in the field, and `on` moves it onto the border. Click a field to see it.

<div class="vp-raw flex max-w-sm flex-col gap-kw-6 rounded-kw-md border border-kw-border p-kw-4 pt-kw-6 font-kw-body">
  <KwFloatLabel>
    <KwInputText id="doc-fl-over" fluid />
    <label for="doc-fl-over">Over</label>
  </KwFloatLabel>
  <KwFloatLabel variant="in">
    <KwInputText id="doc-fl-in" fluid />
    <label for="doc-fl-in">In</label>
  </KwFloatLabel>
  <KwFloatLabel variant="on">
    <KwInputText id="doc-fl-on" fluid model-value="jane@example.com" />
    <label for="doc-fl-on">On</label>
  </KwFloatLabel>
</div>

```vue
<KwFloatLabel variant="on">
  <KwInputText id="email" v-model="email" />
  <label for="email">Email</label>
</KwFloatLabel>
```

The label stays up when the field has a value. When the field is invalid, the label has the error color.

## Accessibility

`KwFloatLabel` renders a `<span>`. It is not interactive. The `<label for="…">` gives the field its name, so a screen reader reads it as usual.

- Always use a `<label>` with `for`, not a placeholder.
- Do not give the field a `placeholder`: it and the label are in the same place.

## Pass Through

Use `pt` to add classes or attributes. The root has `data-kw-name="float-label"` and `data-kw-section="root"`. The styles of the label are on the root, with selectors for the child `<label>`.

| Section | Element |
| --- | --- |
| `root` | The `<span>` element. |

```vue
<KwFloatLabel :pt="{ root: { class: '[&>label]:font-semibold' } }">…</KwFloatLabel>
```

To style every float label in your app, use the global `pt` with the key `floatLabel`.

## API

`KwFloatLabel` takes all the props and slots of [PrimeVue 4's FloatLabel](https://v4.primevue.org/floatlabel/#api), with these changes:

| PrimeVue | KwFloatLabel |
| --- | --- |
| `pt` | The Kwenzio `pt` (see [Pass Through](#pass-through)). |
| `ptOptions`, `unstyled`, `dt` | Removed. `KwFloatLabel` is always unstyled, and Kwenzio gives the styles. |
