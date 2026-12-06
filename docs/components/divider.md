<script setup>
import { KwDivider } from "kwenzio-ui";
</script>

# Divider

`KwDivider` is a line that separates content, with optional text in it. It wraps PrimeVue's Divider and adds the Kwenzio styles.

## When to use

- To separate 2 groups of content in a form, a menu or a card.
- To show a short word between 2 choices, for example "or" between 2 sign-in methods.

## When not to use

- To add space only. Use margin or `gap`.
- To separate items in a list. Use a border on the items.

**Related:** [Card](./card).

## Import

```ts
import { KwDivider } from "kwenzio-ui";
```

## Examples

### Horizontal

Put text in the default slot. `align` is `left`, `center` or `right`. `type` is `solid` (default), `dashed` or `dotted`.

<div class="vp-raw rounded-kw-md border border-kw-border p-kw-4">
  <p class="m-0">Above</p>
  <KwDivider />
  <p class="m-0">Below</p>
  <KwDivider>or</KwDivider>
  <KwDivider align="left">Start</KwDivider>
  <KwDivider align="right" type="dashed">End</KwDivider>
  <KwDivider type="dotted" />
</div>

```vue
<KwDivider />
<KwDivider>or</KwDivider>
<KwDivider align="left">Start</KwDivider>
<KwDivider align="right" type="dashed">End</KwDivider>
<KwDivider type="dotted" />
```

`left` and `right` are the start and the end: in a right-to-left page, `left` is on the right.

### Vertical

`layout="vertical"` makes a vertical line. Its parent must be a flex row, and the line is as tall as the row. `align` is `top`, `center` or `bottom`.

<div class="vp-raw flex h-24 rounded-kw-md border border-kw-border p-kw-4">
  <span>One</span>
  <KwDivider layout="vertical" />
  <span>Two</span>
  <KwDivider layout="vertical">or</KwDivider>
  <span>Three</span>
</div>

```vue
<div class="flex h-24">
  <span>One</span>
  <KwDivider layout="vertical" />
  <span>Two</span>
  <KwDivider layout="vertical">or</KwDivider>
  <span>Three</span>
</div>
```

## Accessibility

`KwDivider` renders a `<div>` with `role="separator"` and `aria-orientation`. It is not interactive, so it has no keyboard support.

- A screen reader can announce the separator. If the divider is only decoration, add `aria-hidden="true"`.

## Pass Through

Use `pt` to add classes or attributes to each part. Each part has a `data-kw-section` attribute, and the root also has `data-kw-name="divider"`.

| Section | Element |
| --- | --- |
| `root` | The `<div>` element. The lines are its `before:` and `after:` pseudo-elements. |
| `content` | The text, with the default slot. |

```vue
<KwDivider :pt="{ content: { class: 'uppercase tracking-wide' } }">or</KwDivider>
```

To style every divider in your app, use the global `pt` with the key `divider`:

```ts
app.use(KwenzioUI, {
  pt: { divider: { content: { class: "font-semibold" } } },
});
```

## API

`KwDivider` takes all the props and slots of [PrimeVue 4's Divider](https://v4.primevue.org/divider/#api), with these changes:

| PrimeVue | KwDivider |
| --- | --- |
| `pt` | The Kwenzio `pt` (see [Pass Through](#pass-through)). |
| `ptOptions`, `unstyled`, `dt` | Removed. `KwDivider` is always unstyled, and Kwenzio gives the styles. |
