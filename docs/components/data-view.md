<script setup>
import { ref } from "vue";
import { KwButton, KwDataView, KwSelectButton } from "kwenzio-ui";

const products = [
  { id: 1, name: "Standing desk", category: "Furniture", price: 420 },
  { id: 2, name: "Desk lamp", category: "Lighting", price: 45 },
  { id: 3, name: "Office chair", category: "Furniture", price: 260 },
  { id: 4, name: "Monitor arm", category: "Accessories", price: 85 },
  { id: 5, name: "Cable tray", category: "Accessories", price: 30 },
  { id: 6, name: "Bookshelf", category: "Furniture", price: 140 },
  { id: 7, name: "Floor lamp", category: "Lighting", price: 95 },
  { id: 8, name: "Footrest", category: "Accessories", price: 40 },
];
const layout = ref("grid");
const sortOrder = ref(1);
</script>

# DataView

`KwDataView` shows a list of records in your own layout: a list or a grid. It can show one page at a time with a paginator, and sort the records. It wraps PrimeVue's DataView and adds the Kwenzio styles.

## When to use

- To show records as cards or rows that you design, for example products, files or team members.
- To let the user change between a list and a grid.

## When not to use

- For records with many columns that the user compares. Use a table.
- For a short list with no paging. Use a plain `<ul>`.

**Related:** [Paginator](./paginator), [SelectButton](./select-button).

## Import

```ts
import { KwDataView } from "kwenzio-ui";
```

## Examples

### List and grid

`value` is the list of records. The `list` and `grid` slots get the records in `items`, and you give the markup. `layout` selects the slot: `"list"` (the default) or `"grid"`.

<div class="vp-raw rounded-kw-md border border-kw-border p-kw-4">
  <KwDataView :value="products" :layout="layout" data-key="id">
    <template #header>
      <div class="flex items-center justify-between gap-kw-4">
        <span class="font-semibold">Products</span>
        <KwSelectButton v-model="layout" :options="['list', 'grid']" :allow-empty="false" aria-label="Layout" />
      </div>
    </template>
    <template #list="{ items }">
      <ul class="m-0 list-none divide-y divide-kw-border p-0">
        <li v-for="item in items" :key="item.id" class="flex justify-between px-kw-4 py-kw-3">
          <span>{{ item.name }}</span>
          <span class="text-kw-fg-muted">${{ item.price }}</span>
        </li>
      </ul>
    </template>
    <template #grid="{ items }">
      <ul class="m-0 grid list-none grid-cols-2 gap-kw-4 p-kw-4 sm:grid-cols-4">
        <li v-for="item in items" :key="item.id" class="flex flex-col gap-kw-1 rounded-kw-md border border-kw-border bg-kw-surface p-kw-4">
          <span class="text-kw-body-sm text-kw-fg-muted">{{ item.category }}</span>
          <span class="font-semibold">{{ item.name }}</span>
          <span>${{ item.price }}</span>
        </li>
      </ul>
    </template>
  </KwDataView>
</div>

```vue
<script setup lang="ts">
import { ref } from "vue";

const layout = ref<"list" | "grid">("grid");
</script>

<template>
  <KwDataView :value="products" :layout="layout" data-key="id">
    <template #header>
      <KwSelectButton v-model="layout" :options="['list', 'grid']" :allow-empty="false" aria-label="Layout" />
    </template>
    <template #list="{ items }">
      <ul>
        <li v-for="item in items" :key="item.id">{{ item.name }}</li>
      </ul>
    </template>
    <template #grid="{ items }">
      <ul class="grid grid-cols-4 gap-kw-4">
        <li v-for="item in items" :key="item.id">{{ item.name }}</li>
      </ul>
    </template>
  </KwDataView>
</template>
```

Put the items in a `<ul>` or `<ol>`, so a screen reader tells the number of items.

### Paginator and sort

`paginator` shows one page of `rows` records. `paginator-position` is `"bottom"` (the default), `"top"` or `"both"`. `sort-field` and `sort-order` (`1` or `-1`) sort all the records before the pages are made.

