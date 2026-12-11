<script setup>
import { KwSplitter, KwSplitterPanel } from "kwenzio-ui";

const content = "flex h-full items-center justify-center p-kw-4";
</script>

# Splitter

`KwSplitter` puts panels side by side or one above the other. The user moves the line between 2 panels (the gutter) to change their sizes, with the mouse or the keyboard. It wraps PrimeVue's Splitter and SplitterPanel and adds the Kwenzio styles.

## When to use

- When users need 2 or more views at the same time, and the best sizes depend on the user. For example, a list and a detail view, an editor and a console, a page and an assistant.

## When not to use

- For a panel that opens and closes over the page. Use [Drawer](./drawer).
- For a layout with fixed sizes. Use CSS grid or flex.
- On small screens. Show one view at a time, for example with [Tabs](./tabs).

**Related:** [Panel](./panel), [Drawer](./drawer).

## Import

```ts
import { KwSplitter, KwSplitterPanel } from "kwenzio-ui";
```

## Examples

### Basic

Put a `KwSplitterPanel` for each panel in `KwSplitter`. The panels share the space. The splitter needs a height, for example `class="h-48"`.

<div class="vp-raw rounded-kw-md border border-kw-border p-kw-4">
  <KwSplitter class="h-48">
    <KwSplitterPanel :class="content">Conversations</KwSplitterPanel>
    <KwSplitterPanel :class="content">Messages</KwSplitterPanel>
  </KwSplitter>
</div>

```vue
<KwSplitter class="h-48">
  <KwSplitterPanel>Conversations</KwSplitterPanel>
  <KwSplitterPanel>Messages</KwSplitterPanel>
</KwSplitter>
```

### Sizes and minSize

`size` is the start size of a panel, in percent. `min-size` is its smallest size, in percent.

<div class="vp-raw rounded-kw-md border border-kw-border p-kw-4">
  <KwSplitter class="h-48">
    <KwSplitterPanel :size="20" :min-size="10" :class="content">20%, min 10%</KwSplitterPanel>
    <KwSplitterPanel :size="50" :min-size="30" :class="content">50%, min 30%</KwSplitterPanel>
    <KwSplitterPanel :size="30" :min-size="10" :class="content">30%, min 10%</KwSplitterPanel>
  </KwSplitter>
</div>

```vue
<KwSplitter class="h-48">
  <KwSplitterPanel :size="20" :min-size="10">20%, min 10%</KwSplitterPanel>
  <KwSplitterPanel :size="50" :min-size="30">50%, min 30%</KwSplitterPanel>
  <KwSplitterPanel :size="30" :min-size="10">30%, min 10%</KwSplitterPanel>
</KwSplitter>
```

### Vertical and nested

`layout="vertical"` puts the panels one above the other. A splitter inside a panel fills the panel, with no second border.

<div class="vp-raw rounded-kw-md border border-kw-border p-kw-4">
  <KwSplitter class="h-80">
    <KwSplitterPanel :size="30" :class="content">Files</KwSplitterPanel>
    <KwSplitterPanel :size="70">
      <KwSplitter layout="vertical">
        <KwSplitterPanel :class="content">Editor</KwSplitterPanel>
        <KwSplitterPanel :class="content">Console</KwSplitterPanel>
      </KwSplitter>
    </KwSplitterPanel>
  </KwSplitter>
</div>

```vue
<KwSplitter class="h-80">
  <KwSplitterPanel :size="30">Files</KwSplitterPanel>
  <KwSplitterPanel :size="70">
    <KwSplitter layout="vertical">
      <KwSplitterPanel>Editor</KwSplitterPanel>
      <KwSplitterPanel>Console</KwSplitterPanel>
    </KwSplitter>
  </KwSplitterPanel>
</KwSplitter>
```

### Keep the sizes

`state-key` saves the sizes in the browser's `sessionStorage` (or `localStorage` with `state-storage="local"`). The panels get the same sizes when the page opens again. To save the sizes yourself, use the `resizeend` event. Its `sizes` are the sizes of all panels, in percent.

```vue
<KwSplitter class="h-48" state-key="inbox-layout" state-storage="local">
  …
</KwSplitter>
```

