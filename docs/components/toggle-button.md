<script setup>
import { ref } from "vue";
import { KwToggleButton } from "kwenzio-ui";

const bold = ref(false);
</script>

# ToggleButton

`KwToggleButton` is a button that stays on or off. It wraps PrimeVue's ToggleButton and adds the Kwenzio styles.

## When to use

- For an option in a toolbar, for example "Bold" in a text editor or "Show archived" above a list.

## When not to use

- For a setting in a settings page. Use [ToggleSwitch](./toggle-switch).
- To select one option from a group. Use [SelectButton](./select-button).

**Related:** [SelectButton](./select-button), [ToggleSwitch](./toggle-switch), [Button](./button).

## Import

```ts
import { KwToggleButton } from "kwenzio-ui";
```

## Examples

### Basic

`v-model` is `true` or `false`. `on-label` and `off-label` set the text. When the button is on, it has the primary color.

<div class="vp-raw flex flex-wrap items-center gap-kw-3 rounded-kw-md border border-kw-border p-kw-4">
  <KwToggleButton v-model="bold" on-label="Bold" off-label="Bold" />
  <KwToggleButton :model-value="true" on-label="On" off-label="Off" />
  <KwToggleButton disabled on-label="On" off-label="Disabled" />
</div>

```vue
<KwToggleButton v-model="bold" on-label="Bold" off-label="Bold" />
```

`invalid` and `size` (`small`, `large`) also work. For an icon, use the `icon` slot or PrimeVue's `on-icon` and `off-icon` classes. Kwenzio gives no default icon.

## Accessibility

`KwToggleButton` renders a `<button>` with `aria-pressed`.

| Key | Action |
| --- | --- |
| <kbd>Tab</kbd> | Moves focus to the button. A focus ring shows. |
| <kbd>Enter</kbd>, <kbd>Space</kbd> | Turns the button on or off. |

- Use the same text for `on-label` and `off-label`. A screen reader says "pressed" or "not pressed". If the text changes too, the meaning is not clear.
- An icon-only toggle button needs `aria-label`.

## Pass Through

Use `pt` to add classes or attributes to each part. Each part has a `data-kw-section` attribute, and the root also has `data-kw-name="toggle-button"`.

| Section | Element |
| --- | --- |
| `root` | The `<button>` element. |
| `content` | The box around the icon and the label. |
| `icon` | The icon, with `on-icon` or `off-icon`. |
| `label` | The text. |

To style every toggle button in your app, use the global `pt` with the key `toggleButton`. This also styles the options of [SelectButton](./select-button).

## API

`KwToggleButton` takes all the props, slots and events of [PrimeVue 4's ToggleButton](https://v4.primevue.org/togglebutton/#api), with these changes:

| PrimeVue | KwToggleButton |
| --- | --- |
| `pt` | The Kwenzio `pt` (see [Pass Through](#pass-through)). |
| `ptOptions`, `unstyled`, `dt` | Removed. `KwToggleButton` is always unstyled, and Kwenzio gives the styles. |
