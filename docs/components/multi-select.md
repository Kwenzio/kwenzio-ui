<script setup>
import { ref } from "vue";
import { KwMultiSelect } from "kwenzio-ui";

const cities = [
  { name: "Nairobi", code: "NBO" },
  { name: "Lagos", code: "LOS" },
  { name: "Accra", code: "ACC" },
  { name: "Kigali", code: "KGL" },
  { name: "Cairo", code: "CAI", disabled: true },
];
const picked = ref();
const chips = ref([cities[0], cities[1]]);
</script>

# MultiSelect

`KwMultiSelect` lets the user choose one or more options from a list that opens below the field. It wraps PrimeVue's MultiSelect and adds the Kwenzio styles.

## When to use

- To choose some options from 5 or more options, for example the cities of a team.
- When the space is small, because the options show only when the list is open.

## When not to use

- To choose only one option. Use [Select](./select).
- For 2 to 4 options that the user must compare. Use [Checkbox](./checkbox) or [SelectButton](./select-button) with `multiple`.

**Related:** [Select](./select), [AutoComplete](./auto-complete), [Listbox](./listbox), [Checkbox](./checkbox), [Chip](./chip).

## Import

```ts
import { KwMultiSelect } from "kwenzio-ui";
```

## Examples

### Basic

`v-model` is an array. `options`, `option-label`, `option-value` and `option-disabled` work as on [Select](./select#basic). A checkbox shows each selected option. The checkbox at the top selects all the options.

<div class="vp-raw flex max-w-sm flex-col gap-kw-3 rounded-kw-md border border-kw-border p-kw-4 font-kw-body text-kw-fg">
  <label for="doc-ms-city" class="text-kw-body-sm font-semibold">Cities</label>
  <KwMultiSelect v-model="picked" input-id="doc-ms-city" :options="cities" option-label="name" option-disabled="disabled" placeholder="Select cities" fluid />
</div>

```vue
<label for="cities">Cities</label>
<KwMultiSelect v-model="picked" input-id="cities" :options="cities" option-label="name" placeholder="Select cities" />
```

`max-selected-labels` shows "3 items selected" when more options are selected. `selection-limit` sets the largest number of options.

### Chips

`display="chip"` shows each selected option as a [Chip](./chip). The X of a chip removes the option. `filter` and `show-clear` work as on [Select](./select#filter-clear-and-groups).

<div class="vp-raw flex max-w-sm flex-col gap-kw-3 rounded-kw-md border border-kw-border p-kw-4">
  <KwMultiSelect v-model="chips" :options="cities" option-label="name" display="chip" filter show-clear placeholder="Select cities" aria-label="Cities" fluid />
</div>

```vue
<KwMultiSelect v-model="picked" :options="cities" option-label="name" display="chip" filter show-clear />
```

The icons are Lucide's `ChevronDown`, `X`, `LoaderCircle`, `Search` and `Check`. To use other icons, give the `dropdownicon`, `clearicon`, `loadingicon`, `filtericon`, `removetokenicon`, `itemcheckboxicon` or `headercheckboxicon` slot. PrimeVue's icon class props (for example `dropdown-icon` and `checkbox-icon`) also replace them.

### States and sizes

`invalid`, `disabled`, `loading`, `variant="filled"`, `fluid` and `size` (`small` or `large`) work as on [InputText](./input-text#states).

## Accessibility

`KwMultiSelect` renders a hidden `<input role="combobox">` that has the focus. The list is a `<ul role="listbox">` with `aria-multiselectable="true"`, and each option has `role="option"` and `aria-selected`.

| Key | Action |
| --- | --- |
| <kbd>Tab</kbd> | Moves focus to the field. The field shows a focus ring. In the open list, moves focus into the panel: the "select all" checkbox, then the search field. |
| <kbd>↓</kbd> <kbd>↑</kbd> | Opens the list. In the list, moves to the next or previous option. |
| <kbd>Shift</kbd> + <kbd>↓</kbd> <kbd>↑</kbd> | Selects the options from the start option to the focused option. |
| <kbd>Enter</kbd>, <kbd>Space</kbd> | Opens the list. In the list, selects or clears the focused option. The list stays open. |
| <kbd>Ctrl</kbd> + <kbd>A</kbd> | Selects all the options. |
| <kbd>Home</kbd> <kbd>End</kbd> | Moves to the first or last option. |
| <kbd>Escape</kbd> | Closes the list. |

- Give each field a name: a `<label for="…">` with the same `input-id` (best), `aria-labelledby` or `aria-label`.
- The checkbox in each option has `aria-hidden="true"`, because the option already has `aria-selected`. PrimeVue does not do this.
- The search field gets the name from `filter-placeholder`, or "Search".
- The X of a chip and the clear icon are not buttons, so they get no focus. A keyboard user can clear an option in the list.

## Pass Through

Use `pt` to add classes or attributes to each part. Each part has a `data-kw-section` attribute, and the root also has `data-kw-name="multi-select"`.

| Section | Element |
| --- | --- |
| `root` | The field. `data-p` has the state: `invalid`, `disabled`, `focus`, `filled`, `fluid` and the size. |
| `labelContainer` | The box around the label. |
| `label` | The selected options or the placeholder. `data-p` has `placeholder` or `has-chip`. |
| `chipItem` | The box around a chip, with `display="chip"`. |
| `clearIcon` | The clear icon, with `show-clear`. |
| `dropdown` | The box around the dropdown icon. |
| `dropdownIcon` | The dropdown icon. |
| `loadingIcon` | The loading icon, with `loading`. |
| `overlay` | The panel that opens. |
| `header` | The box with the "select all" checkbox and the search field. |
| `filterIcon` | The search icon. |
| `listContainer` | The box that scrolls. |
| `list` | The `<ul>` of options. |
| `optionGroup` | A group label. |
| `option` | An option. It has `data-p-selected`, `data-p-focused` and `data-p-disabled`. |
| `optionLabel` | The text of an option. |
| `emptyMessage` | The text when no option matches. |

The checkboxes have the [Checkbox](./checkbox) styles, the chips have the [Chip](./chip) styles, and the search field has the [IconField](./icon-field) and [InputText](./input-text) styles. Each also gets the global `pt` with its key.

```vue
<KwMultiSelect :options="cities" :pt="{ label: { class: 'font-semibold' } }" />
```

To style every multi-select in your app, use the global `pt` with the key `multiSelect`:

```ts
app.use(KwenzioUI, {
  pt: { multiSelect: { option: { class: "py-kw-3" } } },
});
```

## API

`KwMultiSelect` takes all the props, slots and events of [PrimeVue 4's MultiSelect](https://v4.primevue.org/multiselect/#api), with these changes:

| PrimeVue | KwMultiSelect |
| --- | --- |
| `pt` | The Kwenzio `pt` (see [Pass Through](#pass-through)). It has no `pcChip`, `pcHeaderCheckbox` or `pcOptionCheckbox` sections: use the global `chip` and `checkbox` keys. |
| `ptOptions`, `unstyled`, `dt` | Removed. `KwMultiSelect` is always unstyled, and Kwenzio gives the styles. |
| `dropdownicon`, `clearicon`, `loadingicon`, `filtericon` slots | The scope also has the icon's Kwenzio classes and attributes. |
