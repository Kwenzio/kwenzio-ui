<script setup>
import { ref } from "vue";
import { KwRadioButton } from "kwenzio-ui";

const plan = ref("pro");
</script>

# RadioButton

`KwRadioButton` lets the user select exactly one option from a list. It wraps PrimeVue's RadioButton and adds the Kwenzio styles.

## When to use

- For a list of 2 to about 6 options, when the user must see all of them.

## When not to use

- When the user can select more than one option. Use [Checkbox](./checkbox).
- For 2 or 3 short options in a toolbar. Use [SelectButton](./select-button).

**Related:** [Checkbox](./checkbox), [SelectButton](./select-button).

## Import

```ts
import { KwRadioButton } from "kwenzio-ui";
```

## Examples

### Group

Give all radio buttons of a group the same `name` and `v-model`. Each one has its own `value`.

<div class="vp-raw rounded-kw-md border border-kw-border p-kw-4 font-kw-body text-kw-fg">
  <fieldset class="flex flex-col gap-kw-2">
    <legend class="mb-kw-2 font-semibold">Plan</legend>
    <div v-for="p in ['free', 'pro', 'team']" :key="p" class="flex items-center gap-kw-2">
      <KwRadioButton v-model="plan" :input-id="`doc-rb-${p}`" name="doc-plan" :value="p" />
      <label :for="`doc-rb-${p}`">{{ p }}</label>
    </div>
  </fieldset>
</div>

```vue
<fieldset>
  <legend>Plan</legend>
  <KwRadioButton v-model="plan" input-id="free" name="plan" value="free" />
  <label for="free">Free</label>
  <KwRadioButton v-model="plan" input-id="pro" name="plan" value="pro" />
  <label for="pro">Pro</label>
</fieldset>
```

### States and sizes

`invalid`, `disabled`, `variant="filled"` and `size` (`small`, `large`) work as on [Checkbox](./checkbox#states-and-sizes).

<div class="vp-raw flex flex-wrap items-center gap-kw-4 rounded-kw-md border border-kw-border p-kw-4">
  <KwRadioButton aria-label="Invalid" name="doc-s1" value="a" invalid />
  <KwRadioButton aria-label="Disabled" name="doc-s2" value="a" model-value="a" disabled />
  <KwRadioButton aria-label="Small" name="doc-s3" value="a" model-value="a" size="small" />
  <KwRadioButton aria-label="Large" name="doc-s4" value="a" model-value="a" size="large" />
</div>

## Accessibility

`KwRadioButton` renders an `<input type="radio">`. The input is invisible, on top of the visible circle. The browser gives the keyboard behavior of a group with the same `name`.

| Key | Action |
| --- | --- |
| <kbd>Tab</kbd> | Moves focus into the group, to the selected radio button. The box shows a focus ring. |
| <kbd>↑</kbd> <kbd>↓</kbd> <kbd>←</kbd> <kbd>→</kbd> | Selects the previous or next radio button. |
| <kbd>Space</kbd> | Selects the radio button with focus. |

- Give each radio button a name with a `<label for="…">`.
- Put the group in a `<fieldset>` with a `<legend>`, or in an element with `role="radiogroup"` and a name.

## Pass Through

Use `pt` to add classes or attributes to each part. Each part has a `data-kw-section` attribute, and the root also has `data-kw-name="radio-button"`.

| Section | Element |
| --- | --- |
| `root` | The `<div>` around the radio button. |
| `input` | The invisible `<input>`. |
| `box` | The visible circle. |
| `icon` | The dot in the circle. |

To style every radio button in your app, use the global `pt` with the key `radioButton`.

## API

`KwRadioButton` takes all the props and events of [PrimeVue 4's RadioButton](https://v4.primevue.org/radiobutton/#api), with these changes:

| PrimeVue | KwRadioButton |
| --- | --- |
| `pt` | The Kwenzio `pt` (see [Pass Through](#pass-through)). |
| `ptOptions`, `unstyled`, `dt` | Removed. `KwRadioButton` is always unstyled, and Kwenzio gives the styles. |
