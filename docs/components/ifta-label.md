<script setup>
import { KwIftaLabel, KwInputText } from "kwenzio-ui";
</script>

# IftaLabel

`KwIftaLabel` shows the label of a field at the top line in the field ("in field, top aligned"). It wraps PrimeVue's IftaLabel and adds the Kwenzio styles.

## When to use

- In a compact form, when the label must always show, also with a value or a placeholder.

## When not to use

- When the label must move. Use [FloatLabel](./float-label).

**Related:** [FloatLabel](./float-label), [InputText](./input-text), [Textarea](./textarea).

## Import

```ts
import { KwIftaLabel } from "kwenzio-ui";
```

## Examples

Put the field first and the `<label>` after it. The field is taller, to make room for the label.

<div class="vp-raw flex max-w-sm flex-col gap-kw-3 rounded-kw-md border border-kw-border p-kw-4 font-kw-body">
  <KwIftaLabel>
    <KwInputText id="doc-ifta-email" placeholder="jane@example.com" fluid />
    <label for="doc-ifta-email">Email</label>
  </KwIftaLabel>
  <KwIftaLabel>
    <KwInputText id="doc-ifta-invalid" invalid model-value="not-an-email" fluid />
    <label for="doc-ifta-invalid">Invalid</label>
  </KwIftaLabel>
</div>

```vue
<KwIftaLabel>
  <KwInputText id="email" v-model="email" />
  <label for="email">Email</label>
</KwIftaLabel>
```

## Accessibility

`KwIftaLabel` renders a `<span>`. It is not interactive. The `<label for="…">` gives the field its name. The label has the primary color when the field has focus, and the error color when it is invalid.

## Pass Through

Use `pt` to add classes or attributes. The root has `data-kw-name="ifta-label"` and `data-kw-section="root"`. The styles of the label are on the root, with selectors for the child `<label>`.

| Section | Element |
| --- | --- |
| `root` | The `<span>` element. |

To style every IftaLabel in your app, use the global `pt` with the key `iftaLabel`.

## API

`KwIftaLabel` takes all the props and slots of [PrimeVue 4's IftaLabel](https://v4.primevue.org/iftalabel/#api), with these changes:

| PrimeVue | KwIftaLabel |
| --- | --- |
| `pt` | The Kwenzio `pt` (see [Pass Through](#pass-through)). |
| `ptOptions`, `unstyled`, `dt` | Removed. `KwIftaLabel` is always unstyled, and Kwenzio gives the styles. |
