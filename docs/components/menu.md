<script setup>
import { LogOut, Settings, User } from "@lucide/vue";
import { ref } from "vue";
import { KwButton, KwMenu } from "kwenzio-ui";

const icons = { user: User, settings: Settings, logout: LogOut };
const model = [
  { label: "Account", items: [{ label: "Profile", icon: "user" }, { label: "Settings", icon: "settings" }, { label: "Billing", disabled: true }] },
  { separator: true },
  { label: "Session", items: [{ label: "Sign out", icon: "logout" }] },
];
const plain = [{ label: "Rename" }, { label: "Duplicate" }, { separator: true }, { label: "Delete" }];
const menu = ref();
</script>

# Menu

`KwMenu` shows a list of commands. It can be in the page, or a popup that opens from a button. It wraps PrimeVue's Menu and adds the Kwenzio styles.

## When to use

- For the actions of an item, for example Rename, Duplicate and Delete in a row of a table.
- For an account menu.

## When not to use

- When the commands have submenus. Use [TieredMenu](./tiered-menu).
- To select a value in a form. Use [Select](./select).

**Related:** [TieredMenu](./tiered-menu), [Popover](./popover).

## Import

```ts
import { KwMenu } from "kwenzio-ui";
```

## Examples

### Basic

`model` is the list of items. Each item has a `label`, and a `command` (a function) or a `url`. An item with `items` is a group: its label shows above its items. `{ separator: true }` adds a line. `disabled` turns an item off.

<div class="vp-raw flex flex-col items-start gap-kw-3 rounded-kw-md border border-kw-border p-kw-4">
  <KwMenu :model="model" aria-label="Account">
    <template #itemicon="{ item }"><component :is="icons[item.icon]" v-if="item.icon" /></template>
  </KwMenu>
</div>

```vue
<script setup>
import { LogOut, User } from "@lucide/vue";

const icons = { user: User, logout: LogOut };
const items = [
  { label: "Account", items: [{ label: "Profile", icon: "user", command: openProfile }] },
  { separator: true },
  { label: "Sign out", icon: "logout", command: signOut },
];
</script>

<template>
  <KwMenu :model="items" aria-label="Account">
    <template #itemicon="{ item }"><component :is="icons[item.icon]" v-if="item.icon" /></template>
  </KwMenu>
</template>
```

An item icon is content, so it comes from the `itemicon` slot. Without the slot, PrimeVue renders the item's `icon` as a class name.

### Popup

With `popup`, the menu opens next to a target. Call `toggle(event)` on the menu through a template ref. The menu closes on a click outside it, on <kbd>Escape</kbd> and when the user selects an item.

<div class="vp-raw flex flex-col items-start gap-kw-3 rounded-kw-md border border-kw-border p-kw-4">
  <KwButton label="Actions" aria-haspopup="true" aria-controls="doc-menu" @click="menu.toggle($event)" />
  <KwMenu id="doc-menu" ref="menu" :model="plain" popup />
</div>

```vue
<script setup>
import { ref } from "vue";

const menu = ref();
</script>

<template>
  <KwButton label="Actions" aria-haspopup="true" aria-controls="row-menu" @click="menu.toggle($event)" />
  <KwMenu id="row-menu" ref="menu" :model="items" popup />
</template>
```

`KwMenu` exposes PrimeVue's methods: `toggle(event)`, `show(event)` and `hide()`.

## Accessibility

The list is a `<ul role="menu">` that gets the focus. Each item has `role="menuitem"`. The focused item has a fill. A group label has `role="none"`.

| Key | Action |
| --- | --- |
| <kbd>Tab</kbd> | Moves focus to the menu. In a popup, closes the menu. |
| <kbd>↓</kbd> <kbd>↑</kbd> | Moves to the next or previous item. |
| <kbd>Enter</kbd>, <kbd>Space</kbd> | Runs the focused item. |
| <kbd>Home</kbd> <kbd>End</kbd> | Moves to the first or last item. |
| <kbd>Escape</kbd> | Closes a popup menu, and moves focus back to the target. |

- Give an inline menu a name: `aria-label` or `aria-labelledby`.
- Give the popup button `aria-haspopup="true"` and `aria-controls` with the menu `id`.

## Pass Through

Use `pt` to add classes or attributes to each part. Each part has a `data-kw-section` attribute, and the root also has `data-kw-name="menu"`.

| Section | Element |
| --- | --- |
| `root` | The box. |
| `start` | The box of the `start` slot. |
| `list` | The `<ul role="menu">`. |
| `submenuLabel` | A group label. |
| `item` | An item. |
| `itemContent` | The box in an item that gets the fill. |
| `itemLink` | The `<a>` in an item. |
| `itemIcon` | The icon, from the item's `icon` class. |
| `itemLabel` | The label. |
| `separator` | A line between items. |
| `end` | The box of the `end` slot. |

A function in `pt` gets the item state in `state`: `focused`, `disabled`, `item` and `index`.

```vue
<KwMenu :model="items" :pt="{ itemContent: ({ state }) => ({ class: state.focused ? 'ring-1 ring-kw-border' : '' }) }" />
```

To style every menu in your app, use the global `pt` with the key `menu`.

## API

`KwMenu` takes all the props, slots, events and methods of [PrimeVue 4's Menu](https://v4.primevue.org/menu/#api), with these changes:

| PrimeVue | KwMenu |
| --- | --- |
| `pt` | The Kwenzio `pt` (see [Pass Through](#pass-through)). |
| `ptOptions`, `unstyled`, `dt` | Removed. `KwMenu` is always unstyled, and Kwenzio gives the styles. |
