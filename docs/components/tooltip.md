<script setup>
import { KwButton, vKwTooltip } from "kwenzio-ui";
</script>

# Tooltip

`vKwTooltip` shows a short hint next to an element. It is a directive, not a component: write `v-kw-tooltip` on the element. It calls PrimeVue's Tooltip directive and adds the Kwenzio styles.

## When to use

- To give the name of an icon-only button to sighted users.
- To give a short extra hint, for example a keyboard shortcut.

## When not to use

- For information that the user must have. Some users never see a tooltip: touch screens have no hover. Put the information in the page.
- For interactive content, for example a link. Use [Popover](./popover).

**Related:** [Popover](./popover), [Button](./button).

## Import

```ts
import { vKwTooltip } from "kwenzio-ui";
```

In `<script setup>`, a directive whose name starts with `v` works in the template with no registration: `vKwTooltip` becomes `v-kw-tooltip`. To use it in all components, register it one time: `app.directive("kw-tooltip", vKwTooltip)`.

## Examples

### Positions

The value is the text. The modifiers `.top`, `.right`, `.bottom` and `.left` set the position. The default is `.right`.

<div class="vp-raw flex flex-wrap gap-kw-3 rounded-kw-md border border-kw-border p-kw-8">
  <KwButton v-kw-tooltip.top="'Tooltip on top'" label="Top" severity="secondary" />
  <KwButton v-kw-tooltip.right="'Tooltip on the right'" label="Right" severity="secondary" />
  <KwButton v-kw-tooltip.bottom="'Tooltip at the bottom'" label="Bottom" severity="secondary" />
  <KwButton v-kw-tooltip.left="'Tooltip on the left'" label="Left" severity="secondary" />
</div>

```vue
<KwButton v-kw-tooltip.top="'Tooltip on top'" label="Top" />
<KwButton v-kw-tooltip.bottom="'Tooltip at the bottom'" label="Bottom" />
```

### Options

The value can also be an object with PrimeVue's tooltip options, for example `showDelay`, `hideDelay`, `autoHide` and `disabled`. `.focus` shows the tooltip on keyboard focus, not on hover.

<div class="vp-raw flex flex-wrap gap-kw-3 rounded-kw-md border border-kw-border p-kw-8">
  <KwButton v-kw-tooltip="{ value: 'Shows after 500 ms', showDelay: 500 }" label="Delay" severity="secondary" />
  <KwButton v-kw-tooltip.focus="'Shows on focus'" label="On focus" severity="secondary" />
</div>

```vue
<KwButton v-kw-tooltip="{ value: 'Shows after 500 ms', showDelay: 500 }" label="Delay" />
<KwButton v-kw-tooltip.focus="'Shows on focus'" label="On focus" />
```

## Accessibility

The tooltip is a `<div>` with `role="tooltip"`. It shows on hover by default, and with `.focus`, on keyboard focus.

| Key | Action |
| --- | --- |
| <kbd>Tab</kbd> | With `.focus`, moves focus to the element and shows the tooltip. |
| <kbd>Escape</kbd> | With `.focus`, hides the tooltip. |

- PrimeVue does not connect the tooltip to the element with `aria-describedby`. A screen reader does not read the tooltip. Give the element its own name, for example `aria-label` on an icon-only button.
- Without `.focus`, keyboard users never see the tooltip. Use `.focus` when the tooltip helps keyboard users too.
- By default, the tooltip does not take the pointer. With `autoHide: false`, the user can move the pointer onto it, for example to select the text.

## Pass Through

Give `pt` in the options object. Each part has a `data-kw-section` attribute, and the root also has `data-kw-name="tooltip"`.

| Section | Element |
| --- | --- |
| `root` | The tooltip `<div>`. `data-p-position` has the position. |
| `arrow` | The arrow. |
| `text` | The box with the text. |

```vue
<KwButton
  v-kw-tooltip="{ value: 'Primary tooltip', pt: { text: { class: 'bg-kw-primary! text-kw-on-primary!' }, arrow: { class: 'bg-kw-primary!' } } }"
  label="Primary"
/>
```

To style every tooltip in your app, use the global `pt` with the key `tooltip`:

```ts
app.use(KwenzioUI, {
  pt: { tooltip: { text: { class: "text-kw-body-xs" } } },
});
```

## API

`vKwTooltip` takes the value and the modifiers of [PrimeVue 4's Tooltip](https://v4.primevue.org/tooltip/#api), with these changes:

| PrimeVue | vKwTooltip |
| --- | --- |
| `pt` option | The Kwenzio `pt` (see [Pass Through](#pass-through)). |
| `ptOptions`, `unstyled`, `dt` options | Removed. `vKwTooltip` is always unstyled, and Kwenzio gives the styles. |
