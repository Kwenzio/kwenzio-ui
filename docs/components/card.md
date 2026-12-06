<script setup>
import { KwButton, KwCard } from "kwenzio-ui";

// a small inline image for the demos. Use your own in your app
const banner = "data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 640 240%22%3E%3Cdefs%3E%3ClinearGradient id=%22g%22 x1=%220%22 y1=%220%22 x2=%221%22 y2=%221%22%3E%3Cstop offset=%220%22 stop-color=%22%232c2c54%22/%3E%3Cstop offset=%221%22 stop-color=%22%23880c3f%22/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width=%22640%22 height=%22240%22 fill=%22url%28%23g%29%22/%3E%3C/svg%3E";
</script>

# Card

`KwCard` is a box that groups content about one subject, with a title, a body and actions. It wraps PrimeVue's Card and adds the Kwenzio styles.

## When to use

- To group the content and the actions of one item: a plan, a project, a setting.
- To show items in a grid, where each item has the same parts.

## When not to use

- To show a number with a label. Use StatCard (coming soon).
- To show a message about the page. Use [Message](./message).
- To add a border to a page section only. Use a `<section>` with a border.

**Related:** [Divider](./divider), [Message](./message).

## Import

```ts
import { KwCard } from "kwenzio-ui";
```

## Examples

### Basic

Each part is a slot: `title`, `subtitle`, `content` and `footer`. Give only the slots that you need.

<div class="vp-raw rounded-kw-md border border-kw-border p-kw-4">
  <KwCard class="max-w-sm">
    <template #title>Pro plan</template>
    <template #subtitle>Billed monthly</template>
    <template #content>
      <p class="m-0">Unlimited projects, priority support and audit logs.</p>
    </template>
    <template #footer>
      <KwButton label="Upgrade" />
      <KwButton label="Compare" variant="text" severity="secondary" />
    </template>
  </KwCard>
</div>

```vue
<KwCard class="max-w-sm">
  <template #title>Pro plan</template>
  <template #subtitle>Billed monthly</template>
  <template #content>
    <p>Unlimited projects, priority support and audit logs.</p>
  </template>
  <template #footer>
    <KwButton label="Upgrade" />
    <KwButton label="Compare" variant="text" severity="secondary" />
  </template>
</KwCard>
```

### Header image

The `header` slot is above the body, with no padding. Use it for an image.

<div class="vp-raw rounded-kw-md border border-kw-border p-kw-4">
  <KwCard class="max-w-sm">
    <template #header><img :src="banner" alt="" class="block h-32 w-full object-cover" /></template>
    <template #title>Team workspace</template>
    <template #content><p class="m-0">Share projects with your team.</p></template>
  </KwCard>
</div>

```vue
<KwCard class="max-w-sm">
  <template #header>
    <img src="/images/team.jpg" alt="" class="block h-32 w-full object-cover" />
  </template>
  <template #title>Team workspace</template>
  <template #content>
    <p>Share projects with your team.</p>
  </template>
</KwCard>
```

## Accessibility

`KwCard` renders `<div>` elements. It is not interactive, so it has no keyboard support. The buttons and links in it keep their own keyboard support.

- The `title` slot is a `<div>`, not a heading. To put the card in the page outline, put a heading in the slot: `<template #title><h3>Pro plan</h3></template>`.
- A decorative header image needs `alt=""`.
- To make the whole card clickable, do not wrap it in `<a>`. Put a link in the title, and make the link cover the card with CSS.

## Pass Through

Use `pt` to add classes or attributes to each part. Each part has a `data-kw-section` attribute, and the root also has `data-kw-name="card"`.

| Section | Element |
| --- | --- |
| `root` | The card. |
| `header` | The `header` slot. |
| `body` | The box around the caption, the content and the footer. |
| `caption` | The box around the title and the subtitle. |
| `title` | The `title` slot. |
| `subtitle` | The `subtitle` slot. |
| `content` | The `content` slot. |
| `footer` | The `footer` slot. |

```vue
<KwCard :pt="{ root: { class: 'shadow-kw-md!' } }">…</KwCard>
```

To style every card in your app, use the global `pt` with the key `card`:

```ts
app.use(KwenzioUI, {
  pt: { card: { footer: { class: "justify-end" } } },
});
```

## API

`KwCard` takes all the props and slots of [PrimeVue 4's Card](https://v4.primevue.org/card/#api), with these changes:

| PrimeVue | KwCard |
| --- | --- |
| `pt` | The Kwenzio `pt` (see [Pass Through](#pass-through)). |
| `ptOptions`, `unstyled`, `dt` | Removed. `KwCard` is always unstyled, and Kwenzio gives the styles. |
