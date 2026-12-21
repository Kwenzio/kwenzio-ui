<script setup>
import { ref } from "vue";
import { KwTree } from "kwenzio-ui";

const files = [
  {
    key: "docs",
    label: "Documents",
    children: [
      {
        key: "work",
        label: "Work",
        children: [
          { key: "report", label: "Q3 report.pdf" },
          { key: "budget", label: "Budget 2027.xlsx" },
        ],
      },
      { key: "home", label: "Home", children: [{ key: "lease", label: "Lease.pdf" }] },
    ],
  },
  {
    key: "pics",
    label: "Pictures",
    children: [
      { key: "trip", label: "Trip to Mombasa.jpg" },
      { key: "logo", label: "Logo.svg" },
    ],
  },
  { key: "notes", label: "Notes.txt" },
];
const expanded = ref({ docs: true });
const single = ref({});
const checked = ref({ report: { checked: true, partialChecked: false } });
</script>

# Tree

`KwTree` shows data in levels, for example folders and files. The user opens and closes each node, and can select nodes. It wraps PrimeVue's Tree and adds the Kwenzio styles, Lucide icons and the full WAI-ARIA tree keyboard.

## When to use

- To show data that has a parent and children at more than 1 level, for example folders, categories or an org chart.
- To let the user select 1 or more nodes in such data.

## When not to use

- For data with only 1 level. Use a [Listbox](./listbox).
- For links that go to pages. Use a navigation menu.
- For data with columns. Use a table.

**Related:** [Listbox](./listbox), [Checkbox](./checkbox).

## Import

```ts
import { KwTree } from "kwenzio-ui";
```

## Examples

### Basic

`value` is the list of root nodes. Each node has a unique `key`, a `label`, and its `children`. `v-model:expanded-keys` gives the open nodes, as `{ [key]: true }`. Give the tree a name with `aria-label` or `aria-labelledby`.

<div class="vp-raw max-w-sm rounded-kw-md border border-kw-border p-kw-4">
  <KwTree v-model:expanded-keys="expanded" :value="files" aria-label="Files" />
</div>

```vue
<script setup lang="ts">
import type { TreeExpandedKeys } from "primevue/tree";
import type { TreeNode } from "primevue/treenode";
import { ref } from "vue";

const files: TreeNode[] = [
  {
    key: "docs",
    label: "Documents",
    children: [{ key: "work", label: "Work", children: [{ key: "report", label: "Q3 report.pdf" }] }],
  },
  { key: "notes", label: "Notes.txt" },
];
const expanded = ref<TreeExpandedKeys>({ docs: true });
</script>

<template>
  <KwTree v-model:expanded-keys="expanded" :value="files" aria-label="Files" />
</template>
```

### Selection

`selection-mode` is `"single"`, `"multiple"` or `"checkbox"`. `v-model:selection-keys` gives the selected nodes. PrimeVue keeps no selection state of its own, so always bind it.

- `single` and `multiple`: the selected nodes are `{ [key]: true }`. In `multiple` mode, each click adds or removes a node. With `meta-key-selection`, a click selects only that node, and <kbd>Ctrl</kbd> or <kbd>Cmd</kbd> adds it.
- `checkbox`: each node has a checkbox. A node is `{ checked, partialChecked }`. Checking a parent checks all its children.

<div class="vp-raw grid max-w-2xl gap-kw-4 sm:grid-cols-2">
  <div class="rounded-kw-md border border-kw-border p-kw-4">
    <KwTree v-model:selection-keys="single" :value="files" selection-mode="single" aria-label="Files" />
  </div>
  <div class="rounded-kw-md border border-kw-border p-kw-4">
    <KwTree v-model:selection-keys="checked" :value="files" selection-mode="checkbox" aria-label="Files" />
  </div>
</div>

```vue
<KwTree v-model:selection-keys="selected" :value="files" selection-mode="single" aria-label="Files" />
<KwTree v-model:selection-keys="checked" :value="files" selection-mode="checkbox" aria-label="Files" />
```

The node checkboxes get the KwCheckbox styles and the global `checkbox` pt.

### Filter

`filter` shows a search field above the tree. `filter-mode` is `"lenient"` (the default: a matching parent shows all its children) or `"strict"` (only matching nodes and their parents). `filter-by` gives the node fields to search, `"label"` by default. The search field has the name "Search", or the text of `filter-placeholder`.

<div class="vp-raw max-w-sm rounded-kw-md border border-kw-border p-kw-4">
  <KwTree :value="files" filter filter-placeholder="Search files" aria-label="Files" />
</div>

```vue
<KwTree :value="files" filter filter-placeholder="Search files" aria-label="Files" />
```

The filter does not open closed nodes. To show the matches, open the nodes in the `@filter` event, or start with them open.

### Lazy loading

Give a node `leaf: false` and no `children`, and load its children in the `@node-expand` event. Set `node.loading` while they load. With `loading-mode="icon"`, the toggle icon of the node spins. With `loading-mode="mask"` (the default), the `loading` prop covers the whole tree.

```vue
<script setup lang="ts">
const nodes = ref<TreeNode[]>([{ key: "inv", label: "Invoices", leaf: false }]);

async function loadChildren(node: TreeNode) {
  if (node.children) return;
  node.loading = true;
  node.children = await fetchFiles(node.key);
  node.loading = false;
}
</script>

<template>
  <KwTree :value="nodes" loading-mode="icon" aria-label="Archive" @node-expand="loadChildren" />
</template>
```

