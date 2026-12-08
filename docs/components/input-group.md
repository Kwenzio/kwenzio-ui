<script setup>
import { KwInputGroup, KwInputGroupAddon, KwInputText, KwInputNumber } from "kwenzio-ui";
</script>

# InputGroup

`KwInputGroup` puts a field and its addons in one row, for example a unit, a prefix or a button. `KwInputGroupAddon` is the box for text or an icon. They wrap PrimeVue's InputGroup and InputGroupAddon and add the Kwenzio styles.

## When to use

- To show text that is part of the value but that the user does not type, for example `https://` or a currency.
- To join a field and its button, for example a search field.

## When not to use

- For an icon inside the field. Use [IconField](./icon-field).

**Related:** [IconField](./icon-field), [InputText](./input-text), [Fluid](./fluid).

## Import

```ts
import { KwInputGroup, KwInputGroupAddon } from "kwenzio-ui";
```

## Examples

### Addons

Put addons before or after the field. Only the outer corners are round.

<div class="vp-raw flex max-w-md flex-col gap-kw-3 rounded-kw-md border border-kw-border p-kw-4 font-kw-body text-kw-fg">
  <KwInputGroup>
    <KwInputGroupAddon>@</KwInputGroupAddon>
    <KwInputText aria-label="Username" placeholder="Username" />
  </KwInputGroup>
  <KwInputGroup>
    <KwInputGroupAddon>https://</KwInputGroupAddon>
    <KwInputText aria-label="Website" placeholder="example" />
    <KwInputGroupAddon>.com</KwInputGroupAddon>
  </KwInputGroup>
  <KwInputGroup>
    <KwInputGroupAddon>$</KwInputGroupAddon>
    <KwInputNumber aria-label="Price" placeholder="Price" />
    <KwInputGroupAddon>.00</KwInputGroupAddon>
  </KwInputGroup>
</div>

```vue
<KwInputGroup>
  <KwInputGroupAddon>https://</KwInputGroupAddon>
  <KwInputText v-model="site" aria-label="Website" />
  <KwInputGroupAddon>.com</KwInputGroupAddon>
</KwInputGroup>
```

A `KwButton` can also be a part of the group:

```vue
<KwInputGroup>
  <KwInputText v-model="query" aria-label="Search" />
  <KwButton aria-label="Search"><template #icon><Search aria-hidden="true" /></template></KwButton>
</KwInputGroup>
```

The group works with `KwInputText`, `KwInputNumber`, `KwInputMask`, `KwPassword`, `KwSelect`, `KwIconField` and `KwButton`. The field fills the free width.

## Accessibility

`KwInputGroup` and `KwInputGroupAddon` are `<div>` elements with no role. The field and the buttons inside keep their own keyboard behavior.

| Key | Action |
| --- | --- |
| <kbd>Tab</kbd> | Moves focus to each field or button in the group. A focus ring shows on each. The addons get no focus. |

- An addon is not the field's name. Give the field a `<label>`, `aria-labelledby` or `aria-label`.
- A screen reader does not read the addon text with the field. If it is part of the value (for example a currency), say it in the name, for example `aria-label="Price in dollars"`.
- Give an icon in an addon `aria-hidden="true"`.

## Pass Through

Each part has a `pt` prop with one section, `root`. The roots have `data-kw-name="input-group"` and `data-kw-name="input-group-addon"`.

| Component | Section | Element |
| --- | --- | --- |
| `KwInputGroup` | `root` | The row. |
| `KwInputGroupAddon` | `root` | The addon box. |

```vue
<KwInputGroupAddon :pt="{ root: { class: 'bg-kw-primary! text-kw-on-primary! border-kw-primary!' } }">@</KwInputGroupAddon>
```

The `!` modifier makes your class win over the Kwenzio class for the same CSS property. Without it, the order in Tailwind's CSS file decides.

To style every group in your app, use the global `pt` with the keys `inputGroup` and `inputGroupAddon`.

## API

`KwInputGroup` and `KwInputGroupAddon` take all the props and slots of [PrimeVue 4's InputGroup](https://v4.primevue.org/inputgroup/#api), with these changes:

| PrimeVue | Kwenzio |
| --- | --- |
| `pt` | The Kwenzio `pt` (see [Pass Through](#pass-through)). |
| `ptOptions`, `unstyled`, `dt` | Removed. The parts are always unstyled, and Kwenzio gives the styles. |
