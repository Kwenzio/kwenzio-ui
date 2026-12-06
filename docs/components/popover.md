<script setup>
import { ref } from "vue";
import { KwButton, KwPopover } from "kwenzio-ui";

const share = ref();
</script>

# Popover

`KwPopover` shows a small panel next to a button, for example a share panel. It wraps PrimeVue's Popover and adds the Kwenzio styles.

## When to use

- For a few actions or details about one element, which the user opens with a click.
- For content that can have interactive parts, for example a link and a button.

## When not to use

- For a short hint on hover. Use [vKwTooltip](./tooltip).
- For a task that must have the full attention of the user. Use [Dialog](./dialog).

**Related:** [vKwTooltip](./tooltip), [Dialog](./dialog).

## Import

```ts
import { KwPopover } from "kwenzio-ui";
```

## Examples

### Basic

Get the popover with a template ref, and call `toggle(event)` from the button. The popover opens below the button, or above it when there is no space below. `show(event)` and `hide()` also work.

<div class="vp-raw rounded-kw-md border border-kw-border p-kw-4">
  <KwButton label="Share" severity="secondary" @click="share.toggle($event)" />
  <KwPopover ref="share" aria-label="Share">
    <p class="m-0 mb-kw-2 font-semibold">Share this project</p>
    <p class="m-0 text-kw-body-sm text-kw-fg-muted">People with the link can view it.</p>
  </KwPopover>
</div>

```vue
<script setup>
import { useTemplateRef } from "vue";
const share = useTemplateRef("share");
</script>

<template>
  <KwButton label="Share" @click="share.toggle($event)" />
  <KwPopover ref="share" aria-label="Share">
    <p>Share this project</p>
  </KwPopover>
</template>
```

## Accessibility

`KwPopover` renders a `<div>` with `role="dialog"`.

| Key | Action |
| --- | --- |
| <kbd>Tab</kbd> | Moves focus through the popover content. The focus stays in the popover. |
| <kbd>Escape</kbd> | Closes the popover. In the content, the focus also goes back to the button. |

- Give the popover a name: `aria-label` or `aria-labelledby`.
- The focus does not move into the popover when it opens. To move it, give one element in the content the `autofocus` attribute.
- A click outside the popover closes it. `:dismissable="false"` stops this.

## Pass Through

Use `pt` to add classes or attributes to each part. Each part has a `data-kw-section` attribute, and the root also has `data-kw-name="popover"`.

| Section | Element |
| --- | --- |
| `root` | The popover `<div>`. It has `data-p-popover-flipped="true"` when it is above the button. |
| `content` | The box around the content. |

```vue
<KwPopover ref="details" :pt="{ content: { class: 'p-kw-2!' } }">...</KwPopover>
```

To style every popover in your app, use the global `pt` with the key `popover`:

```ts
app.use(KwenzioUI, {
  pt: { popover: { root: { class: "max-w-sm" } } },
});
```

## API

`KwPopover` takes all the props, slots, events and methods of [PrimeVue 4's Popover](https://v4.primevue.org/popover/#api), with these changes:

| PrimeVue | KwPopover |
| --- | --- |
| `pt` | The Kwenzio `pt` (see [Pass Through](#pass-through)). |
| `ptOptions`, `unstyled`, `dt` | Removed. `KwPopover` is always unstyled, and Kwenzio gives the styles. |
