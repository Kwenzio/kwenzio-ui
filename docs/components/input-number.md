<script setup>
import { ref } from "vue";
import { KwInputNumber } from "kwenzio-ui";

const seats = ref(5);
</script>

# InputNumber

`KwInputNumber` is a field for a number, with optional buttons to make it larger or smaller. It wraps PrimeVue's InputNumber and adds the Kwenzio styles.

## When to use

- For a quantity, a price or a percent, when the user can type the value.

## When not to use

- For a code or an ID made of digits (for example a postal code). Use [InputText](./input-text).
- For a one-time code. Use [InputOtp](./input-otp).

**Related:** [InputText](./input-text), [InputOtp](./input-otp).

## Import

```ts
import { KwInputNumber } from "kwenzio-ui";
```

## Examples

### Format

`v-model` is a number. `min`, `max`, `mode="currency"`, `prefix`, `suffix` and `locale` set the value and its format. `show-clear` adds a clear icon.

<div class="vp-raw flex max-w-sm flex-col gap-kw-3 rounded-kw-md border border-kw-border p-kw-4 font-kw-body text-kw-fg">
  <label for="doc-in-seats" class="text-kw-body-sm font-semibold">Seats</label>
  <KwInputNumber v-model="seats" input-id="doc-in-seats" :min="1" :max="50" />
  <KwInputNumber aria-label="Price" :model-value="1250" mode="currency" currency="USD" locale="en-US" />
  <KwInputNumber aria-label="Discount" :model-value="12" suffix=" %" show-clear />
</div>

```vue
<label for="seats">Seats</label>
<KwInputNumber v-model="seats" input-id="seats" :min="1" :max="50" />
<KwInputNumber v-model="price" mode="currency" currency="USD" locale="en-US" />
<KwInputNumber v-model="discount" suffix=" %" show-clear />
```

### Buttons

`show-buttons` adds 2 buttons. `button-layout` is `stacked` (the default), `horizontal` or `vertical`.

<div class="vp-raw flex max-w-sm flex-col gap-kw-3 rounded-kw-md border border-kw-border p-kw-4">
  <KwInputNumber v-model="seats" aria-label="Stacked" show-buttons :min="0" />
  <KwInputNumber v-model="seats" aria-label="Horizontal" show-buttons button-layout="horizontal" :min="0" />
  <KwInputNumber v-model="seats" aria-label="Vertical" show-buttons button-layout="vertical" :min="0" />
</div>

```vue
<KwInputNumber v-model="seats" show-buttons />
<KwInputNumber v-model="seats" show-buttons button-layout="horizontal" />
<KwInputNumber v-model="seats" show-buttons button-layout="vertical" />
```

The icons are Lucide's `ChevronUp`, `ChevronDown` and `X`. To use other icons, give the `incrementicon`, `decrementicon` or `clearicon` slot, or PrimeVue's `increment-button-icon` and `decrement-button-icon` classes.

### States and sizes

`invalid`, `disabled`, `variant="filled"`, `fluid` and `size` work as on [InputText](./input-text#states).

## Accessibility

`KwInputNumber` renders an `<input role="spinbutton">` with `aria-valuemin`, `aria-valuemax` and `aria-valuenow`.

| Key | Action |
| --- | --- |
| <kbd>Tab</kbd> | Moves focus to the field. A focus ring shows. The buttons are not in the Tab order. |
| <kbd>↑</kbd> <kbd>↓</kbd> | Makes the value larger or smaller by `step`. |
| <kbd>Home</kbd> <kbd>End</kbd> | Sets the value to `min` or `max`, if they are set. |

- Give each field a name: a `<label for="…">` with the same `input-id` (best), `aria-labelledby` or `aria-label`.
- The buttons have `aria-hidden="true"`: the arrow keys do the same work.
- The clear icon is not a button, so it gets no focus. A keyboard user can delete the value.

## Pass Through

Use `pt` to add classes or attributes to each part. Each part has a `data-kw-section` attribute, and the root also has `data-kw-name="input-number"`. The input has the [InputText](./input-text) styles and `data-kw-name="input-text"`.

| Section | Element |
| --- | --- |
| `root` | The `<span>` around the field. |
| `clearIcon` | The clear icon, with `show-clear`. |
| `buttonGroup` | The box around the 2 stacked buttons. |
| `incrementButton` | The button that makes the value larger. |
| `incrementIcon` | Its icon. |
| `decrementButton` | The button that makes the value smaller. |
| `decrementIcon` | Its icon. |

```vue
<KwInputNumber show-buttons :pt="{ incrementButton: { class: 'text-kw-success' } }" />
```

To style every number field in your app, use the global `pt` with the key `inputNumber`. To style its input, use the key `inputText`.

## API

`KwInputNumber` takes all the props, slots and events of [PrimeVue 4's InputNumber](https://v4.primevue.org/inputnumber/#api), with these changes:

| PrimeVue | KwInputNumber |
| --- | --- |
| `pt` | The Kwenzio `pt` (see [Pass Through](#pass-through)). It has no `pcInputText` section: use the global `inputText` key. |
| `ptOptions`, `unstyled`, `dt` | Removed. `KwInputNumber` is always unstyled, and Kwenzio gives the styles. |
