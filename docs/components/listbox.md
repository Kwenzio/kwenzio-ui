<script setup>
import { ref } from "vue";
import { KwListbox } from "kwenzio-ui";

const cities = [
  { name: "Nairobi", code: "NBO" },
  { name: "Lagos", code: "LOS" },
  { name: "Accra", code: "ACC" },
  { name: "Kigali", code: "KGL" },
  { name: "Cairo", code: "CAI", disabled: true },
];
const one = ref();
const many = ref();
const checked = ref("Lagos");
</script>

# Listbox

`KwListbox` shows a list of options in the page, and the user selects one or more of them. It wraps PrimeVue's Listbox and adds the Kwenzio styles.

## When to use

- When the user must see the options all the time, for example in a filter panel.
- To select one or more options from a list that is too long for checkboxes.

## When not to use

- When the space is small. Use [Select](./select) or [MultiSelect](./multi-select).
- For 2 to 4 options. Use [RadioButton](./radio-button) or [Checkbox](./checkbox).

**Related:** [Select](./select), [MultiSelect](./multi-select).

## Import

```ts
import { KwListbox } from "kwenzio-ui";
```

## Examples

### Basic

`options`, `option-label`, `option-value` and `option-disabled` work as on [Select](./select#basic). `scroll-height` is the largest height of the list before it scrolls (the default is `14rem`).

<div class="vp-raw flex max-w-sm flex-col gap-kw-3 rounded-kw-md border border-kw-border p-kw-4 font-kw-body text-kw-fg">
  <span id="doc-lb-city" class="text-kw-body-sm font-semibold">City</span>
  <KwListbox v-model="one" :options="cities" option-label="name" option-disabled="disabled" aria-labelledby="doc-lb-city" />
</div>

```vue
<span id="city">City</span>
<KwListbox v-model="city" :options="cities" option-label="name" option-disabled="disabled" aria-labelledby="city" />
```

### Multiple, filter and checkmark

`multiple` keeps an array of values. Each click adds or removes an option. With `meta-key-selection`, a click selects only that option, and <kbd>Ctrl</kbd> + click adds or removes one. `filter` adds a search field. `checkmark` shows a check next to each selected option, in place of the fill.

<div class="vp-raw flex max-w-sm flex-col gap-kw-3 rounded-kw-md border border-kw-border p-kw-4">
  <KwListbox v-model="many" :options="cities" option-label="name" multiple filter aria-label="Cities" />
  <KwListbox v-model="checked" :options="['Nairobi', 'Lagos', 'Accra']" checkmark aria-label="City" />
</div>

```vue
<KwListbox v-model="cities" :options="cities" option-label="name" multiple filter />
<KwListbox v-model="city" :options="['Nairobi', 'Lagos', 'Accra']" checkmark />
```

The filter icon is Lucide's `Search`. To use another icon, give the `filtericon` slot, and bind the slot scope to your icon: `v-bind="scope"`. With `checkmark`, the check is PrimeVue's icon: PrimeVue gives no slot for it.

### States

`invalid` and `disabled` work as on [InputText](./input-text#states).

## Accessibility

The list is a `<ul role="listbox">` that gets the focus. With `multiple`, it has `aria-multiselectable="true"`. Each option has `role="option"` and `aria-selected`.

| Key | Action |
| --- | --- |
| <kbd>Tab</kbd> | Moves focus to the list. The box shows a focus ring. |
| <kbd>↓</kbd> <kbd>↑</kbd> | Moves to the next or previous option. |
| <kbd>Enter</kbd>, <kbd>Space</kbd> | Selects the focused option. With `multiple`, adds or removes it. |
| <kbd>Shift</kbd> + <kbd>↓</kbd> <kbd>↑</kbd> | With `multiple`, selects the options from the start option to the focused option. |
| <kbd>Ctrl</kbd> + <kbd>A</kbd> | With `multiple`, selects all the options. |
| <kbd>Home</kbd> <kbd>End</kbd> | Moves to the first or last option. |
| A letter | Moves to the next option that starts with that letter. |

- Give the list a name: `aria-labelledby` (best) or `aria-label`. `KwListbox` has no `input-id`, so a `<label for="…">` does not work.
- The search field gets the name from `filter-placeholder`, or "Search".

## Pass Through

Use `pt` to add classes or attributes to each part. Each part has a `data-kw-section` attribute, and the root also has `data-kw-name="listbox"`.

| Section | Element |
| --- | --- |
| `root` | The box. `data-p` has `invalid` and `disabled`. |
| `header` | The box around the search field, with `filter`. |
| `filterIcon` | The search icon. |
| `listContainer` | The box that scrolls. |
| `list` | The `<ul role="listbox">`. |
| `optionGroup` | A group label. |
| `option` | An option. It has `data-p-selected`, `data-p-focused` and `data-p-disabled`. |
| `optionCheckIcon` | The check, with `checkmark`. |
| `optionBlankIcon` | The space for the check in the other options. |
| `emptyMessage` | The text when there are no options, or no option matches. |

The search field has the [IconField](./icon-field), [InputText](./input-text) and [InputIcon](./input-icon) styles, and the global `pt` with their keys.

```vue
<KwListbox :options="cities" :pt="{ root: { class: 'w-full' } }" />
```

To style every listbox in your app, use the global `pt` with the key `listbox`:

```ts
app.use(KwenzioUI, {
  pt: { listbox: { option: { class: "py-kw-3" } } },
});
```

## API

`KwListbox` takes all the props, slots and events of [PrimeVue 4's Listbox](https://v4.primevue.org/listbox/#api), with these changes:

| PrimeVue | KwListbox |
| --- | --- |
| `pt` | The Kwenzio `pt` (see [Pass Through](#pass-through)). |
| `ptOptions`, `unstyled`, `dt` | Removed. `KwListbox` is always unstyled, and Kwenzio gives the styles. |
| `filtericon` slot | The scope also has the icon's Kwenzio classes and attributes. |