<div class="vp-raw rounded-kw-md border border-kw-border p-kw-4">
  <KwDataView :value="products" paginator :rows="3" paginator-position="both" sort-field="price" :sort-order="sortOrder" data-key="id">
    <template #header>
      <KwButton :label="sortOrder === 1 ? 'Price: low to high' : 'Price: high to low'" size="small" severity="secondary" @click="sortOrder = -sortOrder" />
    </template>
    <template #list="{ items }">
      <ul class="m-0 list-none divide-y divide-kw-border p-0">
        <li v-for="item in items" :key="item.id" class="flex justify-between px-kw-4 py-kw-3">
          <span>{{ item.name }}</span>
          <span class="text-kw-fg-muted">${{ item.price }}</span>
        </li>
      </ul>
    </template>
  </KwDataView>
</div>

```vue
<KwDataView
  :value="products"
  paginator
  :rows="3"
  paginator-position="both"
  sort-field="price"
  :sort-order="sortOrder"
  data-key="id"
>
  <template #list="{ items }">…</template>
</KwDataView>
```

These props go to the paginator: `paginator-template`, `page-link-size`, `rows-per-page-options`, `current-page-report-template` and `always-show-paginator`. See [Paginator](./paginator) for their values. Use `v-model:first` to get or set the first record of the page.

The paginator in `KwDataView` gets the KwPaginator styles, but it is PrimeVue's own paginator. So its page icons are PrimeVue's icons, not the Lucide icons of KwPaginator, and they have no slots. To change the whole paginator, use the `paginatorcontainer` slot.

### Empty

When `value` is empty, the `empty` slot shows. Without the slot, PrimeVue shows its locale text `emptyMessage` ("No available options" by default). Give your own text, for example with `KwEmptyState`:

```vue
<KwDataView :value="[]">
  <template #empty>
    <KwEmptyState title="No products yet" description="Products that you add show here." :heading-level="3" />
  </template>
</KwDataView>
```

## Accessibility

`KwDataView` is not interactive. The keyboard goes to the elements in your slots and to the paginator. See [Paginator](./paginator#accessibility) for its keys.

- The markup of the items is yours. Use a list (`<ul>`) and headings where they help, and give each control in an item a name.
- Each paginator is a `<nav>` landmark. With `paginator-position="both"`, a page has 2 of them. `KwDataView` names them "Pagination, top" and "Pagination, bottom", so a screen reader user can tell them apart. PrimeVue 4.5.5 gives them no name.
  - To translate the names, set the PrimeVue locale keys `aria.paginationTop` and `aria.paginationBottom`. PrimeVue's locale type does not have these keys.

    ```ts
    app.use(KwenzioUI, {
      primevue: { locale: { aria: { paginationTop: "Seiten oben", paginationBottom: "Seiten unten" } } as never },
    });
    ```
- When the page changes, the focus stays on the paginator. A screen reader does not read the new items. If your users need it, tell them the change in a live region.

## Pass Through

Use `pt` to add classes or attributes to each part. Each part has a `data-kw-section` attribute, and the root also has `data-kw-name="data-view"`.

| Section | Element |
| --- | --- |
| `root` | The container. A line separates its parts. |
| `header` | The `header` slot. |
| `content` | The container of the `list` or `grid` slot. |
| `emptyMessage` | The container of the `empty` slot. |
| `footer` | The `footer` slot. |

```vue
<KwDataView :value="products" :pt="{ root: { class: 'rounded-kw-lg border border-kw-border bg-kw-surface' } }">
  …
</KwDataView>
```

To change a Kwenzio class for the same CSS property, add the `!` modifier (for example `py-kw-4!`). Without it, the order in Tailwind's CSS file decides.

The paginator uses the KwPaginator preset and the global `paginator` pt. It has no section in the `pt` of `KwDataView`. To style it, use the global `paginator` key. This also styles each KwPaginator in your app:

```ts
app.use(KwenzioUI, {
  pt: {
    dataView: { header: { class: "font-semibold" } },
    paginator: { root: { class: "py-kw-3!" } },
  },
});
```

## API

`KwDataView` takes all the props, events and slots of [PrimeVue 4's DataView](https://v4.primevue.org/dataview/#api), with these changes:

| PrimeVue | KwDataView |
| --- | --- |
| `pt` | The Kwenzio `pt` (see [Pass Through](#pass-through)). It has no `pcPaginator` section. |
| `ptOptions`, `unstyled`, `dt` | Removed. `KwDataView` is always unstyled, and Kwenzio gives the styles. |
