<script setup>
import { KwProgressBar } from "kwenzio-ui";
</script>

# ProgressBar

`KwProgressBar` shows how much of a task is done, for example an upload. It wraps PrimeVue's ProgressBar and adds the Kwenzio styles.

## When to use

- When you know how much of the work is done: an upload, an import, the steps of a setup.
- In `indeterminate` mode, for a long task when you do not know how much is done.

## When not to use

- For a short wait (less than about 1 second). Show nothing, or use the `loading` prop of [Button](./button).
- For a page that loads. Use [Skeleton](./skeleton).

**Related:** [ProgressSpinner](./progress-spinner), [Skeleton](./skeleton).

## Import

```ts
import { KwProgressBar } from "kwenzio-ui";
```

## Examples

### Determinate

`value` is a number from 0 to 100. The bar shows the value as a percent. `:show-value="false"` hides it.

<div class="vp-raw flex flex-col gap-kw-3 rounded-kw-md border border-kw-border p-kw-4">
  <KwProgressBar :value="40" aria-label="Upload" />
  <KwProgressBar :value="40" :show-value="false" aria-label="Upload" />
</div>

```vue
<KwProgressBar :value="40" aria-label="Upload" />
<KwProgressBar :value="40" :show-value="false" aria-label="Upload" />
```

To show other text, use the default slot: `<KwProgressBar :value="3" aria-label="Import">3 of 10</KwProgressBar>`. Then calculate `value` as a percent.

### Indeterminate

`mode="indeterminate"` shows a bar that moves. When the user's system asks for reduced motion, the bar fills and does not move. In a right-to-left page, it moves from right to left.

<div class="vp-raw flex flex-col gap-kw-3 rounded-kw-md border border-kw-border p-kw-4">
  <KwProgressBar mode="indeterminate" aria-label="Loading" />
</div>

```vue
<KwProgressBar mode="indeterminate" aria-label="Loading" />
```

## Accessibility

`KwProgressBar` renders a `<div>` with `role="progressbar"`, `aria-valuemin="0"`, `aria-valuemax="100"` and `aria-valuenow`. It is not interactive, so it has no keyboard support.

- A progress bar needs a name. Give `aria-label` (for example "Upload"), or `aria-labelledby` with the id of a visible label.
- A screen reader does not announce each change of the value. When the task completes, tell the user with a visible message, for example a [Message](./message).

## Pass Through

Use `pt` to add classes or attributes to each part. Each part has a `data-kw-section` attribute, and the root also has `data-kw-name="progress-bar"`.

| Section | Element |
| --- | --- |
| `root` | The track. |
| `value` | The filled part. |
| `label` | The value text, in determinate mode. |

```vue
<KwProgressBar :value="40" aria-label="Upload" :pt="{ value: { class: 'bg-kw-success!' } }" />
```

To style every progress bar in your app, use the global `pt` with the key `progressBar`:

```ts
app.use(KwenzioUI, {
  pt: { progressBar: { root: { class: "h-kw-2!" } } },
});
```

## API

`KwProgressBar` takes all the props and slots of [PrimeVue 4's ProgressBar](https://v4.primevue.org/progressbar/#api), with these changes:

| PrimeVue | KwProgressBar |
| --- | --- |
| `pt` | The Kwenzio `pt` (see [Pass Through](#pass-through)). |
| `ptOptions`, `unstyled`, `dt` | Removed. `KwProgressBar` is always unstyled, and Kwenzio gives the styles. |
