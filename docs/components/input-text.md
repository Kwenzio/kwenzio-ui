<script setup>
import { ref } from "vue";
import { KwInputText } from "kwenzio-ui";

const name = ref("");
</script>

# InputText

`KwInputText` is a one-line text field. It wraps PrimeVue's InputText and adds the Kwenzio styles.

## When to use

- For short free text: a name, an email address, a search word.

## When not to use

- For long text with more than one line. Use [Textarea](./textarea).
- For a number. Use [InputNumber](./input-number).
- For a choice from a fixed list. Use [RadioButton](./radio-button) or [SelectButton](./select-button).

**Related:** [FloatLabel](./float-label), [IftaLabel](./ifta-label), [IconField](./icon-field), [Textarea](./textarea).

## Import

```ts
import { KwInputText } from "kwenzio-ui";
```

## Examples

### Basic

Use `v-model` for the value. Always give the field a visible `<label>`.

<div class="vp-raw flex max-w-sm flex-col gap-kw-2 rounded-kw-md border border-kw-border p-kw-4 font-kw-body text-kw-fg">
  <label for="doc-it-name" class="text-kw-body-sm font-semibold">Name</label>
  <KwInputText id="doc-it-name" v-model="name" placeholder="Jane Doe" />
</div>

```vue
<label for="name">Name</label>
<KwInputText id="name" v-model="name" placeholder="Jane Doe" />
```

### States

`variant="filled"` gives the field a background. `invalid` shows an error border. `disabled` turns the field off. `fluid` makes it full width.

<div class="vp-raw flex max-w-sm flex-col gap-kw-3 rounded-kw-md border border-kw-border p-kw-4">
  <KwInputText aria-label="Filled" variant="filled" placeholder="Filled" />
  <KwInputText aria-label="Invalid" invalid model-value="not-an-email" />
  <KwInputText aria-label="Disabled" disabled model-value="Disabled" />
  <KwInputText aria-label="Fluid" fluid placeholder="Fluid" />
</div>

```vue
<KwInputText variant="filled" placeholder="Filled" />
<KwInputText invalid v-model="email" />
<KwInputText disabled v-model="name" />
<KwInputText fluid placeholder="Fluid" />
```

### Sizes

`size` is `small` or `large`.

<div class="vp-raw flex max-w-sm flex-col gap-kw-3 rounded-kw-md border border-kw-border p-kw-4">
  <KwInputText aria-label="Small" size="small" placeholder="Small" />
  <KwInputText aria-label="Normal" placeholder="Normal" />
  <KwInputText aria-label="Large" size="large" placeholder="Large" />
</div>

```vue
<KwInputText size="small" placeholder="Small" />
<KwInputText placeholder="Normal" />
<KwInputText size="large" placeholder="Large" />
```

## Accessibility

`KwInputText` renders an `<input>` element.

| Key | Action |
| --- | --- |
| <kbd>Tab</kbd> | Moves focus to the field. A focus ring shows. |

- Give each field a name: a `<label for="…">` (best), `aria-labelledby` or `aria-label`. A placeholder is not a label.
- `invalid` sets `aria-invalid="true"`. Also tell the user what is wrong in text, for example with a [Message](./message) with `variant="simple"`, and connect it with `aria-describedby`.

## Pass Through

Use `pt` to add classes or attributes. The input has `data-kw-name="input-text"` and `data-kw-section="root"`.

| Section | Element |
| --- | --- |
| `root` | The `<input>` element. |

```vue
<KwInputText :pt="{ root: { class: 'font-semibold' } }" />
```

To style every text field in your app, use the global `pt` with the key `inputText`. This also styles the inputs in [InputNumber](./input-number) and [InputOtp](./input-otp).

```ts
app.use(KwenzioUI, {
  pt: { inputText: { root: { class: "rounded-kw-sm!" } } },
});
```

## API

`KwInputText` takes all the props and events of [PrimeVue 4's InputText](https://v4.primevue.org/inputtext/#api), with these changes:

| PrimeVue | KwInputText |
| --- | --- |
| `pt` | The Kwenzio `pt` (see [Pass Through](#pass-through)). |
| `ptOptions`, `unstyled`, `dt` | Removed. `KwInputText` is always unstyled, and Kwenzio gives the styles. |
| `autocomplete` | The type is `string`. Vue's exact type is too large for TypeScript to compare. |
