<script setup>
import { ref } from "vue";
import { KwSelectButton } from "kwenzio-ui";

const billing = ref("Monthly");
const days = ref(["Mon"]);
</script>

# SelectButton

`KwSelectButton` is a row of joined buttons. The user selects one option, or more with `multiple`. It wraps PrimeVue's SelectButton and adds the Kwenzio styles.

## When to use

- For 2 to about 5 short options, for example "Monthly / Yearly" or a view switch "List / Grid".

## When not to use

- For long labels or many options. Use [RadioButton](./radio-button) or Select (coming soon).

**Related:** [ToggleButton](./toggle-button), [RadioButton](./radio-button).

## Import

```ts
import { KwSelectButton } from "kwenzio-ui";
```

## Examples

### Basic

`options` is the list. `v-model` is the selected option. With `multiple`, `v-model` is an array.

<div class="vp-raw flex flex-col items-start gap-kw-3 rounded-kw-md border border-kw-border p-kw-4 font-kw-body text-kw-fg">
  <span id="doc-sb-billing" class="text-kw-body-sm font-semibold">Billing</span>
  <KwSelectButton v-model="billing" :options="['Monthly', 'Yearly']" aria-labelledby="doc-sb-billing" />
  <span id="doc-sb-days" class="text-kw-body-sm font-semibold">Days</span>
  <KwSelectButton v-model="days" :options="['Mon', 'Tue', 'Wed']" multiple aria-labelledby="doc-sb-days" />
</div>

```vue
<span id="billing">Billing</span>
<KwSelectButton v-model="billing" :options="['Monthly', 'Yearly']" aria-labelledby="billing" />
```

For a list of objects, use `option-label`, `option-value` and `option-disabled`. `allow-empty="false"` stops the user from turning off the last selected option. `invalid`, `disabled` and `size` also work.

## Accessibility

`KwSelectButton` renders a `<div role="group">`. Each option is a `<button>` with `aria-pressed`.

| Key | Action |
| --- | --- |
| <kbd>Tab</kbd> | Moves focus to the next option. A focus ring shows. |
| <kbd>Enter</kbd>, <kbd>Space</kbd> | Selects the option with focus, or turns it off. |

- Give the group a name with `aria-labelledby`.

## Pass Through

Use `pt` to add classes or attributes. The root has `data-kw-name="select-button"` and `data-kw-section="root"`. Each option is a [ToggleButton](./toggle-button), with `data-kw-name="toggle-button"`.

| Section | Element |
| --- | --- |
| `root` | The `<div>` around the options. |

To style every select button in your app, use the global `pt` with the key `selectButton`. To style its options, use the key `toggleButton`.

## API

`KwSelectButton` takes all the props, slots and events of [PrimeVue 4's SelectButton](https://v4.primevue.org/selectbutton/#api), with these changes:

| PrimeVue | KwSelectButton |
| --- | --- |
| `pt` | The Kwenzio `pt` (see [Pass Through](#pass-through)). It has no `pcToggleButton` section: use the global `toggleButton` key. |
| `ptOptions`, `unstyled`, `dt` | Removed. `KwSelectButton` is always unstyled, and Kwenzio gives the styles. |
