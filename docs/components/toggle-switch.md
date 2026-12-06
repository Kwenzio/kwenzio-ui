<script setup>
import { ref } from "vue";
import { KwToggleSwitch } from "kwenzio-ui";

const alerts = ref(true);
</script>

# ToggleSwitch

`KwToggleSwitch` turns a setting on or off. It wraps PrimeVue's ToggleSwitch and adds the Kwenzio styles.

## When to use

- For a setting that applies immediately, for example "Email notifications".

## When not to use

- In a form that the user must submit. Use [Checkbox](./checkbox).

**Related:** [Checkbox](./checkbox), [ToggleButton](./toggle-button).

## Import

```ts
import { KwToggleSwitch } from "kwenzio-ui";
```

## Examples

### Basic

`v-model` is `true` or `false`. Use `input-id` to connect the `<label>`.

<div class="vp-raw flex items-center gap-kw-2 rounded-kw-md border border-kw-border p-kw-4 font-kw-body text-kw-fg">
  <KwToggleSwitch v-model="alerts" input-id="doc-ts-alerts" />
  <label for="doc-ts-alerts">Email notifications</label>
</div>

```vue
<KwToggleSwitch v-model="alerts" input-id="alerts" />
<label for="alerts">Email notifications</label>
```

### States

`invalid` and `disabled` also work. In a right-to-left page, the handle moves from right to left.

<div class="vp-raw flex flex-wrap items-center gap-kw-4 rounded-kw-md border border-kw-border p-kw-4">
  <KwToggleSwitch aria-label="Invalid" invalid />
  <KwToggleSwitch aria-label="Disabled" disabled />
  <KwToggleSwitch aria-label="Disabled, on" disabled :model-value="true" />
</div>

```vue
<KwToggleSwitch invalid />
<KwToggleSwitch disabled v-model="on" />
```

To put content in the handle, for example an icon, use the `handle` slot. Its scope has `checked`.

## Accessibility

`KwToggleSwitch` renders an `<input type="checkbox" role="switch">` with `aria-checked`. The input is invisible, on top of the visible track.

| Key | Action |
| --- | --- |
| <kbd>Tab</kbd> | Moves focus to the switch. The track shows a focus ring. |
| <kbd>Space</kbd> | Turns the switch on or off. |

- Give each switch a name: a `<label for="…">` with the same `input-id`, or `aria-label`.
- The label must say the setting, not the state. A screen reader says "on" or "off".

## Pass Through

Use `pt` to add classes or attributes to each part. Each part has a `data-kw-section` attribute, and the root also has `data-kw-name="toggle-switch"`.

| Section | Element |
| --- | --- |
| `root` | The `<div>` around the switch. |
| `input` | The invisible `<input>`. |
| `slider` | The visible track. |
| `handle` | The circle that moves. |

To style every switch in your app, use the global `pt` with the key `toggleSwitch`.

## API

`KwToggleSwitch` takes all the props, slots and events of [PrimeVue 4's ToggleSwitch](https://v4.primevue.org/toggleswitch/#api), with these changes:

| PrimeVue | KwToggleSwitch |
| --- | --- |
| `pt` | The Kwenzio `pt` (see [Pass Through](#pass-through)). |
| `ptOptions`, `unstyled`, `dt` | Removed. `KwToggleSwitch` is always unstyled, and Kwenzio gives the styles. |
