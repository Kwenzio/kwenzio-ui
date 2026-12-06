<script setup>
import { h } from "vue";
import { KwMessage } from "kwenzio-ui";

// a small inline icon for the demos. Use any icon set in your app
const StarIcon = (props) =>
  h("svg", { ...props, width: 16, height: 16, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": 2, "stroke-linejoin": "round", "aria-hidden": "true" }, [h("path", { d: "M12 2l3 7h7l-5.5 4.5 2 7.5-6.5-4.5-6.5 4.5 2-7.5L2 9h7z" })]);

const severities = ["success", "info", "warn", "error", "secondary", "contrast"];
</script>

# Message

`KwMessage` shows a short message in the page, for example "Your changes are saved". It wraps PrimeVue's Message and adds the Kwenzio styles.

## When to use

- To tell the user the result of an action, in the place where it happened.
- To show information or a warning about a page or a form, for example "Your trial ends in 3 days".
- With `variant="simple"`, to show a validation error below a form field.

## When not to use

- For a message that floats above the page and goes away. Use [Toast](./toast).
- For a question that the user must answer. Use [ConfirmDialog](./confirm-dialog).
- For a status word on an item. Use [Tag](./tag).

**Related:** [Tag](./tag), [Card](./card).

## Import

```ts
import { KwMessage } from "kwenzio-ui";
```

## Examples

### Severities

`severity` sets the border and the icon color. The text color does not change, so it is easy to read.

<div class="vp-raw flex flex-col gap-kw-3 rounded-kw-md border border-kw-border p-kw-4">
  <KwMessage v-for="s in severities" :key="s" :severity="s">Severity: {{ s }}.</KwMessage>
</div>

```vue
<KwMessage severity="success">Your changes are saved.</KwMessage>
<KwMessage severity="info">A new version is available.</KwMessage>
<KwMessage severity="warn">Your trial ends in 3 days.</KwMessage>
<KwMessage severity="error">The file is too large.</KwMessage>
<KwMessage severity="secondary">No filters are on.</KwMessage>
<KwMessage severity="contrast">You are offline.</KwMessage>
```

### Variants and sizes

`variant` is `outlined` (no background) or `simple` (text only). `size` is `small` or `large`.

<div class="vp-raw flex flex-col gap-kw-3 rounded-kw-md border border-kw-border p-kw-4">
  <KwMessage severity="info" variant="outlined">Outlined</KwMessage>
  <KwMessage severity="info" variant="simple">Simple</KwMessage>
  <KwMessage severity="success" size="small">Small</KwMessage>
  <KwMessage severity="success" size="large">Large</KwMessage>
</div>

```vue
<KwMessage severity="info" variant="outlined">Outlined</KwMessage>
<KwMessage severity="info" variant="simple">Simple</KwMessage>
<KwMessage severity="success" size="small">Small</KwMessage>
<KwMessage severity="success" size="large">Large</KwMessage>
```

### Icon and close

Kwenzio gives no default icon. Put your icon in the `icon` slot, and bind the slot scope to it: `v-bind="scope"`. The scope has the severity color.

`closable` adds a close button, with Lucide's `X` icon. To use another icon, give the `closeicon` slot. The message hides itself and emits `close`. `life` hides the message after a time in milliseconds, and emits `life-end`.

<div class="vp-raw flex flex-col gap-kw-3 rounded-kw-md border border-kw-border p-kw-4">
  <KwMessage severity="warn" closable>
    <template #icon="scope"><StarIcon v-bind="scope" /></template>
    Your trial ends in 3 days.
  </KwMessage>
</div>

```vue
<KwMessage severity="warn" closable>
  <template #icon="scope">
    <StarIcon v-bind="scope" />
  </template>
  Your trial ends in 3 days.
</KwMessage>
```

## Accessibility

`KwMessage` renders a `<div>` with `role="alert"`, `aria-live="assertive"` and `aria-atomic="true"`.

| Key | Action |
| --- | --- |
| <kbd>Tab</kbd> | Moves focus to the close button. A focus ring shows. |
| <kbd>Enter</kbd>, <kbd>Space</kbd> | Closes the message. |

- A screen reader reads the message immediately when it appears, and stops what it reads now. Show a message only after a user action, not when the page loads.
- The close button has the name "Close", from PrimeVue's locale (`locale.aria.close`). Translate it with PrimeVue's locale.
- Do not use `life` for a message that the user must read. Some users need more time.
- The color alone does not give the meaning. The text must say it.

## Pass Through

Use `pt` to add classes or attributes to each part. Each part has a `data-kw-section` attribute, and the root also has `data-kw-name="message"`.

| Section | Element |
| --- | --- |
| `root` | The `<div>` element. |
| `contentWrapper` | The box around the content. |
| `content` | The row with the icon, the text and the close button. |
| `icon` | The icon. With the `icon` slot, it is in the slot scope. |
| `text` | The text. |
| `closeButton` | The close `<button>`, with `closable`. |
| `closeIcon` | The icon in the close button. |

```vue
<KwMessage severity="info" :pt="{ text: { class: 'font-semibold' } }">Saved.</KwMessage>
```

To style every message in your app, use the global `pt` with the key `message`:

```ts
app.use(KwenzioUI, {
  pt: { message: { root: { class: "shadow-kw-sm" } } },
});
```

## API

`KwMessage` takes all the props, slots and events of [PrimeVue 4's Message](https://v4.primevue.org/message/#api), with these changes:

| PrimeVue | KwMessage |
| --- | --- |
| `pt` | The Kwenzio `pt` (see [Pass Through](#pass-through)). |
| `ptOptions`, `unstyled`, `dt` | Removed. `KwMessage` is always unstyled, and Kwenzio gives the styles. |
| `icon` slot | The scope also has the icon's Kwenzio classes and attributes. |
