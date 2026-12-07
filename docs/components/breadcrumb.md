<script setup>
import { House } from "@lucide/vue";
import { KwBreadcrumb } from "kwenzio-ui";

const home = { label: "Home", url: "#" };
const model = [{ label: "Projects", url: "#" }, { label: "Kwenzio", url: "#" }, { label: "Settings" }];
const iconHome = { label: "Home", icon: "house", url: "#" };
</script>

# Breadcrumb

`KwBreadcrumb` shows where the current page is in the page hierarchy. Each item is a link to a parent page. It wraps PrimeVue's Breadcrumb and adds the Kwenzio styles.

## When to use

- In an app with 3 or more levels of pages, for example Projects › Kwenzio › Settings.

## When not to use

- To move between pages of the same level. Use [Tabs](./tabs).
- For the steps of a process. Use [Stepper](./stepper).

**Related:** [Menu](./menu), [Tabs](./tabs).

## Import

```ts
import { KwBreadcrumb } from "kwenzio-ui";
```

## Examples

### Basic

`model` is the list of items. Each item has a `label` and a `url` (or a `command`, or a router link through the `item` slot). `home` is an optional first item. The last item is the current page: it has the normal text color.

<div class="vp-raw flex flex-col gap-kw-3 rounded-kw-md border border-kw-border p-kw-4">
  <KwBreadcrumb :home="home" :model="model" />
</div>

```vue
<KwBreadcrumb :home="{ label: 'Home', url: '/' }" :model="[{ label: 'Projects', url: '/projects' }, { label: 'Settings' }]" />
```

### Icons and separator

An item icon is content, so it comes from the `itemicon` slot. The separator is Lucide's `ChevronRight`. It flips in right-to-left pages. To use another separator, give the `separator` slot, and bind the slot scope to your icon: `v-bind="scope"`.

<div class="vp-raw flex flex-col gap-kw-3 rounded-kw-md border border-kw-border p-kw-4">
  <KwBreadcrumb :home="iconHome" :model="model">
    <template #itemicon="{ item }"><House v-if="item.icon === 'house'" aria-hidden="true" /></template>
  </KwBreadcrumb>
  <KwBreadcrumb :home="home" :model="model">
    <template #separator><span aria-hidden="true">/</span></template>
  </KwBreadcrumb>
</div>

```vue
<KwBreadcrumb :home="{ label: 'Home', icon: 'house', url: '/' }" :model="items">
  <template #itemicon="{ item }"><House v-if="item.icon === 'house'" aria-hidden="true" /></template>
</KwBreadcrumb>

<KwBreadcrumb :home="home" :model="items">
  <template #separator><span aria-hidden="true">/</span></template>
</KwBreadcrumb>
```

## Accessibility

The root is a `<nav>` with an ordered list. Its default name is "Breadcrumb". Give `aria-label` to change it, for example in another language. PrimeVue sets `aria-current="page"` on the link to the current URL.

| Key | Action |
| --- | --- |
| <kbd>Tab</kbd> | Moves focus to the next link. A focus ring shows. |
| <kbd>Enter</kbd> | Opens the focused link. |

- The separators have `aria-hidden="true"`.
- An item with only an icon needs a `label`, so the link has a name.

## Pass Through

Use `pt` to add classes or attributes to each part. Each part has a `data-kw-section` attribute, and the root also has `data-kw-name="breadcrumb"`.

| Section | Element |
| --- | --- |
| `root` | The `<nav>`. |
| `list` | The `<ol>`. |
| `item` | An `<li>` with a link. |
| `itemLink` | The `<a>`. |
| `itemIcon` | The icon, from the item's `icon` class. |
| `itemLabel` | The label. |
| `separator` | The `<li>` between 2 items. |
| `separatorIcon` | The separator icon. |

```vue
<KwBreadcrumb :model="items" :pt="{ list: { class: 'gap-kw-1' } }" />
```

To style every breadcrumb in your app, use the global `pt` with the key `breadcrumb`.

## API

`KwBreadcrumb` takes all the props, slots and events of [PrimeVue 4's Breadcrumb](https://v4.primevue.org/breadcrumb/#api), with these changes:

| PrimeVue | KwBreadcrumb |
| --- | --- |
| `pt` | The Kwenzio `pt` (see [Pass Through](#pass-through)). |
| `ptOptions`, `unstyled`, `dt` | Removed. `KwBreadcrumb` is always unstyled, and Kwenzio gives the styles. |
| `aria-label` | "Breadcrumb" when you give none. |
| `separator` slot | The scope has the icon's Kwenzio classes and attributes. |