## Accessibility

The handle in each gutter is a focusable `separator`. It follows the [WAI-ARIA window splitter pattern](https://www.w3.org/WAI/ARIA/apg/patterns/windowsplitter/).

| Key | Action |
| --- | --- |
| <kbd>Tab</kbd> | Moves the focus to the next handle, or to the next element. |
| <kbd>←</kbd> <kbd>→</kbd> | Moves the gutter left or right by `step` pixels (5 by default), in the horizontal layout. In a right-to-left page, the keys follow the page direction. |
| <kbd>↑</kbd> <kbd>↓</kbd> | Moves the gutter up or down by `step` pixels, in the vertical layout. |
| <kbd>Home</kbd> | Gives the panel before the gutter its `minSize`. |
| <kbd>End</kbd> | Gives the panel before the gutter its largest size: the next panel keeps its `minSize`. |

- The handle has the name "Resize panels". When a page has more than one splitter, give each handle its own name with `pt`: `:pt="{ gutterHandle: { 'aria-label': 'Resize the chat' } }"`.
- `aria-valuenow` is the size of the panel before the gutter, in percent, from `aria-valuemin="0"` to `aria-valuemax="100"`. `aria-orientation` is `vertical` when the panels are side by side.

`KwSplitter` changes some PrimeVue 4.5.5 behavior:

- PrimeVue's arrow keys move the gutter by 1 pixel with 2 panels, and in the wrong direction with 3 or more panels. `KwSplitter` handles the keys itself, and adds <kbd>Home</kbd> and <kbd>End</kbd>.
- PrimeVue gives the handle no name, no range, the same `aria-valuenow` on all gutters, and the opposite orientation. `KwSplitter` corrects these.
- A resize with the keyboard calls your `resize` and `resizeend` listeners, but PrimeVue's `state-key` does not save it. Only a resize with the mouse or a touch is saved.
- The handle has no `aria-controls`, because the panels have no `id`.

## Pass Through

Use `pt` to add classes or attributes to each part. Each part has a `data-kw-section` attribute, and the root has `data-kw-name="splitter"` or `data-kw-name="splitter-panel"`.

**KwSplitter**

| Section | Element |
| --- | --- |
| `root` | The container of the panels and the gutters. |
| `gutter` | The line between 2 panels. Its `data-p-gutter-resizing` is `true` during a resize with the mouse. |
| `gutterHandle` | The focusable handle in the gutter. PrimeVue sets its width (or height) to `gutter-size`, 4px by default. |

**KwSplitterPanel**

| Section | Element |
| --- | --- |
| `root` | The panel. PrimeVue sets its size in `flex-basis`. |

```vue
<KwSplitter class="h-48" :gutter-size="8" :pt="{ root: { class: 'bg-kw-bg!' } }">
  <KwSplitterPanel>Page</KwSplitterPanel>
  <KwSplitterPanel>Assistant</KwSplitterPanel>
</KwSplitter>
```

The `!` modifier makes your class win over the Kwenzio class for the same CSS property. Without it, the order in Tailwind's CSS file decides.

To style every splitter in your app, use the global `pt` with the keys `splitter` and `splitterPanel`:

```ts
app.use(KwenzioUI, {
  pt: { splitter: { gutterHandle: { "aria-label": "Größe ändern" } } },
});
```

## API

`KwSplitter` and `KwSplitterPanel` take all the props, events, slots and methods of [PrimeVue 4's Splitter](https://v4.primevue.org/splitter/#api), with these changes:

| PrimeVue | Kwenzio |
| --- | --- |
| `pt` | The Kwenzio `pt` (see [Pass Through](#pass-through)). |
| `ptOptions`, `unstyled`, `dt` | Removed. The components are always unstyled, and Kwenzio gives the styles. |

PrimeVue's Splitter finds its panels by the component name `SplitterPanel`. So `KwSplitterPanel` has this name inside Vue, and Vue DevTools shows it as `SplitterPanel`. Put each `KwSplitterPanel` directly in `KwSplitter`, or in one `v-for` or `v-if` there. A panel inside another component is not found.
