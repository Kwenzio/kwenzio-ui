<script setup>
import { KwAvatar, KwAvatarGroup } from "kwenzio-ui";

// a small inline photo for the demos. Use your own in your app
const photo = "data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 96 96%22%3E%3Crect width=%2296%22 height=%2296%22 fill=%22%23f6ad86%22/%3E%3Ccircle cx=%2248%22 cy=%2238%22 r=%2216%22 fill=%22%232c2c54%22/%3E%3Cpath d=%22M16 96a32 28 0 0 1 64 0z%22 fill=%22%232c2c54%22/%3E%3C/svg%3E";
</script>

# AvatarGroup

`KwAvatarGroup` shows a row of avatars that overlap, for example the members of a team. It wraps PrimeVue's AvatarGroup and adds the Kwenzio styles.

## When to use

- To show a group of people in a small space: the members of a project, the users who watch an item.
- To show the first few people, and "+N" for the others.

## When not to use

- To show a list that the user must read person by person. Use a list with names.

**Related:** [Avatar](./avatar).

## Import

```ts
import { KwAvatar, KwAvatarGroup } from "kwenzio-ui";
```

## Examples

### Basic

Put `KwAvatar` components in the group. A ring in the page color separates the avatars.

<div class="vp-raw flex flex-wrap items-center gap-kw-3 rounded-kw-md border border-kw-border p-kw-4">
  <KwAvatarGroup>
    <KwAvatar :image="photo" shape="circle" aria-label="Jane" />
    <KwAvatar :image="photo" shape="circle" aria-label="Sam" />
    <KwAvatar :image="photo" shape="circle" aria-label="Ali" />
    <KwAvatar label="+4" shape="circle" aria-label="4 more" />
  </KwAvatarGroup>
</div>

```vue
<KwAvatarGroup>
  <KwAvatar image="/photos/jane.jpg" shape="circle" aria-label="Jane" />
  <KwAvatar image="/photos/sam.jpg" shape="circle" aria-label="Sam" />
  <KwAvatar image="/photos/ali.jpg" shape="circle" aria-label="Ali" />
  <KwAvatar label="+4" shape="circle" aria-label="4 more" />
</KwAvatarGroup>
```

In a right-to-left page, the avatars overlap from the right.

## Accessibility

`KwAvatarGroup` renders a `<div>`. It is not interactive, so it has no keyboard support.

- Give each avatar an `aria-label`, as in [Avatar](./avatar#accessibility).
- Give the "+N" avatar a name that says what it means, for example "4 more".
- If the group has a meaning (for example "Project members"), say it in the text near the group.

## Pass Through

Use `pt` to add classes or attributes. The root has `data-kw-name="avatar-group"` and `data-kw-section="root"`.

| Section | Element |
| --- | --- |
| `root` | The `<div>` element. |

The overlap and the ring use Tailwind's `*:` variant on the root. To change them, give other `*:` classes with Tailwind's `!` modifier:

```vue
<KwAvatarGroup :pt="{ root: { class: '*:-ms-kw-2!' } }">…</KwAvatarGroup>
```

Why `!`: `pt` adds your classes to the Kwenzio classes. When 2 classes set the same CSS property, the order in Tailwind's CSS file decides, not the order in `class`. The `!` modifier makes your class win.

To style every avatar group in your app, use the global `pt` with the key `avatarGroup`:

```ts
app.use(KwenzioUI, {
  pt: { avatarGroup: { root: { class: "*:border-kw-surface!" } } },
});
```

## API

`KwAvatarGroup` takes all the props and slots of [PrimeVue 4's AvatarGroup](https://v4.primevue.org/avatar/#api), with these changes:

| PrimeVue | KwAvatarGroup |
| --- | --- |
| `pt` | The Kwenzio `pt` (see [Pass Through](#pass-through)). |
| `ptOptions`, `unstyled`, `dt` | Removed. `KwAvatarGroup` is always unstyled, and Kwenzio gives the styles. |
