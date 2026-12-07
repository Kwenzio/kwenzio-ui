<script setup>
import { KwButton, KwToast, useKwToast } from "kwenzio-ui";

const toast = useKwToast();
const severities = ["info", "success", "warn", "error", "secondary", "contrast"];
const show = (severity) =>
  toast.add({ severity, summary: `A ${severity} message`, detail: "The detail text of the message.", life: 5000, group: "docs" });
</script>

# Toast

`KwToast` shows short messages that float above the page, for example "Changes saved". It wraps PrimeVue's Toast and adds the Kwenzio styles.

## When to use

- To tell the user the result of an action, when the place of the action is not important.
- For a result that comes later, for example "Your export is ready".

## When not to use

- For a message that belongs to one part of the page, for example a form error. Use [Message](./message).
- For a question that the user must answer. Use [ConfirmDialog](./confirm-dialog).

**Related:** [Message](./message), [ConfirmDialog](./confirm-dialog).

## Import

```ts
import { KwToast, useKwToast } from "kwenzio-ui";
```

`KwenzioUI` installs PrimeVue's ToastService, so `useKwToast()` works with no more setup. With `primevue: false`, install the service yourself.

## Examples

### Severities

Put one `KwToast` in your app, for example in `App.vue`. Then call `useKwToast()` in a component, and `add()` with a message. `life` removes the message after a time in milliseconds.

<div class="vp-raw flex flex-wrap gap-kw-2 rounded-kw-md border border-kw-border p-kw-4">
  <KwButton v-for="s in severities" :key="s" :label="s" severity="secondary" @click="show(s)" />
  <KwToast group="docs" />
</div>

```vue
<script setup>
import { useKwToast } from "kwenzio-ui";

const toast = useKwToast();
const save = () => toast.add({ severity: "success", summary: "Saved", detail: "All changes are saved.", life: 5000 });
</script>

<template>
  <KwButton label="Save" @click="save" />
  <KwToast />
</template>
```

`position` is `top-right` (the default), `top-left`, `top-center`, `bottom-right`, `bottom-left`, `bottom-center` or `center`. `group` connects an `add()` call to one `KwToast`.

### Icons

The `info`, `success`, `warn` and `error` messages show a Lucide icon: `Info`, `CircleCheck`, `TriangleAlert` and `CircleX`. A message with no severity is `info`. The `secondary` and `contrast` messages have no icon.

To use other icons, give the `messageicon` slot, and bind the slot scope to your icon: `v-bind="scope"`. PrimeVue's `infoIcon`, `successIcon`, `warnIcon` and `errorIcon` class props also replace them. The close button uses Lucide's `X` icon. The `closeicon` slot and the `closeIcon` prop replace it.

## Accessibility

Each message is a `<div>` with `role="alert"`, `aria-live="assertive"` and `aria-atomic="true"`.

| Key | Action |
| --- | --- |
| <kbd>Tab</kbd> | Moves focus to the close button of a message. A focus ring shows. |
| <kbd>Enter</kbd>, <kbd>Space</kbd> | Removes the message. |

- A screen reader reads the message immediately, and stops what it reads now. Show a toast only after a user action.
- A message with `life` goes away. Do not use `life` for a message that the user must read or act on. Some users need more time. A message stays while the pointer is on it.
- The focus does not move to a new message. Do not put the only way to do an action in a toast.
- The close button has the name "Close", from PrimeVue's locale (`locale.aria.close`).

## Pass Through

Use `pt` to add classes or attributes to each part. Each part has a `data-kw-section` attribute, and the root also has `data-kw-name="toast"`.

| Section | Element |
| --- | --- |
| `root` | The fixed box that holds the messages. `data-p` has the position. |
| `message` | One message. |
| `messageContent` | The row with the icon, the text and the close button. |
| `messageIcon` | The icon. With the `messageicon` slot, it is in the slot scope. |
| `messageText` | The box with the summary and the detail. |
| `summary` | The summary text. |
| `detail` | The detail text. |
| `buttonContainer` | The box around the close button. |
| `closeButton` | The close `<button>`. |
| `closeIcon` | The icon in the close button. |

In function-form `pt`, the sections of a message also get the message in `props.message`:

```ts
app.use(KwenzioUI, {
  pt: {
    toast: {
      summary: ({ props }) => ({ class: props.message?.severity === "error" ? "text-kw-error" : "" }),
    },
  },
});
```

## API

`KwToast` takes all the props, slots and events of [PrimeVue 4's Toast](https://v4.primevue.org/toast/#api), with these changes:

| PrimeVue | KwToast |
| --- | --- |
| `pt` | The Kwenzio `pt` (see [Pass Through](#pass-through)). |
| `ptOptions`, `unstyled`, `dt` | Removed. `KwToast` is always unstyled, and Kwenzio gives the styles. |
| `messageicon`, `icon`, `closeicon` slots | The scope also has the icon's Kwenzio classes and attributes. |
| `useToast()` | `useKwToast()`. It returns the same `add()`, `remove()`, `removeGroup()` and `removeAllGroups()`. |
