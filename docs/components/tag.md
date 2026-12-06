<script setup>
import { h } from "vue";
import { KwTag } from "kwenzio-ui";

// a small inline icon for the demos. Use any icon set in your app
const StarIcon = (props) =>
  h("svg", { ...props, width: 12, height: 12, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": 2, "stroke-linejoin": "round", "aria-hidden": "true" }, [h("path", { d: "M12 2l3 7h7l-5.5 4.5 2 7.5-6.5-4.5-6.5 4.5 2-7.5L2 9h7z" })]);

const severities = [undefined, "secondary", "success", "info", "warn", "danger", "contrast"];
</script>

# Tag

`KwTag` labels an item with a short word, for example "Paid" or "Beta". It wraps PrimeVue's Tag and adds the Kwenzio styles.

## When to use

- To show the status or category of an item: "Active", "Draft", "Overdue".
- To mark something as new or special: "New", "Beta".

## When not to use

- To show a count. Use [Badge](./badge).
- To show a value that the user can remove. Use [Chip](./chip).
- To filter a list. Use a button or [SelectButton](./select-button).

**Related:** [Badge](./badge), [Chip](./chip).

## Import

```ts
import { KwTag } from "kwenzio-ui";
```

## Examples

### Severities

`severity` sets the color. With no `severity`, the tag is primary.

<div class="vp-raw flex flex-wrap items-center gap-kw-3 rounded-kw-md border border-kw-border p-kw-4">
  <KwTag v-for="s in severities" :key="s ?? 'primary'" :value="s ?? 'primary'" :severity="s" />
</div>

```vue
<KwTag value="Live" />
<KwTag value="Draft" severity="secondary" />
<KwTag value="Paid" severity="success" />
<KwTag value="Info" severity="info" />
<KwTag value="Pending" severity="warn" />
<KwTag value="Overdue" severity="danger" />
<KwTag value="Beta" severity="contrast" />
```

### Rounded and icon

`rounded` gives a pill shape. Put your icon in the `icon` slot, and bind the slot scope to it: `v-bind="scope"`.

<div class="vp-raw flex flex-wrap items-center gap-kw-3 rounded-kw-md border border-kw-border p-kw-4">
  <KwTag value="Rounded" rounded />
  <KwTag value="Featured" severity="warn">
    <template #icon="scope"><StarIcon v-bind="scope" /></template>
  </KwTag>
</div>

```vue
<KwTag value="Rounded" rounded />

<KwTag value="Featured" severity="warn">
  <template #icon="scope">
    <StarIcon v-bind="scope" />
  </template>
</KwTag>
```

## Accessibility

`KwTag` renders a `<span>`. It is not interactive, so it has no keyboard support.

- A screen reader reads the value as text. The color alone does not give the meaning, so the value must say it ("Overdue", not only a red tag).
- Mark decorative icons with `aria-hidden="true"`.

## Pass Through

Use `pt` to add classes or attributes to each part. Each part has a `data-kw-section` attribute, and the root also has `data-kw-name="tag"`.

| Section | Element |
| --- | --- |
| `root` | The `<span>` element. |
| `icon` | The icon. With the `icon` slot, it is in the slot scope. |
| `label` | The value text. |

```vue
<KwTag value="Beta" :pt="{ label: { class: 'uppercase tracking-wide' } }" />
```

To style every tag in your app, use the global `pt` with the key `tag`:

```ts
app.use(KwenzioUI, {
  pt: { tag: { root: { class: "font-bold" } } },
});
```

## API

`KwTag` takes all the props and slots of [PrimeVue 4's Tag](https://v4.primevue.org/tag/#api), with these changes:

| PrimeVue | KwTag |
| --- | --- |
| `pt` | The Kwenzio `pt` (see [Pass Through](#pass-through)). |
| `ptOptions`, `unstyled`, `dt` | Removed. `KwTag` is always unstyled, and Kwenzio gives the styles. |
| `icon` slot | Has a scope with the icon's classes and attributes. PrimeVue's slot has no scope. |
