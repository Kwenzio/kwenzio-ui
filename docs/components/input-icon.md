# InputIcon

`KwInputIcon` holds the icon in an [IconField](./icon-field). It wraps PrimeVue's InputIcon and adds the Kwenzio styles.

## When to use

- Only in a `KwIconField`, before or after the field.

**Related:** [IconField](./icon-field), [InputText](./input-text).

## Import

```ts
import { KwInputIcon } from "kwenzio-ui";
```

## Examples

Put your icon in the default slot. See [IconField](./icon-field) for live examples.

```vue
<KwIconField>
  <KwInputIcon><SearchIcon aria-hidden="true" /></KwInputIcon>
  <KwInputText aria-label="Search" />
</KwIconField>
```

The icon has the muted text color and the size `1em`. PrimeVue's `class` prop for a font icon also works: `<KwInputIcon class="my-icon" />`.

## Accessibility

`KwInputIcon` renders a `<span>`. It is not interactive: it gets no clicks and no focus. Give your icon `aria-hidden="true"`.

## Pass Through

Use `pt` to add classes or attributes. The root has `data-kw-name="input-icon"` and `data-kw-section="root"`.

| Section | Element |
| --- | --- |
| `root` | The `<span>` element. |

```vue
<KwInputIcon :pt="{ root: { class: 'text-kw-primary' } }"><SearchIcon /></KwInputIcon>
```

To style every input icon in your app, use the global `pt` with the key `inputIcon`.

## API

`KwInputIcon` takes all the props and slots of [PrimeVue 4's InputIcon](https://v4.primevue.org/iconfield/#api), with these changes:

| PrimeVue | KwInputIcon |
| --- | --- |
| `pt` | The Kwenzio `pt` (see [Pass Through](#pass-through)). |
| `ptOptions`, `unstyled`, `dt` | Removed. `KwInputIcon` is always unstyled, and Kwenzio gives the styles. |
