<script setup>
import { ref } from "vue";
import { KwSelect } from "kwenzio-ui";

const cities = [
  { name: "Nairobi", code: "NBO" },
  { name: "Lagos", code: "LOS" },
  { name: "Accra", code: "ACC" },
  { name: "Kigali", code: "KGL" },
  { name: "Cairo", code: "CAI", disabled: true },
];
const groups = [
  { label: "East Africa", items: [{ name: "Nairobi" }, { name: "Kigali" }] },
  { label: "West Africa", items: [{ name: "Lagos" }, { name: "Accra" }] },
];
const city = ref();
const filtered = ref();
const grouped = ref();
</script>

# Select

`KwSelect` lets the user choose one option from a list that opens below the field. It wraps PrimeVue's Select and adds the Kwenzio styles.

## When to use

- To choose one option from 5 or more options.
- When the space is small, because the options show only when the list is open.

## When not to use

- For 2 to 4 options that the user must compare. Use [RadioButton](./radio-button) or [SelectButton](./select-button).
- To choose more than one option. Use [MultiSelect](./multi-select).

**Related:** [MultiSelect](./multi-select), [AutoComplete](./auto-complete), [Listbox](./listbox), [RadioButton](./radio-button), [SelectButton](./select-button).

## Import

```ts
import { KwSelect } from "kwenzio-ui";
```

## Examples

### Basic

`options` is the list. With objects, `option-label` is the field to show, and `option-value` is the field to keep in `v-model`. Without `option-value`, `v-model` is the full object. `option-disabled` is the field that disables an option.

<div class="vp-raw flex max-w-sm flex-col gap-kw-3 rounded-kw-md border border-kw-border p-kw-4 font-kw-body text-kw-fg">
  <label for="doc-select-city" class="text-kw-body-sm font-semibold">City</label>
  <KwSelect v-model="city" input-id="doc-select-city" :options="cities" option-label="name" option-disabled="disabled" placeholder="Select a city" fluid />
</div>

```vue
<label for="city">City</label>
<KwSelect v-model="city" input-id="city" :options="cities" option-label="name" option-disabled="disabled" placeholder="Select a city" />
```

### Filter, clear and groups

`filter` adds a search field to the list. `show-clear` adds a clear icon. `checkmark` shows a check next to the selected option. For groups, give `option-group-label` and `option-group-children`.

<div class="vp-raw flex max-w-sm flex-col gap-kw-3 rounded-kw-md border border-kw-border p-kw-4">
  <KwSelect v-model="filtered" :options="cities" option-label="name" filter show-clear checkmark placeholder="Select a city" aria-label="City" fluid />
  <KwSelect v-model="grouped" :options="groups" option-label="name" option-group-label="label" option-group-children="items" placeholder="Grouped" aria-label="Grouped city" fluid />
</div>

```vue
<KwSelect v-model="city" :options="cities" option-label="name" filter show-clear checkmark />
<KwSelect v-model="city" :options="groups" option-label="name" option-group-label="label" option-group-children="items" />
```

The icons are Lucide's `ChevronDown`, `X`, `LoaderCircle` and `Search`. To use other icons, give the `dropdownicon`, `clearicon`, `loadingicon` or `filtericon` slot, and bind the slot scope to your icon: `v-bind="scope"`. PrimeVue's `dropdown-icon`, `clear-icon`, `loading-icon` and `filter-icon` class props also replace them.

### States and sizes

`invalid`, `disabled`, `loading`, `variant="filled"`, `fluid` and `size` (`small` or `large`) work as on [InputText](./input-text#states).

## Accessibility

`KwSelect` renders a `<span role="combobox">` with `aria-expanded` and `aria-controls`. The list is a `<ul role="listbox">`, and each option has `role="option"` and `aria-selected`.

| Key | Action |
| --- | --- |
| <kbd>Tab</kbd> | Moves focus to the field. The field shows a focus ring. In the open list with `filter`, moves focus to the search field. Without it, selects the focused option and closes the list. |
| <kbd>↓</kbd> <kbd>↑</kbd> | Opens the list. In the list, moves to the next or previous option. |
| <kbd>Alt</kbd> + <kbd>↑</kbd> | Selects the focused option and closes the list. |
| <kbd>Enter</kbd>, <kbd>Space</kbd> | Opens the list. In the list, selects the focused option and closes the list. |
| <kbd>Home</kbd> <kbd>End</kbd> | Moves to the first or last option. |
| <kbd>Escape</kbd> | Closes the list. |
| A letter | Moves to the next option that starts with that letter. |

- Give each field a name: a `<label for="…">` with the same `input-id` (best), `aria-labelledby` or `aria-label`.
- The search field gets the name from `filter-placeholder`, or "Search". PrimeVue gives it no name.
- The clear icon is not a button, so it gets no focus. A keyboard user can choose another option.

## Pass Through

Use `pt` to add classes or attributes to each part. Each part has a `data-kw-section` attribute, and the root also has `data-kw-name="select"`.

| Section | Element |
| --- | --- |
| `root` | The field. `data-p` has the state: `invalid`, `disabled`, `focus`, `filled`, `fluid` and the size. |
| `label` | The selected option or the placeholder. `data-p` has `placeholder` when no option is selected. |
| `clearIcon` | The clear icon, with `show-clear`. |
| `dropdown` | The box around the dropdown icon. |
| `dropdownIcon` | The dropdown icon. |
| `loadingIcon` | The loading icon, with `loading`. |
| `overlay` | The panel that opens. |
| `header` | The box around the search field, with `filter`. |
| `filterIcon` | The search icon. |
| `listContainer` | The box that scrolls. |
| `list` | The `<ul>` of options. |
| `optionGroup` | A group label. |
| `option` | An option. It has `data-p-selected`, `data-p-focused` and `data-p-disabled`. |
| `optionLabel` | The text of an option. |
| `optionCheckIcon` | The check, with `checkmark`. |
| `optionBlankIcon` | The space for the check in the other options. |
| `emptyMessage` | The text when no option matches. |

The search field has the [IconField](./icon-field), [InputText](./input-text) and [InputIcon](./input-icon) styles, and the global `pt` with their keys.

```vue
<KwSelect :options="cities" :pt="{ overlay: { class: 'max-w-xs' } }" />
```

To style every select in your app, use the global `pt` with the key `select`:

```ts
app.use(KwenzioUI, {
  pt: { select: { option: { class: "py-kw-3" } } },
});
```

## API

`KwSelect` takes all the props, slots and events of [PrimeVue 4's Select](https://v4.primevue.org/select/#api), with these changes:

| PrimeVue | KwSelect |
| --- | --- |
| `pt` | The Kwenzio `pt` (see [Pass Through](#pass-through)). |
| `ptOptions`, `unstyled`, `dt` | Removed. `KwSelect` is always unstyled, and Kwenzio gives the styles. |
| `dropdownicon`, `clearicon`, `loadingicon`, `filtericon` slots | The scope also has the icon's Kwenzio classes and attributes. |
