<script setup>
import { ref } from "vue";
import { KwTextarea } from "kwenzio-ui";

const notes = ref("");
</script>

# Textarea

`KwTextarea` is a text field with more than one line. It wraps PrimeVue's Textarea and adds the Kwenzio styles.

## When to use

- For long free text: a description, a comment, a message.

## When not to use

- For one line of text. Use [InputText](./input-text).

**Related:** [InputText](./input-text), [FloatLabel](./float-label), [IftaLabel](./ifta-label).

## Import

```ts
import { KwTextarea } from "kwenzio-ui";
```

## Examples

### Basic

Use `v-model` for the value and `rows` for the height. The user can change the height.

<div class="vp-raw flex max-w-sm flex-col gap-kw-2 rounded-kw-md border border-kw-border p-kw-4 font-kw-body text-kw-fg">
  <label for="doc-ta-notes" class="text-kw-body-sm font-semibold">Notes</label>
  <KwTextarea id="doc-ta-notes" v-model="notes" rows="3" />
</div>

```vue
<label for="notes">Notes</label>
<KwTextarea id="notes" v-model="notes" rows="3" />
```

### Auto resize

`auto-resize` makes the field grow with the text. Then the user cannot change the height.

<div class="vp-raw flex max-w-sm flex-col gap-kw-3 rounded-kw-md border border-kw-border p-kw-4">
  <KwTextarea aria-label="Auto resize" auto-resize rows="2" placeholder="Type more lines" />
</div>

```vue
<KwTextarea auto-resize rows="2" />
```

### States

`variant="filled"`, `invalid`, `disabled` and `fluid` work as on [InputText](./input-text#states).

<div class="vp-raw flex max-w-sm flex-col gap-kw-3 rounded-kw-md border border-kw-border p-kw-4">
  <KwTextarea aria-label="Invalid" invalid rows="2" model-value="Too short" />
  <KwTextarea aria-label="Disabled" disabled rows="2" model-value="Disabled" />
</div>

```vue
<KwTextarea invalid v-model="notes" />
<KwTextarea disabled v-model="notes" />
```

## Accessibility

`KwTextarea` renders a `<textarea>` element.

| Key | Action |
| --- | --- |
| <kbd>Tab</kbd> | Moves focus to the field. A focus ring shows. |
| <kbd>Enter</kbd> | Adds a new line. |

- Give each field a name: a `<label for="…">` (best), `aria-labelledby` or `aria-label`.
- `invalid` sets `aria-invalid="true"`. Also tell the user what is wrong in text.

## Pass Through

Use `pt` to add classes or attributes. The textarea has `data-kw-name="textarea"` and `data-kw-section="root"`.

| Section | Element |
| --- | --- |
| `root` | The `<textarea>` element. |

```vue
<KwTextarea :pt="{ root: { class: 'font-kw-mono' } }" />
```

To style every textarea in your app, use the global `pt` with the key `textarea`.

## API

`KwTextarea` takes all the props and events of [PrimeVue 4's Textarea](https://v4.primevue.org/textarea/#api), with these changes:

| PrimeVue | KwTextarea |
| --- | --- |
| `pt` | The Kwenzio `pt` (see [Pass Through](#pass-through)). |
| `ptOptions`, `unstyled`, `dt` | Removed. `KwTextarea` is always unstyled, and Kwenzio gives the styles. |
