<script setup>
import { ref } from "vue";
import { KwButton, KwTieredMenu } from "kwenzio-ui";

const model = [
  { label: "File", items: [{ label: "New", items: [{ label: "Document" }, { label: "Spreadsheet" }] }, { label: "Open" }] },
  { label: "Edit", items: [{ label: "Undo" }, { label: "Redo", disabled: true }] },
  { separator: true },
  { label: "Share" },
];
const menu = ref();
</script>

# TieredMenu

`KwTieredMenu` shows a list of commands with submenus. A submenu opens next to its item. It wraps PrimeVue's TieredMenu and adds the Kwenzio styles.

## When to use

- When the commands are in groups, and a group is too long to show all the time.

## When not to use

- When there are no submenus. Use [Menu](./menu).
- For the main pages of an app. Use links, or [Tabs](./tabs).

**Related:** [Menu](./menu).

## Import

```ts
import { KwTieredMenu } from "kwenzio-ui";
```

## Examples

### Basic

`model` is the list of items, as on [Menu](./menu#basic). An item with `items` opens a submenu. A click opens the first submenu. After that, the mouse opens the submenus.

<div class="vp-raw flex min-h-56 flex-col items-start gap-kw-3 rounded-kw-md border border-kw-border p-kw-4">
  <KwTieredMenu :model="model" aria-label="Main" />
</div>

```vue
<KwTieredMenu :model="items" aria-label="Main" />
```

The submenu icon is Lucide's `ChevronRight`. It flips in right-to-left pages. To use another icon, give the `submenuicon` slot. Bind the slot scope to your icon to get the Kwenzio classes: `v-bind="scope"`.

### Popup

With `popup`, the menu opens next to a target, as on [Menu](./menu#popup). `KwTieredMenu` exposes `toggle(event)`, `show(event)` and `hide()`.

<div class="vp-raw flex min-h-56 flex-col items-start gap-kw-3 rounded-kw-md border border-kw-border p-kw-4">
  <KwButton label="Menu" aria-haspopup="true" aria-controls="doc-tiered" @click="menu.toggle($event)" />
  <KwTieredMenu id="doc-tiered" ref="menu" :model="model" popup />
</div>

```vue
<KwButton label="Menu" aria-haspopup="true" aria-controls="file-menu" @click="menu.toggle($event)" />
<KwTieredMenu id="file-menu" ref="menu" :model="items" popup />
```

## Accessibility

The root list is a `<ul role="menubar">` with `aria-orientation="vertical"`. A submenu is a `<ul role="menu">`. An item with a submenu has `aria-haspopup="menu"` and `aria-expanded`.

| Key | Action |
| --- | --- |
| <kbd>Tab</kbd> | Moves focus to the menu. The focused item has a fill. In a popup, closes the menu. |
| <kbd>↓</kbd> <kbd>↑</kbd> | Moves to the next or previous item. |
| <kbd>→</kbd> | Opens the submenu of the focused item, and moves to its first item. |
| <kbd>←</kbd> | Closes the submenu, and moves back to its item. |
| <kbd>Enter</kbd>, <kbd>Space</kbd> | Runs the focused item, or opens its submenu. |
| <kbd>Home</kbd> <kbd>End</kbd> | Moves to the first or last item. |
| <kbd>Escape</kbd> | Closes the submenu, or a popup menu. |

- Give an inline menu a name: `aria-label` or `aria-labelledby`.
- PrimeVue calculates the side of a submenu from left to right. In a right-to-left page near the edge of the screen, a submenu can open outside the screen.

## Pass Through

Use `pt` to add classes or attributes to each part. Each part has a `data-kw-section` attribute, and the root also has `data-kw-name="tiered-menu"`.

| Section | Element |
| --- | --- |
| `root` | The box. |
| `start` | The box of the `start` slot. |
| `rootList` | The `<ul role="menubar">`. |
| `item` | An item. |
| `itemContent` | The box in an item that gets the fill. |
| `itemLink` | The `<a>` in an item. |
| `itemIcon` | The icon, from the item's `icon` class. |
| `itemLabel` | The label. |
| `submenuIcon` | The icon of an item with a submenu. |
| `submenu` | A submenu `<ul>`. PrimeVue sets its `display` and position. |
| `separator` | A line between items. |
| `end` | The box of the `end` slot. |

A function in `pt` gets the item state in `state`: `active` (the submenu is open), `focused`, `disabled`, `item` and `index`.

To style every tiered menu in your app, use the global `pt` with the key `tieredMenu`.

## API

`KwTieredMenu` takes all the props, slots, events and methods of [PrimeVue 4's TieredMenu](https://v4.primevue.org/tieredmenu/#api), with these changes:

| PrimeVue | KwTieredMenu |
| --- | --- |
| `pt` | The Kwenzio `pt` (see [Pass Through](#pass-through)). |
| `ptOptions`, `unstyled`, `dt` | Removed. `KwTieredMenu` is always unstyled, and Kwenzio gives the styles. |
