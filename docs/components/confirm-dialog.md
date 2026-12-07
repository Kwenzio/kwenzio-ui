<script setup>
import { KwButton, KwConfirmDialog, useKwConfirm } from "kwenzio-ui";

const confirm = useKwConfirm();
const remove = () =>
  confirm.require({
    group: "docs",
    header: "Delete project?",
    message: "This deletes the project and all its files. You cannot undo this.",
    rejectProps: { label: "Cancel", severity: "secondary", variant: "text" },
    acceptProps: { label: "Delete", severity: "danger" },
  });
</script>

# ConfirmDialog

`KwConfirmDialog` asks the user to confirm an action, for example "Delete project?". It wraps PrimeVue's ConfirmDialog and adds the Kwenzio styles.

## When to use

- Before an action that the user cannot undo, for example a delete.
- Before an action with a large effect, for example "Send to 2,000 customers?".

## When not to use

- For actions that the user can undo. Do the action, and show a [Toast](./toast) with an "Undo" button.
- For a form or other content. Use [Dialog](./dialog).

**Related:** [Dialog](./dialog), [Toast](./toast).

## Import

```ts
import { KwConfirmDialog, useKwConfirm } from "kwenzio-ui";
```

`KwenzioUI` installs PrimeVue's ConfirmationService, so `useKwConfirm()` works with no more setup. With `primevue: false`, install the service yourself.

## Examples

### Basic

Put one `KwConfirmDialog` in your app, for example in `App.vue`. Then call `useKwConfirm()` in a component, and `require()` with the options. `accept` and `reject` are the functions that run for each answer. `group` connects a `require()` call to one `KwConfirmDialog`.

<div class="vp-raw rounded-kw-md border border-kw-border p-kw-4">
  <KwButton label="Delete project" severity="danger" @click="remove" />
  <KwConfirmDialog group="docs" />
</div>

```vue
<script setup>
import { useKwConfirm } from "kwenzio-ui";

const confirm = useKwConfirm();
const remove = () =>
  confirm.require({
    header: "Delete project?",
    message: "This deletes the project and all its files. You cannot undo this.",
    rejectProps: { label: "Cancel", severity: "secondary", variant: "text" },
    acceptProps: { label: "Delete", severity: "danger" },
    accept: () => deleteProject(),
  });
</script>

<template>
  <KwButton label="Delete project" severity="danger" @click="remove" />
  <KwConfirmDialog />
</template>
```

`rejectProps` and `acceptProps` are [Button](./button) props. Without them, the buttons are "No" and "Yes", from PrimeVue's locale.

### Icon

Kwenzio gives no default icon. Give the `icon` slot, or the `icon` option with an icon class.

```vue
<KwConfirmDialog>
  <template #icon>
    <TriangleAlert class="size-6 shrink-0 text-kw-error" />
  </template>
</KwConfirmDialog>
```

## Accessibility

`KwConfirmDialog` renders a `<div>` with `role="alertdialog"` and `aria-modal="true"`. `aria-labelledby` points to the header.

| Key | Action |
| --- | --- |
| <kbd>Tab</kbd> | Moves focus to the next button. A focus ring shows. The focus stays in the dialog. |
| <kbd>Enter</kbd>, <kbd>Space</kbd> | Clicks the button with the focus. |
| <kbd>Escape</kbd> | Closes the dialog, with no answer. |

- When the dialog opens, the focus goes to the accept button. For a dangerous action, give `defaultFocus: "reject"`, so <kbd>Enter</kbd> does not confirm by mistake.
- Write a button label that says the action, for example "Delete", not "Yes".
- The close button uses PrimeVue's icon, not a Lucide icon: PrimeVue gives no slot for it.

## Pass Through

Use `pt` to add classes or attributes to each part. Each part has a `data-kw-section` attribute, and the root also has `data-kw-name="confirm-dialog"`.

| Section | Element |
| --- | --- |
| `mask` | The backdrop. |
| `root` | The dialog `<div>`. |
| `header` | The row with the title and the close button. |
| `title` | The title, from `header`. |
| `headerActions` | The box with the close button. |
| `content` | The row with the icon and the message. |
| `icon` | The icon, from the `icon` option. |
| `message` | The message text. |
| `footer` | The row with the buttons. |

PrimeVue renders a Dialog inside: in function-form `pt`, the dialog sections get the Dialog's props. The 3 buttons get the [Button](./button) styles, and the global `pt` with the key `button`.

To style every confirm dialog in your app, use the global `pt` with the key `confirmDialog`:

```ts
app.use(KwenzioUI, {
  pt: { confirmDialog: { root: { class: "w-sm" } } },
});
```

## API

`KwConfirmDialog` takes all the props and slots of [PrimeVue 4's ConfirmDialog](https://v4.primevue.org/confirmdialog/#api), with these changes:

| PrimeVue | KwConfirmDialog |
| --- | --- |
| `pt` | The Kwenzio `pt` (see [Pass Through](#pass-through)). |
| `ptOptions`, `unstyled`, `dt` | Removed. `KwConfirmDialog` is always unstyled, and Kwenzio gives the styles. |
| `useConfirm()` | `useKwConfirm()`. It returns the same `require()` and `close()`. |
