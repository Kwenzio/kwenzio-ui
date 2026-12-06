<script setup>
import { h } from "vue";
import { KwAvatar } from "kwenzio-ui";

// a small inline icon and photo for the demos. Use your own in your app
const StarIcon = (props) =>
  h("svg", { ...props, width: 16, height: 16, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": 2, "stroke-linejoin": "round", "aria-hidden": "true" }, [h("path", { d: "M12 2l3 7h7l-5.5 4.5 2 7.5-6.5-4.5-6.5 4.5 2-7.5L2 9h7z" })]);
const photo = "data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 96 96%22%3E%3Crect width=%2296%22 height=%2296%22 fill=%22%23f6ad86%22/%3E%3Ccircle cx=%2248%22 cy=%2238%22 r=%2216%22 fill=%22%232c2c54%22/%3E%3Cpath d=%22M16 96a32 28 0 0 1 64 0z%22 fill=%22%232c2c54%22/%3E%3C/svg%3E";
</script>

# Avatar

`KwAvatar` shows a person or an item as a small picture, initials or an icon. It wraps PrimeVue's Avatar and adds the Kwenzio styles.

## When to use

- To show who owns, made or is assigned to an item: in a list, a comment or a header.
- To show initials when there is no photo.

## When not to use

- To show a large picture or a logo. Use an `<img>`.
- To show a removable person in a list of selected values. Use [Chip](./chip) with `image`.

**Related:** [AvatarGroup](./avatar-group), [Chip](./chip).

## Import

```ts
import { KwAvatar } from "kwenzio-ui";
```

## Examples

### Label, image and icon

Give a `label` (initials), an `image` or an icon in the `icon` slot. Bind the slot scope to the icon: `v-bind="scope"`.

<div class="vp-raw flex flex-wrap items-center gap-kw-3 rounded-kw-md border border-kw-border p-kw-4">
  <KwAvatar label="JD" aria-label="Jane Doe" />
  <KwAvatar :image="photo" aria-label="Jane Doe" />
  <KwAvatar aria-label="Favorite">
    <template #icon="scope"><StarIcon v-bind="scope" /></template>
  </KwAvatar>
</div>

```vue
<KwAvatar label="JD" aria-label="Jane Doe" />
<KwAvatar image="/photos/jane.jpg" aria-label="Jane Doe" />
<KwAvatar aria-label="Favorite">
  <template #icon="scope">
    <StarIcon v-bind="scope" />
  </template>
</KwAvatar>
```

### Sizes and shapes

`size` is `large` or `xlarge`. `shape="circle"` makes it round. With no `shape`, it is a rounded square.

<div class="vp-raw flex flex-wrap items-center gap-kw-3 rounded-kw-md border border-kw-border p-kw-4">
  <KwAvatar label="JD" aria-label="Jane Doe" />
  <KwAvatar label="JD" size="large" aria-label="Jane Doe" />
  <KwAvatar label="JD" size="xlarge" aria-label="Jane Doe" />
  <KwAvatar label="JD" shape="circle" aria-label="Jane Doe" />
  <KwAvatar label="JD" shape="circle" size="large" aria-label="Jane Doe" />
  <KwAvatar label="JD" shape="circle" size="xlarge" aria-label="Jane Doe" />
</div>

```vue
<KwAvatar label="JD" size="large" aria-label="Jane Doe" />
<KwAvatar label="JD" size="xlarge" aria-label="Jane Doe" />
<KwAvatar label="JD" shape="circle" aria-label="Jane Doe" />
```

## Accessibility

`KwAvatar` renders a `<div>`. It is not interactive, so it has no keyboard support.

- Give `aria-label` with the person's name. Initials alone ("JD") do not tell a screen reader user who it is.
- With `image`, PrimeVue uses `aria-label` as the `alt` text of the `<img>`.
- If the name is already in the text next to the avatar, the avatar is decorative. Then you can leave out `aria-label`.
- To make an avatar a link or a button, put it inside an `<a>` or a `<button>`, and give the name to that element.

## Pass Through

Use `pt` to add classes or attributes to each part. Each part has a `data-kw-section` attribute, and the root also has `data-kw-name="avatar"`.

| Section | Element |
| --- | --- |
| `root` | The `<div>` element. |
| `label` | The label text. |
| `icon` | The icon. With the `icon` slot, it is in the slot scope. |
| `image` | The `<img>`, with `image`. |

```vue
<KwAvatar label="JD" aria-label="Jane Doe" :pt="{ root: { class: 'bg-kw-primary! text-kw-on-primary!' } }" />
```

The `!` modifier makes your class win over the Kwenzio class for the same CSS property. Without it, the order in Tailwind's CSS file decides.

To style every avatar in your app, use the global `pt` with the key `avatar`:

```ts
app.use(KwenzioUI, {
  pt: { avatar: { root: { class: "uppercase" } } },
});
```

## API

`KwAvatar` takes all the props, slots and events of [PrimeVue 4's Avatar](https://v4.primevue.org/avatar/#api), with these changes:

| PrimeVue | KwAvatar |
| --- | --- |
| `pt` | The Kwenzio `pt` (see [Pass Through](#pass-through)). |
| `ptOptions`, `unstyled`, `dt` | Removed. `KwAvatar` is always unstyled, and Kwenzio gives the styles. |
| `icon` slot | Has a scope with the icon's classes and attributes. PrimeVue's slot has no scope. |
