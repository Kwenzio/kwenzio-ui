<script setup>
import { h } from "vue";
import { KwIconField, KwInputIcon, KwInputText } from "kwenzio-ui";

// a small inline icon for the demos. Use any icon set in your app
const SearchIcon = (props) =>
  h("svg", { ...props, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": 2, "aria-hidden": "true" }, [h("circle", { cx: 11, cy: 11, r: 7 }), h("path", { d: "m20 20-3.5-3.5" })]);
</script>

# IconField

`KwIconField` puts an icon in a text field, at the start or at the end. It wraps PrimeVue's IconField and adds the Kwenzio styles. Use it with [InputIcon](./input-icon).

## When to use

- When an icon makes the purpose of a field clear, for example a magnifier in a search field.

## When not to use

- As the only name of a field. An icon is not a label.

**Related:** [InputIcon](./input-icon), [InputText](./input-text).

## Import

```ts
import { KwIconField, KwInputIcon } from "kwenzio-ui";
```

## Examples

### Start and end

Put a `KwInputIcon` before the field for an icon at the start, and after the field for an icon at the end. The field gets room for the icon. In a right-to-left page, start and end change sides.

<div class="vp-raw flex max-w-sm flex-col gap-kw-3 rounded-kw-md border border-kw-border p-kw-4">
  <KwIconField>
    <KwInputIcon><SearchIcon /></KwInputIcon>
    <KwInputText aria-label="Search" placeholder="Search" fluid />
  </KwIconField>
  <KwIconField>
    <KwInputText aria-label="Search, icon at the end" placeholder="Search" fluid />
    <KwInputIcon><SearchIcon /></KwInputIcon>
  </KwIconField>
</div>

```vue
<KwIconField>
  <KwInputIcon><SearchIcon /></KwInputIcon>
  <KwInputText aria-label="Search" placeholder="Search" />
</KwIconField>
```

Kwenzio gives no default icon. The icon is `1em`, so it follows the text size of the field.

## Accessibility

`KwIconField` renders a `<div>`. It is not interactive.

- The icon is decoration. Give it `aria-hidden="true"`. Give the field its own name.
- The icon does not get clicks or focus, so the field works as usual.

## Pass Through

Use `pt` to add classes or attributes. The root has `data-kw-name="icon-field"` and `data-kw-section="root"`.

| Section | Element |
| --- | --- |
| `root` | The `<div>` element. |

To style every icon field in your app, use the global `pt` with the key `iconField`.

## API

`KwIconField` takes all the props and slots of [PrimeVue 4's IconField](https://v4.primevue.org/iconfield/#api), with these changes:

| PrimeVue | KwIconField |
| --- | --- |
| `pt` | The Kwenzio `pt` (see [Pass Through](#pass-through)). |
| `ptOptions`, `unstyled`, `dt` | Removed. `KwIconField` is always unstyled, and Kwenzio gives the styles. |
