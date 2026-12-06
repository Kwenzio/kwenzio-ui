<script setup>
import { KwBadge, KwButton } from "kwenzio-ui";

const severities = [undefined, "secondary", "success", "info", "warn", "danger", "contrast"];
</script>

# Badge

`KwBadge` shows a small count or status, for example "3" new messages. It wraps PrimeVue's Badge and adds the Kwenzio styles.

## When to use

- To show a count next to an item: unread messages, open tasks, new notifications.
- To mark that something has news, with a small dot and no value.

## When not to use

- To label or categorize an item with a word. Use [Tag](./tag).
- To show a value that the user can remove. Use [Chip](./chip).

**Related:** [Tag](./tag), [Button](./button) (its `badge` prop).

## Import

```ts
import { KwBadge } from "kwenzio-ui";
```

## Examples

### Severities

`severity` sets the color. With no `severity`, the badge is primary.

<div class="vp-raw flex flex-wrap items-center gap-kw-3 rounded-kw-md border border-kw-border p-kw-4">
  <KwBadge v-for="s in severities" :key="s ?? 'primary'" :value="s ?? 'primary'" :severity="s" />
</div>

```vue
<KwBadge value="2" />
<KwBadge value="2" severity="secondary" />
<KwBadge value="2" severity="success" />
<KwBadge value="2" severity="info" />
<KwBadge value="2" severity="warn" />
<KwBadge value="2" severity="danger" />
<KwBadge value="2" severity="contrast" />
```

### Sizes and dot

`size` is `small`, `large` or `xlarge`. A badge with no `value` is a small dot.

<div class="vp-raw flex flex-wrap items-center gap-kw-3 rounded-kw-md border border-kw-border p-kw-4">
  <KwBadge value="2" size="small" />
  <KwBadge value="2" />
  <KwBadge value="2" size="large" />
  <KwBadge value="2" size="xlarge" />
  <KwBadge value="99+" />
  <KwBadge severity="danger" />
</div>

```vue
<KwBadge value="2" size="small" />
<KwBadge value="2" />
<KwBadge value="2" size="large" />
<KwBadge value="2" size="xlarge" />
<KwBadge value="99+" />
<KwBadge severity="danger" /> <!-- dot -->
```

### In a button

`KwButton` has a `badge` prop. The inner badge gets the `KwBadge` styles.

<div class="vp-raw flex flex-wrap items-center gap-kw-3 rounded-kw-md border border-kw-border p-kw-4">
  <KwButton label="Inbox" badge="3" badge-severity="contrast" />
  <KwButton label="Alerts" badge="12" badge-severity="danger" variant="outlined" />
</div>

```vue
<KwButton label="Inbox" badge="3" badge-severity="contrast" />
<KwButton label="Alerts" badge="12" badge-severity="danger" variant="outlined" />
```

## Accessibility

`KwBadge` renders a `<span>`. It is not interactive, so it has no keyboard support.

- A screen reader reads the value as text, with no context. Make the context clear in the nearby text, or add a hidden text, for example `<span class="sr-only">unread messages</span>`.
- A dot has no text. If the dot gives important information, say the same thing in text.
- In a `KwButton`, PrimeVue adds the badge value to the button's name: "Inbox 3".

## Pass Through

Use `pt` to add classes or attributes. The root has `data-kw-name="badge"` and `data-kw-section="root"`.

| Section | Element |
| --- | --- |
| `root` | The `<span>` element. |

```vue
<KwBadge value="New" :pt="{ root: { class: 'uppercase' } }" />
```

To style every badge in your app, and the badges in buttons, use the global `pt` with the key `badge`:

```ts
app.use(KwenzioUI, {
  pt: { badge: { root: { class: "font-bold" } } },
});
```

## API

`KwBadge` takes all the props and slots of [PrimeVue 4's Badge](https://v4.primevue.org/badge/#api), with these changes:

| PrimeVue | KwBadge |
| --- | --- |
| `pt` | The Kwenzio `pt` (see [Pass Through](#pass-through)). |
| `ptOptions`, `unstyled`, `dt` | Removed. `KwBadge` is always unstyled, and Kwenzio gives the styles. |
