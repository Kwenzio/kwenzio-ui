<script setup>
import { ref } from "vue";
import { KwRating } from "kwenzio-ui";

const stars = ref(3);
</script>

# Rating

`KwRating` lets the user give a score with stars. It wraps PrimeVue's Rating and adds the Kwenzio styles.

## When to use

- For a score from 1 to a small number, for example a review of a product.
- With `readonly`, to show a score.

## When not to use

- For a value on a large scale. Use [Slider](./slider) or [InputNumber](./input-number).

**Related:** [Slider](./slider), [RadioButton](./radio-button).

## Import

```ts
import { KwRating } from "kwenzio-ui";
```

## Examples

### Basic

`v-model` is the number of stars. `stars` sets how many stars there are (the default is 5).

<div class="vp-raw flex max-w-sm flex-col gap-kw-3 rounded-kw-md border border-kw-border p-kw-4 font-kw-body text-kw-fg">
  <KwRating v-model="stars" role="radiogroup" aria-label="Your rating" />
  <span class="text-kw-body-sm text-kw-fg-muted">Rating: {{ stars }}</span>
  <KwRating :model-value="7" :stars="10" role="radiogroup" aria-label="Score" />
</div>

```vue
<KwRating v-model="stars" role="radiogroup" aria-label="Your rating" />
<KwRating v-model="score" :stars="10" role="radiogroup" aria-label="Score" />
```

### Readonly and disabled

<div class="vp-raw flex max-w-sm flex-col gap-kw-3 rounded-kw-md border border-kw-border p-kw-4">
  <KwRating :model-value="4" readonly role="radiogroup" aria-label="Readonly" />
  <KwRating :model-value="2" disabled role="radiogroup" aria-label="Disabled" />
</div>

```vue
<KwRating :model-value="4" readonly />
<KwRating :model-value="2" disabled />
```

### Icons

The icon is Lucide's `Star`. To use another icon, give the `onicon` and `officon` slots, or PrimeVue's `on-icon` and `off-icon` classes.

```vue
<script setup>
import { Heart } from "@lucide/vue";
</script>

<KwRating v-model="stars">
  <template #onicon><Heart class="size-5 fill-current" aria-hidden="true" /></template>
  <template #officon><Heart class="size-5" aria-hidden="true" /></template>
</KwRating>
```

## Accessibility

Each star holds a hidden `<input type="radio">`, so the stars work as a radio group.

| Key | Action |
| --- | --- |
| <kbd>Tab</kbd> | Moves focus to the selected star, or to the first star. A focus ring shows around the star. |
| <kbd>→</kbd> <kbd>↓</kbd> | Selects the next star. |
| <kbd>←</kbd> <kbd>↑</kbd> | Selects the previous star. |

- Each radio input gets a name from the PrimeVue locale keys `aria.star` and `aria.stars` (for example "3 stars").
- The root has no role and no name. Give it `role="radiogroup"` and an `aria-label` (or `aria-labelledby`), so a screen reader says what the score is for.

## Pass Through

Use `pt` to add classes or attributes to each part. Each part has a `data-kw-section` attribute, and the root also has `data-kw-name="rating"`.

| Section | Element |
| --- | --- |
| `root` | The `<div>` around the stars. |
| `option` | One star. Its `data-p` has `active`, `readonly`, `disabled` and `focus-visible`. |
| `onIcon` | The icon of a selected star. |
| `offIcon` | The icon of a star that is not selected. |
| `hiddenOptionInputContainer` | The hidden box around each radio input. |
| `hiddenOptionInput` | The radio input. |

```vue
<KwRating v-model="stars" :pt="{ option: { class: 'data-[p~=active]:text-kw-warning!' } }" />
```

The `!` modifier makes your class win over the Kwenzio class for the same CSS property. Without it, the order in Tailwind's CSS file decides.

To style every rating in your app, use the global `pt` with the key `rating`.

## API

`KwRating` takes all the props, slots and events of [PrimeVue 4's Rating](https://v4.primevue.org/rating/#api), with these changes:

| PrimeVue | KwRating |
| --- | --- |
| `pt` | The Kwenzio `pt` (see [Pass Through](#pass-through)). |
| `ptOptions`, `unstyled`, `dt` | Removed. `KwRating` is always unstyled, and Kwenzio gives the styles. |
