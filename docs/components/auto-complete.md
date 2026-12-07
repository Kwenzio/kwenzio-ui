<script setup>
import { ref } from "vue";
import { KwAutoComplete } from "kwenzio-ui";

const cities = ["Accra", "Addis Ababa", "Cairo", "Dakar", "Kampala", "Kigali", "Lagos", "Nairobi"];
const suggestions = ref([]);
const search = (event) => {
  const query = event.query.trim().toLowerCase();
  suggestions.value = query ? cities.filter((c) => c.toLowerCase().includes(query)) : [...cities];
};
const city = ref();
const choice = ref();
const many = ref(["Kigali", "Lagos"]);
</script>

# AutoComplete

`KwAutoComplete` is a text field that suggests values while the user types. It wraps PrimeVue's AutoComplete and adds the Kwenzio styles.

## When to use

- When the list of values is long, and the user knows what to type: cities, people, tags.
- When the app gets the suggestions from a server.

## When not to use

- For a short list that the user must see. Use [Select](./select).
- When the user can type any text. Use [InputText](./input-text).

**Related:** [Select](./select), [MultiSelect](./multi-select), [InputText](./input-text).

## Import

```ts
import { KwAutoComplete } from "kwenzio-ui";
```

## Examples

### Basic

When the user types, `KwAutoComplete` sends the `complete` event with the `query`. Put the matching values in `suggestions`. `delay` is the time in milliseconds before the event (the default is 300). `min-length` is the number of characters before the event (the default is 1).

<div class="vp-raw flex max-w-sm flex-col gap-kw-3 rounded-kw-md border border-kw-border p-kw-4 font-kw-body text-kw-fg">
  <label for="doc-ac-city" class="text-kw-body-sm font-semibold">City</label>
  <KwAutoComplete v-model="city" input-id="doc-ac-city" :suggestions="suggestions" placeholder="Type a city" fluid @complete="search" />
</div>

```vue
<script setup>
import { ref } from "vue";

const city = ref();
const suggestions = ref([]);
// a real app can ask a server here
const search = (event) => {
  suggestions.value = cities.filter((c) => c.toLowerCase().includes(event.query.toLowerCase()));
};
</script>

<template>
  <label for="city">City</label>
  <KwAutoComplete v-model="city" input-id="city" :suggestions="suggestions" @complete="search" />
</template>
```

With objects, `option-label` is the field to show.

### Dropdown and multiple

`dropdown` adds a button that shows all the suggestions: the `complete` event comes with an empty `query`. `show-clear` adds a clear icon. `multiple` keeps an array of values, and shows each value as a [Chip](./chip).

<div class="vp-raw flex max-w-sm flex-col gap-kw-3 rounded-kw-md border border-kw-border p-kw-4">
  <KwAutoComplete v-model="choice" :suggestions="suggestions" dropdown show-clear placeholder="Type or choose" aria-label="City" fluid @complete="search" />
  <KwAutoComplete v-model="many" :suggestions="suggestions" multiple dropdown placeholder="Add cities" aria-label="Cities" fluid @complete="search" />
</div>

```vue
<KwAutoComplete v-model="city" :suggestions="suggestions" dropdown show-clear @complete="search" />
<KwAutoComplete v-model="cities" :suggestions="suggestions" multiple dropdown @complete="search" />
```

The icons are Lucide's `ChevronDown`, `X` and `LoaderCircle`. To use other icons, give the `dropdownicon`, `clearicon`, `loadingicon` or `removetokenicon` slot. PrimeVue's `dropdown-icon`, `loading-icon` and `remove-token-icon` class props also replace them.

### States and sizes

`invalid`, `disabled`, `loading`, `variant="filled"`, `fluid` and `size` (`small` or `large`) work as on [InputText](./input-text#states).

## Accessibility

`KwAutoComplete` renders an `<input role="combobox">` with `aria-autocomplete="list"` and `aria-expanded`. The suggestions are a `<ul role="listbox">`, and each suggestion has `role="option"`.

| Key | Action |
| --- | --- |
| <kbd>Tab</kbd> | Moves focus to the field, then to the dropdown button. Each one shows a focus ring. |
| <kbd>↓</kbd> <kbd>↑</kbd> | In the open list, moves to the next or previous suggestion. |
| <kbd>Enter</kbd> | Selects the focused suggestion and closes the list. |
| <kbd>Escape</kbd> | Closes the list. |
| <kbd>Backspace</kbd> | With `multiple` and an empty field, removes the last value. |
| <kbd>←</kbd> <kbd>→</kbd> | With `multiple` and an empty field, moves between the chips. <kbd>Backspace</kbd> removes the focused chip. |

- Give each field a name: a `<label for="…">` with the same `input-id` (best), `aria-labelledby` or `aria-label`.
- A hidden live region tells screen reader users how many suggestions there are.
- PrimeVue gives the dropdown button no name. `KwAutoComplete` gives it the name "Show options". To change it, use `pt`: `{ dropdown: { 'aria-label': 'Show cities' } }`.
- With `multiple`, the chips are in a `role="listbox"` that has no name, and the input is in a `role="option"`. This is PrimeVue's structure: `pt` cannot change it.

## Pass Through

Use `pt` to add classes or attributes to each part. Each part has a `data-kw-section` attribute, and the root also has `data-kw-name="auto-complete"`.

| Section | Element |
| --- | --- |
| `root` | The `<div>` around the parts. `data-p` has `fluid`. |
| `inputMultiple` | With `multiple`: the `<ul>` that looks like a field. `data-p` has the state: `invalid`, `disabled`, `focus`, `filled`, `fluid` and the size. |
| `chipItem` | With `multiple`: the `<li>` around a chip. |
| `inputChip` | With `multiple`: the `<li>` around the input. |
| `input` | With `multiple`: the input. |
| `loader` | The loading icon. |
| `clearIcon` | The clear icon, with `show-clear`. |
| `dropdown` | The dropdown `<button>`, with `dropdown`. |
| `dropdownIcon` | Its icon. |
| `overlay` | The panel with the suggestions. |
| `listContainer` | The box that scrolls. |
| `list` | The `<ul>` of suggestions. |
| `optionGroup` | A group label. |
| `option` | A suggestion. It has `data-p-selected`, `data-p-focused` and `data-p-disabled`. |
| `emptyMessage` | The text when no suggestion matches, with `show-empty-message`. |

Without `multiple`, the input has the [InputText](./input-text) styles and `data-kw-name="input-text"`. The chips have the [Chip](./chip) styles. Each also gets the global `pt` with its key.

```vue
<KwAutoComplete :suggestions="suggestions" dropdown :pt="{ dropdown: { class: 'bg-kw-bg' } }" @complete="search" />
```

To style every autocomplete in your app, use the global `pt` with the key `autoComplete`:

```ts
app.use(KwenzioUI, {
  pt: { autoComplete: { option: { class: "py-kw-3" } } },
});
```

## API

`KwAutoComplete` takes all the props, slots and events of [PrimeVue 4's AutoComplete](https://v4.primevue.org/autocomplete/#api), with these changes:

| PrimeVue | KwAutoComplete |
| --- | --- |
| `pt` | The Kwenzio `pt` (see [Pass Through](#pass-through)). It has no `pcInputText` or `pcChip` sections: use the global `inputText` and `chip` keys. |
| `ptOptions`, `unstyled`, `dt` | Removed. `KwAutoComplete` is always unstyled, and Kwenzio gives the styles. |
| `dropdownicon`, `clearicon`, `loadingicon` slots | The scope also has the icon's Kwenzio classes and attributes. |
