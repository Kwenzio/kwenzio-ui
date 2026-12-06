<script setup>
import { KwSkeleton } from "kwenzio-ui";
</script>

# Skeleton

`KwSkeleton` is a gray placeholder that shows the shape of content while it loads. It wraps PrimeVue's Skeleton and adds the Kwenzio styles.

## When to use

- While a page or a card loads, to show where the content will be.
- When the load takes about 1 second or more, and the layout of the content is known.

## When not to use

- For an action that the user started, for example a save. Use the `loading` prop of [Button](./button), or [ProgressSpinner](./progress-spinner).
- When you know how much of the work is done. Use [ProgressBar](./progress-bar).

**Related:** [ProgressSpinner](./progress-spinner), [ProgressBar](./progress-bar).

## Import

```ts
import { KwSkeleton } from "kwenzio-ui";
```

## Examples

### Card placeholder

`width`, `height` and `size` take any CSS length. `shape="circle"` makes a circle. Put the skeletons in the same layout as the real content.

<div class="vp-raw rounded-kw-md border border-kw-border p-kw-4">
  <div class="flex max-w-sm flex-col gap-kw-3">
    <div class="flex items-center gap-kw-3">
      <KwSkeleton shape="circle" size="3rem" />
      <div class="flex flex-1 flex-col gap-kw-2">
        <KwSkeleton width="60%" />
        <KwSkeleton width="40%" />
      </div>
    </div>
    <KwSkeleton height="8rem" />
  </div>
</div>

```vue
<div class="flex items-center gap-kw-3">
  <KwSkeleton shape="circle" size="3rem" />
  <div class="flex flex-1 flex-col gap-kw-2">
    <KwSkeleton width="60%" />
    <KwSkeleton width="40%" />
  </div>
</div>
<KwSkeleton height="8rem" />
```

### No animation

The skeleton pulses. `animation="none"` stops it. When the user's system asks for reduced motion, the pulse stops automatically.

<div class="vp-raw rounded-kw-md border border-kw-border p-kw-4">
  <KwSkeleton width="12rem" animation="none" />
</div>

```vue
<KwSkeleton width="12rem" animation="none" />
```

## Accessibility

`KwSkeleton` renders a `<div>` with `aria-hidden="true"`. Screen readers do not see it.

- Tell screen reader users that the content loads. Put `aria-busy="true"` on the region that loads, and remove it when the content is there.

```vue
<section :aria-busy="loading || undefined">
  <KwSkeleton v-if="loading" height="8rem" />
  <ProjectList v-else :projects="projects" />
</section>
```

## Pass Through

Use `pt` to add classes or attributes. The root has `data-kw-name="skeleton"` and `data-kw-section="root"`.

| Section | Element |
| --- | --- |
| `root` | The `<div>` element. |

```vue
<KwSkeleton height="8rem" :pt="{ root: { class: 'rounded-kw-lg!' } }" />
```

To style every skeleton in your app, use the global `pt` with the key `skeleton`:

```ts
app.use(KwenzioUI, {
  pt: { skeleton: { root: { class: "bg-kw-surface!" } } },
});
```

## API

`KwSkeleton` takes all the props of [PrimeVue 4's Skeleton](https://v4.primevue.org/skeleton/#api), with these changes:

| PrimeVue | KwSkeleton |
| --- | --- |
| `pt` | The Kwenzio `pt` (see [Pass Through](#pass-through)). |
| `ptOptions`, `unstyled`, `dt` | Removed. `KwSkeleton` is always unstyled, and Kwenzio gives the styles. |
| `animation` | The default `"wave"` shows a pulse. `"none"` stops it. |
