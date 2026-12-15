<script setup>
import { ref } from "vue";
import { KwSlider } from "kwenzio-ui";

const volume = ref(40);
const price = ref([20, 80]);
</script>

# Slider

`KwSlider` lets the user choose a number, or a range of numbers, with a handle on a track. It wraps PrimeVue's Slider and adds the Kwenzio styles.

## When to use

- When the approximate value is more important than the exact value, for example a volume or a price range.

## When not to use

- When the user must type an exact number. Use [InputNumber](./input-number).
- For a few named choices. Use [SelectButton](./select-button) or [RadioButton](./radio-button).

**Related:** [InputNumber](./input-number), [Rating](./rating).

## Import

```ts
import { KwSlider } from "kwenzio-ui";
```

## Examples

### Value and range

`v-model` is a number. With `range`, it is an array of 2 numbers, and the slider has 2 handles. `min` and `max` set the limits (the defaults are 0 and 100). `step` sets the distance between 2 values.

<div class="vp-raw flex max-w-sm flex-col gap-kw-6 rounded-kw-md border border-kw-border p-kw-4 font-kw-body text-kw-fg">
  <KwSlider v-model="volume" aria-label="Volume" />
  <span class="text-kw-body-sm text-kw-fg-muted">Volume: {{ volume }}</span>
  <KwSlider v-model="price" range aria-label="Price" />
  <span class="text-kw-body-sm text-kw-fg-muted">Price: {{ price[0] }} to {{ price[1] }}</span>
</div>

```vue
<KwSlider v-model="volume" aria-label="Volume" />
<KwSlider v-model="price" range aria-label="Price" />
```

### Vertical

`orientation="vertical"` turns the slider. Its height is 14rem: change it with `pt`.

<div class="vp-raw flex gap-kw-8 rounded-kw-md border border-kw-border p-kw-4">
  <KwSlider v-model="volume" orientation="vertical" aria-label="Volume" />
  <KwSlider v-model="price" range orientation="vertical" aria-label="Price" />
</div>

```vue
<KwSlider v-model="volume" orientation="vertical" aria-label="Volume" />
```

### Disabled

<div class="vp-raw flex max-w-sm flex-col rounded-kw-md border border-kw-border p-kw-4">
  <KwSlider :model-value="30" disabled aria-label="Disabled" />
</div>

```vue
<KwSlider v-model="volume" disabled aria-label="Volume" />
```

## Accessibility

Each handle has `role="slider"`, with `aria-valuemin`, `aria-valuemax`, `aria-valuenow` and `aria-orientation`.

| Key | Action |
| --- | --- |
| <kbd>Tab</kbd> | Moves focus to the handle, or to each of the 2 handles. A focus ring shows. |
| <kbd>→</kbd> <kbd>↑</kbd> | Makes the value larger by `step`, or by 1. |
| <kbd>←</kbd> <kbd>↓</kbd> | Makes the value smaller by `step`, or by 1. |
| <kbd>Page Up</kbd> <kbd>Page Down</kbd> | Makes the value larger or smaller by 10, or by `step` if it is set. |
| <kbd>Home</kbd> <kbd>End</kbd> | Sets the value to `min` or `max`. |

- Give each slider a name with `aria-label` or `aria-labelledby`. In range mode, the 2 handles get the same name.
- In a right-to-left page, the slider starts on the right. The arrow keys work as in a left-to-right page: <kbd>→</kbd> makes the value larger.
- **Kwenzio fix:** in PrimeVue 4.5.5, a disabled handle stays in the Tab order, and its arrow keys still change the value. `KwSlider` gives a disabled handle `tabindex="-1"` and `aria-disabled="true"`.

## Pass Through

Use `pt` to add classes or attributes to each part. Each part has a `data-kw-section` attribute, and the root also has `data-kw-name="slider"`. The `data-p` attribute of each part is `horizontal` or `vertical`.

| Section | Element |
| --- | --- |
| `root` | The track. |
| `range` | The filled part of the track. |
| `handle` | The handle. |
| `startHandler` | The first handle, in range mode. |
| `endHandler` | The second handle, in range mode. |

```vue
<KwSlider v-model="volume" :pt="{ range: { class: 'bg-kw-accent!' }, handle: { class: 'border-kw-accent!' } }" />
```

The `!` modifier makes your class win over the Kwenzio class for the same CSS property. Without it, the order in Tailwind's CSS file decides.

To style every slider in your app, use the global `pt` with the key `slider`.

## API

`KwSlider` takes all the props and events of [PrimeVue 4's Slider](https://v4.primevue.org/slider/#api), with these changes:

| PrimeVue | KwSlider |
| --- | --- |
| `pt` | The Kwenzio `pt` (see [Pass Through](#pass-through)). |
| `ptOptions`, `unstyled`, `dt` | Removed. `KwSlider` is always unstyled, and Kwenzio gives the styles. |
