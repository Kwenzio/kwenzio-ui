<script setup>
import { ref } from "vue";
import { KwPaginator } from "kwenzio-ui";

const first = ref(0);
const rows = ref(10);
</script>

# Paginator

`KwPaginator` splits a long list into pages, and lets the user move between the pages. It wraps PrimeVue's Paginator and adds the Kwenzio styles.

## When to use

- Below a table or a list with many rows, for example orders or invoices.

## When not to use

- For a short list that fits on one page.
- For the steps of a process. Use [Stepper](./stepper).

**Related:** [Select](./select), [InputNumber](./input-number).

## Import

```ts
import { KwPaginator } from "kwenzio-ui";
```

## Examples

### Basic

`total-records` is the number of rows. `rows` is the number of rows on one page. `v-model:first` is the index of the first row on the current page. The `page` event gives the new `page`, `first`, `rows` and `pageCount`.

<div class="vp-raw rounded-kw-md border border-kw-border p-kw-4">
  <KwPaginator v-model:first="first" :rows="10" :total-records="120" />
</div>

```vue
<KwPaginator v-model:first="first" :rows="10" :total-records="120" @page="loadPage" />
```

### Template, rows and report

`template` sets the parts and their order. The parts are `FirstPageLink`, `PrevPageLink`, `PageLinks`, `NextPageLink`, `LastPageLink`, `CurrentPageReport`, `RowsPerPageDropdown`, `JumpToPageDropdown` and `JumpToPageInput`. `rows-per-page-options` adds a [Select](./select) for the page size. `current-page-report-template` sets the report text, with `{first}`, `{last}`, `{totalRecords}`, `{currentPage}` and `{totalPages}`.

<div class="vp-raw flex flex-col gap-kw-3 rounded-kw-md border border-kw-border p-kw-4">
  <KwPaginator
    v-model:first="first"
    v-model:rows="rows"
    :total-records="120"
    :rows-per-page-options="[10, 20, 50]"
    template="FirstPageLink PrevPageLink CurrentPageReport NextPageLink LastPageLink RowsPerPageDropdown"
    current-page-report-template="{first} to {last} of {totalRecords}"
  />
  <KwPaginator v-model:first="first" :rows="10" :total-records="120" template="PrevPageLink JumpToPageInput NextPageLink" />
</div>

```vue
<KwPaginator
  v-model:first="first"
  v-model:rows="rows"
  :total-records="120"
  :rows-per-page-options="[10, 20, 50]"
  template="FirstPageLink PrevPageLink CurrentPageReport NextPageLink LastPageLink RowsPerPageDropdown"
  current-page-report-template="{first} to {last} of {totalRecords}"
/>
```

The page Selects have the [Select](./select) styles, and the page input has the [InputNumber](./input-number) and [InputText](./input-text) styles.

### Start and end

The `start` and `end` slots add content before and after the page buttons.

<div class="vp-raw rounded-kw-md border border-kw-border p-kw-4">
  <KwPaginator v-model:first="first" :rows="10" :total-records="120" template="PrevPageLink PageLinks NextPageLink">
    <template #start>Orders</template>
    <template #end>120 total</template>
  </KwPaginator>
</div>

```vue
<KwPaginator v-model:first="first" :rows="10" :total-records="120" template="PrevPageLink PageLinks NextPageLink">
  <template #start>Orders</template>
  <template #end>120 total</template>
</KwPaginator>
```

The page icons are Lucide's `ChevronsLeft`, `ChevronLeft`, `ChevronRight` and `ChevronsRight`. They flip in right-to-left pages. To use other icons, give the `firsticon`, `previcon`, `nexticon` or `lasticon` slot.

## Accessibility

The root is a `<nav>`. Each part is a `<button>` with a name from the PrimeVue locale, for example "Next Page" and "Page 2". The current page has `aria-current="page"`. The report has `aria-live="polite"`, so a screen reader reads the change.

| Key | Action |
| --- | --- |
| <kbd>Tab</kbd> | Moves focus to the next button or field. A focus ring shows. |
| <kbd>Enter</kbd>, <kbd>Space</kbd> | Activates the focused button. |

- To change the button names, for example for another language, set `locale.aria` in the PrimeVue configuration.
- A disabled button (for example "Previous Page" on the first page) has the `disabled` attribute.

## Pass Through

Use `pt` to add classes or attributes to each part. Each part has a `data-kw-section` attribute, and the root also has `data-kw-name="paginator"`.

| Section | Element |
| --- | --- |
| `paginatorContainer` | The `<nav>`. |
| `root` | The box of the parts. |
| `contentStart` | The box of the `start` slot. |
| `content` | The box of the buttons. |
| `first`, `prev`, `next`, `last` | The page buttons. |
| `firstIcon`, `prevIcon`, `nextIcon`, `lastIcon` | Their icons. |
| `pages` | The box of the page number buttons. |
| `page` | A page number button. It has `data-p-active`. |
| `current` | The report text. |
| `contentEnd` | The box of the `end` slot. |

In a function, the `props` of the inner parts are PrimeVue's internal props, not the Paginator props.

```vue
<KwPaginator :rows="10" :total-records="120" :pt="{ root: { class: 'justify-end' } }" />
```

To style every paginator in your app, use the global `pt` with the key `paginator`.

## API

`KwPaginator` takes all the props, slots and events of [PrimeVue 4's Paginator](https://v4.primevue.org/paginator/#api), with these changes:

| PrimeVue | KwPaginator |
| --- | --- |
| `pt` | The Kwenzio `pt` (see [Pass Through](#pass-through)). |
| `ptOptions`, `unstyled`, `dt` | Removed. `KwPaginator` is always unstyled, and Kwenzio gives the styles. |
