<script setup>
import { KwProgressSpinner } from "kwenzio-ui";
</script>

# ProgressSpinner

`KwProgressSpinner` is a turning circle that shows that something loads. It wraps PrimeVue's ProgressSpinner and adds the Kwenzio styles.

## When to use

- For a wait of unknown length in a small area: a panel, a table, a dialog.

## When not to use

- In a button. Use the `loading` prop of [Button](./button).
- When you know how much of the work is done. Use [ProgressBar](./progress-bar).
- For a page that loads, when you know the layout. Use [Skeleton](./skeleton).

**Related:** [ProgressBar](./progress-bar), [Skeleton](./skeleton).

## Import

```ts
import { KwProgressSpinner } from "kwenzio-ui";
```

## Examples

### Basic

The spinner turns in the primary color. `stroke-width` sets the line width, and `animation-duration` sets the time for one turn (default `2s`). Change the size with `pt`.

<div class="vp-raw flex flex-wrap items-center gap-kw-3 rounded-kw-md border border-kw-border p-kw-4">
  <KwProgressSpinner aria-label="Loading" />
  <KwProgressSpinner aria-label="Loading" stroke-width="6" :pt="{ root: { class: 'size-kw-5!' } }" />
</div>

```vue
<KwProgressSpinner aria-label="Loading" />
<KwProgressSpinner aria-label="Loading" stroke-width="6" :pt="{ root: { class: 'size-kw-5!' } }" />
```

When the user's system asks for reduced motion, the spinner still turns: it is the only sign that the work continues. Do not show it for a long time. For a long task, use [ProgressBar](./progress-bar).

## Accessibility

`KwProgressSpinner` renders a `<div>` with `role="progressbar"`. It is not interactive, so it has no keyboard support.

- A spinner needs a name. Give `aria-label`, for example "Loading".
- Put `aria-busy="true"` on the region that loads, and remove it when the content is there.

## Pass Through

Use `pt` to add classes or attributes to each part. Each part has a `data-kw-section` attribute, and the root also has `data-kw-name="progress-spinner"`.

| Section | Element |
| --- | --- |
| `root` | The `<div>` element. It sets the size. |
| `spin` | The `<svg>` that turns. |
| `circle` | The `<circle>`. It sets the color. |

```vue
<KwProgressSpinner aria-label="Loading" :pt="{ circle: { class: 'stroke-kw-fg!' } }" />
```

To style every spinner in your app, use the global `pt` with the key `progressSpinner`:

```ts
app.use(KwenzioUI, {
  pt: { progressSpinner: { root: { class: "size-kw-6!" } } },
});
```

## API

`KwProgressSpinner` takes all the props of [PrimeVue 4's ProgressSpinner](https://v4.primevue.org/progressspinner/#api), with these changes:

| PrimeVue | KwProgressSpinner |
| --- | --- |
| `pt` | The Kwenzio `pt` (see [Pass Through](#pass-through)). |
| `ptOptions`, `unstyled`, `dt` | Removed. `KwProgressSpinner` is always unstyled, and Kwenzio gives the styles. |
