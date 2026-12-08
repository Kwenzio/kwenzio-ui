<script setup>
import { ref } from "vue";
import { KwInputMask } from "kwenzio-ui";

const phone = ref("");
</script>

# InputMask

`KwInputMask` is a text field that formats the value as the user types, for example a phone number or a date. It wraps PrimeVue's InputMask and adds the Kwenzio styles.

## When to use

- For a value with a fixed format, for example a phone number, a serial number or a card expiry date.

## When not to use

- For a number that the user makes larger or smaller. Use [InputNumber](./input-number).
- For a date that the user picks. Use [DatePicker](./date-picker).
- For a value with no fixed length. Use [InputText](./input-text).

**Related:** [InputText](./input-text), [InputNumber](./input-number), [InputOtp](./input-otp).

## Import

```ts
import { KwInputMask } from "kwenzio-ui";
```

## Examples

### Mask

`mask` sets the format. `9` is a digit, `a` is a letter, and `*` is a letter or a digit. Other characters stay as they are. `slot-char` is the character in each empty place (the default is `_`).

<div class="vp-raw flex max-w-sm flex-col gap-kw-3 rounded-kw-md border border-kw-border p-kw-4 font-kw-body text-kw-fg">
  <label for="doc-im-phone" class="text-kw-body-sm font-semibold">Phone</label>
  <KwInputMask id="doc-im-phone" v-model="phone" mask="(999) 999-9999" placeholder="(555) 123-4567" />
  <KwInputMask aria-label="Date" mask="99/99/9999" placeholder="dd/mm/yyyy" slot-char="dd/mm/yyyy" />
  <KwInputMask aria-label="Serial" mask="a*-999-a999" placeholder="ab-123-c456" />
</div>

```vue
<label for="phone">Phone</label>
<KwInputMask id="phone" v-model="phone" mask="(999) 999-9999" placeholder="(555) 123-4567" />
<KwInputMask v-model="date" mask="99/99/9999" slot-char="dd/mm/yyyy" />
<KwInputMask v-model="serial" mask="a*-999-a999" />
```

`v-model` gets the formatted value. With `unmask`, it gets only the typed characters. An incomplete value is cleared when the field loses focus, unless `:auto-clear="false"`.

### States and sizes

`invalid`, `disabled`, `variant="filled"`, `fluid` and `size` work as on [InputText](./input-text#states).

## Accessibility

`KwInputMask` renders an `<input>`.

| Key | Action |
| --- | --- |
| <kbd>Tab</kbd> | Moves focus to the field. A focus ring shows. |

- Give each field a name: a `<label for="…">` with the same `id` (best), `aria-labelledby` or `aria-label`.
- Tell the user the format, for example with a placeholder or a hint below the field. A screen reader does not read the mask.

## Pass Through

The input is the root. It has the [InputText](./input-text) styles, `data-kw-name="input-mask"` and `data-kw-section="root"`.

| Section | Element |
| --- | --- |
| `root` | The `<input>`. |

```vue
<KwInputMask mask="999" :pt="{ root: { class: 'tracking-widest' } }" />
```

To style every masked field in your app, use the global `pt` with the key `inputMask`. The global `inputText` key also styles it.

## API

`KwInputMask` takes all the props, slots and events of [PrimeVue 4's InputMask](https://v4.primevue.org/inputmask/#api), with these changes:

| PrimeVue | KwInputMask |
| --- | --- |
| `pt` | The Kwenzio `pt` (see [Pass Through](#pass-through)). It has no `pcInputText` section: use the global `inputText` key. |
| `ptOptions`, `unstyled`, `dt` | Removed. `KwInputMask` is always unstyled, and Kwenzio gives the styles. |
