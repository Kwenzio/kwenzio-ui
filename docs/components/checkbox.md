<script setup>
import { ref } from "vue";
import { KwCheckbox } from "kwenzio-ui";

const terms = ref(false);
const plans = ref(["pro"]);
</script>

# Checkbox

`KwCheckbox` lets the user turn one option on or off, or select some options from a list. It wraps PrimeVue's Checkbox and adds the Kwenzio styles.

## When to use

- For one option that the user accepts, for example "I accept the terms".
- For a list where the user can select 0, 1 or more options.

## When not to use

- When the user must select exactly one option. Use [RadioButton](./radio-button) or [SelectButton](./select-button).
- For a setting that applies immediately. Use [ToggleSwitch](./toggle-switch).

**Related:** [RadioButton](./radio-button), [ToggleSwitch](./toggle-switch).

## Import

```ts
import { KwCheckbox } from "kwenzio-ui";
```

## Examples

### Binary

`binary` makes the value `true` or `false`. Use `input-id` to connect the `<label>`.

<div class="vp-raw flex items-center gap-kw-2 rounded-kw-md border border-kw-border p-kw-4 font-kw-body text-kw-fg">
  <KwCheckbox v-model="terms" input-id="doc-cb-terms" binary />
  <label for="doc-cb-terms">I accept the terms</label>
</div>

```vue
<KwCheckbox v-model="terms" input-id="terms" binary />
<label for="terms">I accept the terms</label>
```

### Group

Without `binary`, `v-model` is an array. Each checkbox adds its `value` to the array.

<div class="vp-raw flex flex-col gap-kw-2 rounded-kw-md border border-kw-border p-kw-4 font-kw-body text-kw-fg">
  <div v-for="p in ['free', 'pro', 'team']" :key="p" class="flex items-center gap-kw-2">
    <KwCheckbox v-model="plans" :input-id="`doc-cb-${p}`" name="plans" :value="p" />
    <label :for="`doc-cb-${p}`">{{ p }}</label>
  </div>
</div>

```vue
<KwCheckbox v-model="plans" input-id="pro" name="plans" value="pro" />
<label for="pro">Pro</label>
```

### States and sizes

`indeterminate` shows a minus: some items of a group are selected. `invalid`, `disabled`, `variant="filled"` and `size` (`small`, `large`) also work.

<div class="vp-raw flex flex-wrap items-center gap-kw-4 rounded-kw-md border border-kw-border p-kw-4">
  <KwCheckbox aria-label="Indeterminate" binary indeterminate />
  <KwCheckbox aria-label="Invalid" binary invalid />
  <KwCheckbox aria-label="Disabled" binary disabled :model-value="true" />
  <KwCheckbox aria-label="Small" binary size="small" :model-value="true" />
  <KwCheckbox aria-label="Large" binary size="large" :model-value="true" />
</div>

```vue
<KwCheckbox binary indeterminate />
<KwCheckbox binary invalid />
<KwCheckbox binary size="large" v-model="on" />
```

The check mark is Lucide's `Check` icon, and the minus is Lucide's `Minus` icon. To use other icons, give the `icon` slot.

## Accessibility

`KwCheckbox` renders an `<input type="checkbox">`. The input is invisible, on top of the visible box.

| Key | Action |
| --- | --- |
| <kbd>Tab</kbd> | Moves focus to the checkbox. The box shows a focus ring. |
| <kbd>Space</kbd> | Turns the checkbox on or off. |

- Give each checkbox a name: a `<label for="…">` with the same `input-id` (best), or `aria-label`.
- Put a group of checkboxes in a `<fieldset>` with a `<legend>`.
- `indeterminate` does not set `aria-checked="mixed"`. Say the state in the label if it is important.

## Pass Through

Use `pt` to add classes or attributes to each part. Each part has a `data-kw-section` attribute, and the root also has `data-kw-name="checkbox"`.

| Section | Element |
| --- | --- |
| `root` | The `<div>` around the checkbox. |
| `input` | The invisible `<input>`. |
| `box` | The visible box. |
| `icon` | The check or minus icon. With the `icon` slot, it is in the slot scope. |

```vue
<KwCheckbox binary :pt="{ box: { class: 'rounded-full!' } }" />
```

To style every checkbox in your app, use the global `pt` with the key `checkbox`.

## API

`KwCheckbox` takes all the props, slots and events of [PrimeVue 4's Checkbox](https://v4.primevue.org/checkbox/#api), with these changes:

| PrimeVue | KwCheckbox |
| --- | --- |
| `pt` | The Kwenzio `pt` (see [Pass Through](#pass-through)). |
| `ptOptions`, `unstyled`, `dt` | Removed. `KwCheckbox` is always unstyled, and Kwenzio gives the styles. |
| `icon` slot | The scope also has the icon's Kwenzio classes and attributes. Bind them: `<svg v-bind="scope">`. |
