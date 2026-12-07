<script setup>
import { ref } from "vue";
import { KwInputOtp } from "kwenzio-ui";

const code = ref("");
</script>

# InputOtp

`KwInputOtp` is a set of small fields for a one-time code, one character in each field. It wraps PrimeVue's InputOtp and adds the Kwenzio styles.

## When to use

- For a short code that the user gets by email or SMS, for example a 6-digit sign-in code.

## When not to use

- For a password or a long code. Use [InputText](./input-text).

**Related:** [InputText](./input-text), [InputNumber](./input-number).

## Import

```ts
import { KwInputOtp } from "kwenzio-ui";
```

## Examples

### Basic

`v-model` is a string. `length` sets the number of fields (default 4). `integer-only` permits only digits. Focus moves to the next field as the user types, and the user can paste the full code.

<div class="vp-raw flex flex-col gap-kw-3 rounded-kw-md border border-kw-border p-kw-4">
  <KwInputOtp v-model="code" :length="6" integer-only aria-label="Verification code" />
</div>

```vue
<KwInputOtp v-model="code" :length="6" integer-only aria-label="Verification code" />
```

### States and sizes

`mask` hides the characters. `invalid`, `disabled`, `variant="filled"` and `size` work as on [InputText](./input-text#states).

<div class="vp-raw flex flex-col gap-kw-3 rounded-kw-md border border-kw-border p-kw-4">
  <KwInputOtp aria-label="Masked" mask model-value="1234" />
  <KwInputOtp aria-label="Invalid" invalid model-value="12" />
  <KwInputOtp aria-label="Small" size="small" model-value="12" />
</div>

```vue
<KwInputOtp v-model="code" mask aria-label="Code" />
<KwInputOtp v-model="code" invalid aria-label="Code" />
```

## Accessibility

`KwInputOtp` renders a `<div role="group">` with one `<input>` for each character.

| Key | Action |
| --- | --- |
| <kbd>Tab</kbd> | Moves focus to the next field. A focus ring shows. |
| <kbd>←</kbd> <kbd>→</kbd> | Moves focus to the previous or next field. |
| <kbd>Backspace</kbd> | Deletes the character. In an empty field, moves focus to the previous field. |

- Give the group a name: `aria-label` or `aria-labelledby`. It goes on the group.
- PrimeVue gives the fields no name. So Kwenzio numbers them: "1", "2", … A screen reader says, for example, "Verification code, group, 1, edit text".
- With the `default` slot, you render the fields yourself. Then give each one a name.

## Pass Through

Use `pt` to add classes or attributes. The root has `data-kw-name="input-otp"` and `data-kw-section="root"`. Each field has the [InputText](./input-text) styles and `data-kw-name="input-text"`.

| Section | Element |
| --- | --- |
| `root` | The `<div>` around the fields. |

```vue
<KwInputOtp :pt="{ root: { class: 'gap-kw-3!' } }" aria-label="Code" />
```

To style every OTP field in your app, use the global `pt` with the key `inputOtp`. To style its fields, use the key `inputText`.

## API

`KwInputOtp` takes all the props, slots and events of [PrimeVue 4's InputOtp](https://v4.primevue.org/inputotp/#api), with these changes:

| PrimeVue | KwInputOtp |
| --- | --- |
| `pt` | The Kwenzio `pt` (see [Pass Through](#pass-through)). It has no `pcInputText` section: use the global `inputText` key. |
| `ptOptions`, `unstyled`, `dt` | Removed. `KwInputOtp` is always unstyled, and Kwenzio gives the styles. |
| Root | Has `role="group"`. |
| Fields | Each default field has `aria-label` with its number. |
