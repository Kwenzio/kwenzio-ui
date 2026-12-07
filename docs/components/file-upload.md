<script setup>
import { KwFileUpload } from "kwenzio-ui";

// the docs send nothing: a real app sends the files to its server
const upload = () => {};
</script>

# FileUpload

`KwFileUpload` lets the user choose files, see them in a list and upload them. It wraps PrimeVue's FileUpload and adds the Kwenzio styles.

## When to use

- To attach files to a form, for example a profile photo or invoices.
- To drag and drop files into a box.

## When not to use

- For a link to a file that is already on the web. Use [InputText](./input-text).

**Related:** [Button](./button), [ProgressBar](./progress-bar).

## Import

```ts
import { KwFileUpload } from "kwenzio-ui";
```

## Examples

### Advanced

The default mode has a header with 3 buttons, and a box for the files. The user can also drop files into the box. `url` is the address that gets the files, and `name` is the name of the form field. `multiple`, `accept`, `max-file-size` (in bytes) and `file-limit` limit the files. A file that breaks a limit shows an error [Message](./message).

<div class="vp-raw rounded-kw-md border border-kw-border p-kw-4">
  <KwFileUpload name="files" multiple accept="image/*" :max-file-size="1000000" custom-upload @uploader="upload">
    <template #empty>Drag and drop images here.</template>
  </KwFileUpload>
</div>

```vue
<KwFileUpload name="files" url="/api/upload" multiple accept="image/*" :max-file-size="1000000">
  <template #empty>Drag and drop images here.</template>
</KwFileUpload>
```

To send the files yourself, for example with `fetch`, give `custom-upload` and the `uploader` event. `auto` uploads the files when the user chooses them.

`class` and `style` go to the Choose button, as in PrimeVue. To style the box, use `pt`: `:pt="{ root: { class: 'max-w-xl' } }"`.

### Basic

`mode="basic"` shows only the Choose button and the name of the chosen file. `choose-label` changes the label.

<div class="vp-raw flex flex-col items-start gap-kw-3 rounded-kw-md border border-kw-border p-kw-4">
  <KwFileUpload mode="basic" name="file" accept="image/*" custom-upload @uploader="upload" />
</div>

```vue
<KwFileUpload mode="basic" name="file" url="/api/upload" accept="image/*" auto />
```

The icons are Lucide's `Plus`, `Upload` and `X`. To use other icons, give the `chooseicon`, `uploadicon`, `cancelicon` or `fileremoveicon` slot, and bind the slot scope to your icon: `v-bind="scope"`. PrimeVue's `choose-icon`, `upload-icon` and `cancel-icon` class props also replace them.

## Accessibility

The file `<input>` has the `hidden` attribute. The Choose button opens it.

| Key | Action |
| --- | --- |
| <kbd>Tab</kbd> | Moves focus to the next button. A focus ring shows. |
| <kbd>Enter</kbd>, <kbd>Space</kbd> | Clicks the button with the focus. On Choose, opens the file dialog of the browser. |

- Drag and drop works only with a pointer. A keyboard user chooses the files with the Choose button.
- The remove button of a file gets the name "Remove", and the progress bar gets the name "Upload progress". PrimeVue gives them no name. To change the names, use the global `pt` with the keys `button` and `progressBar`, or give a `content` slot.
- The file preview is decorative (`alt=""`): the file name is next to it.
- The labels "Choose", "Upload", "Cancel", "Pending" and "Completed" come from PrimeVue's locale. The error messages come from props, for example `invalid-file-size-message`.

## Pass Through

Use `pt` to add classes or attributes to each part. Each part has a `data-kw-section` attribute, and the root also has `data-kw-name="file-upload"`.

| Section | Element |
| --- | --- |
| `root` | The box. In `basic` mode, the row with the button. |
| `input` | The hidden file `<input>`. |
| `header` | The row of buttons. |
| `content` | The drop zone. `data-p-highlight="true"` while a file is dragged over it. |
| `file` | One file. |
| `fileThumbnail` | The preview of an image file. |
| `fileInfo` | The box with the name and the size. |
| `fileName` | The file name. |
| `fileSize` | The file size. |
| `fileActions` | The box with the remove button. |
| `empty` | The box of the `empty` slot, when there are no files. |
| `basicContent` | In `basic` mode, the box with the button and the file name. |

The buttons have the [Button](./button) styles, the "Pending" label has the [Badge](./badge) styles, and the progress bar and the errors have the [ProgressBar](./progress-bar) and [Message](./message) styles. Each also gets the global `pt` with its key.

```vue
<KwFileUpload name="files" :pt="{ content: { class: 'min-h-40' } }" />
```

To style every file upload in your app, use the global `pt` with the key `fileUpload`:

```ts
app.use(KwenzioUI, {
  pt: { fileUpload: { header: { class: "bg-kw-surface" } } },
});
```

## API

`KwFileUpload` takes all the props, slots and events of [PrimeVue 4's FileUpload](https://v4.primevue.org/fileupload/#api), with these changes:

| PrimeVue | KwFileUpload |
| --- | --- |
| `pt` | The Kwenzio `pt` (see [Pass Through](#pass-through)). It has no sections for the buttons, the badge, the progress bar or the messages: use their global keys. |
| `ptOptions`, `unstyled`, `dt` | Removed. `KwFileUpload` is always unstyled, and Kwenzio gives the styles. |
| `chooseicon`, `uploadicon`, `cancelicon`, `fileremoveicon` slots | The scope also has the icon's Kwenzio classes and attributes. |