### Icons

The toggle icon is Lucide's `ChevronRight` (it flips in RTL) or `ChevronDown`. The checkbox icons are `Check` and `Minus`, and the filter icon is `Search`. Each one has a slot: `nodetoggleicon`, `checkboxicon` and `filtericon`. Bind the slot scope to your icon to get its classes:

```vue
<KwTree :value="files" aria-label="Files">
  <template #nodetoggleicon="{ node, expanded, ...attrs }">
    <component :is="expanded ? Minus : Plus" v-bind="attrs" />
  </template>
  <template #nodeicon="{ node, class: iconClass }">
    <component :is="node.children ? Folder : File" :class="[iconClass, 'size-4']" aria-hidden="true" />
  </template>
</KwTree>
```

The library gives no node icon. Use the `nodeicon` slot, or a class in `node.icon`.

## Accessibility

The tree is one Tab stop. The focus then moves between the nodes with the arrow keys.

| Key | Action |
| --- | --- |
| <kbd>Tab</kbd> | Moves the focus into the tree, to the selected node or the first node. The next <kbd>Tab</kbd> leaves the tree. |
| <kbd>Down</kbd> / <kbd>Up</kbd> | Moves to the next or the previous visible node. |
| <kbd>Right</kbd> | Opens a closed node. The focus stays. On an open node, moves to its first child. |
| <kbd>Left</kbd> | Closes an open node. On a closed node or a leaf, moves to its parent. |
| <kbd>Home</kbd> / <kbd>End</kbd> | Moves to the first or the last visible node. |
| <kbd>Enter</kbd> / <kbd>Space</kbd> | Selects or checks the node. |

- In RTL, <kbd>Left</kbd> and <kbd>Right</kbd> are swapped.
- `KwTree` handles <kbd>Right</kbd>, <kbd>Left</kbd>, <kbd>Home</kbd> and <kbd>End</kbd> itself. In PrimeVue 4.5.5, <kbd>Right</kbd> opens a node and also moves the focus, the keys do not follow RTL, and <kbd>Home</kbd> and <kbd>End</kbd> do nothing.
- Type-ahead (a letter key moves to the next node with that letter) and <kbd>*</kbd> (open all siblings) are not supported.

`KwTree` corrects these ARIA attributes of PrimeVue 4.5.5:

- `aria-selected` shows the selection in `single` and `multiple` mode, and `aria-checked` (with `"mixed"`) shows the checkboxes in `checkbox` mode. PrimeVue swaps them. A tree with no `selection-mode` has neither.
- `aria-setsize` is the number of nodes at the same level. PrimeVue gives the number of children.
- A leaf has no `aria-expanded`.
- The tree has `aria-multiselectable="true"` in `multiple` and `checkbox` mode.
- The toggle buttons and the node checkboxes are hidden from screen readers. The node itself gives their state.

## Pass Through

Use `pt` to add classes or attributes to each part. Each part has a `data-kw-section` attribute, and the root also has `data-kw-name="tree"`.

| Section | Element |
| --- | --- |
| `root` | The container. |
| `mask` | The loading cover, with `loading`. |
| `loadingIcon` | The icon of the loading cover. |
| `filterIcon` | The icon of the search field. |
| `wrapper` | The container of the nodes. It scrolls, with `scroll-height`. |
| `rootChildren` | The `role="tree"` list. |
| `node` | A node (`role="treeitem"`). It gets the focus. |
| `nodeContent` | The row of a node. It has `data-p-selected` and `data-p-selectable`. |
| `nodeToggleButton` | The open and close button. A leaf has `data-p-leaf="true"`. |
| `nodeToggleIcon` | The icon of the toggle button. |
| `nodeIcon` | The icon of a node. |
| `nodeLabel` | The text of a node. |
| `nodeChildren` | The `role="group"` list of the children. |
| `dropPoint` | The line that shows where a dragged node goes. |
| `emptyMessage` | The text when `value` is empty. |

The node sections get the node state in a function. `state` has `node`, `expanded`, `selected`, `checked`, `partialChecked` and `leaf`:

```vue
<KwTree
  :value="files"
  aria-label="Files"
  :pt="{
    root: { class: 'rounded-kw-lg border border-kw-border p-kw-2' },
    nodeLabel: ({ state }) => ({ class: state.leaf ? 'text-kw-fg-muted' : 'font-semibold' }),
  }"
/>
```

To change a Kwenzio class for the same CSS property, add the `!` modifier (for example `py-kw-2!`). Without it, the order in Tailwind's CSS file decides.

The search field uses the KwIconField, KwInputText and KwInputIcon presets, and the node checkboxes use the KwCheckbox preset. To style them, use the global `inputText` and `checkbox` keys. This also styles each of these components in your app.

## API

`KwTree` takes all the props, events and slots of [PrimeVue 4's Tree](https://v4.primevue.org/tree/#api), with these changes:

| PrimeVue | KwTree |
| --- | --- |
| `pt` | The Kwenzio `pt` (see [Pass Through](#pass-through)). It has no `pcFilter…` or `pcNodeCheckbox` sections. |
| `ptOptions`, `unstyled`, `dt` | Removed. `KwTree` is always unstyled, and Kwenzio gives the styles. |
| Icon slots | The `nodetoggleicon`, `checkboxicon`, `filtericon` and `loadingicon` slots get the section's classes and attributes in their scope. |
