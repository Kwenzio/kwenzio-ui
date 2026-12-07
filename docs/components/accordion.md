<script setup>
import { Minus, Plus } from "@lucide/vue";
import { KwAccordion, KwAccordionContent, KwAccordionHeader, KwAccordionPanel } from "kwenzio-ui";

const faq = [
  { value: "0", q: "Can I change my plan later?", a: "Yes. The new price starts at the next invoice." },
  { value: "1", q: "Do you offer a free trial?", a: "Every plan has a 14-day trial. No card is needed." },
  { value: "2", q: "How do I export my data?", a: "Open Settings, then Export. You get a CSV file." },
];
</script>

# Accordion

`KwAccordion` is a list of headers. Each header shows or hides its content. It wraps PrimeVue's Accordion and adds the Kwenzio styles.

An accordion has 4 parts, as in PrimeVue: `KwAccordion`, `KwAccordionPanel`, `KwAccordionHeader` and `KwAccordionContent`.

## When to use

- For content that the user reads one part at a time, for example the questions on a help page.
- To make a long form or a settings page shorter.

## When not to use

- For views that the user changes between. Use [Tabs](./tabs).
- For content that the user must always see.

**Related:** [Tabs](./tabs), [Card](./card).

## Import

```ts
import { KwAccordion, KwAccordionContent, KwAccordionHeader, KwAccordionPanel } from "kwenzio-ui";
```

## Examples

### Basic

`value` on `KwAccordion` is the value of the open panel. Each `KwAccordionPanel` needs a `value`.

<div class="vp-raw max-w-xl rounded-kw-md border border-kw-border p-kw-4 font-kw-body text-kw-fg">
  <KwAccordion value="0">
    <KwAccordionPanel v-for="item in faq" :key="item.value" :value="item.value">
      <KwAccordionHeader>{{ item.q }}</KwAccordionHeader>
      <KwAccordionContent>{{ item.a }}</KwAccordionContent>
    </KwAccordionPanel>
  </KwAccordion>
</div>

```vue
<KwAccordion value="0">
  <KwAccordionPanel v-for="item in faq" :key="item.value" :value="item.value">
    <KwAccordionHeader>{{ item.q }}</KwAccordionHeader>
    <KwAccordionContent>{{ item.a }}</KwAccordionContent>
  </KwAccordionPanel>
</KwAccordion>
```

### Multiple and disabled

`multiple` lets more than one panel be open. Then `value` is an array. `disabled` on a `KwAccordionPanel` stops it from opening.

<div class="vp-raw max-w-xl rounded-kw-md border border-kw-border p-kw-4 font-kw-body text-kw-fg">
  <KwAccordion :value="['0', '1']" multiple>
    <KwAccordionPanel v-for="item in faq" :key="item.value" :value="item.value" :disabled="item.value === '2'">
      <KwAccordionHeader>{{ item.q }}</KwAccordionHeader>
      <KwAccordionContent>{{ item.a }}</KwAccordionContent>
    </KwAccordionPanel>
  </KwAccordion>
</div>

```vue
<KwAccordion :value="['0', '1']" multiple>
  <KwAccordionPanel value="0">…</KwAccordionPanel>
  <KwAccordionPanel value="1">…</KwAccordionPanel>
  <KwAccordionPanel value="2" disabled>…</KwAccordionPanel>
</KwAccordion>
```

### Icons

The toggle icons are Lucide's `ChevronDown` (closed) and `ChevronUp` (open). To use other icons, give the `expandicon` and `collapseicon` slots on `KwAccordion`. Each slot gets the icon attributes (`class`, `data-kw-section`) in its scope. Bind them to your icon, so it gets the Kwenzio size.

<div class="vp-raw max-w-xl rounded-kw-md border border-kw-border p-kw-4 font-kw-body text-kw-fg">
  <KwAccordion>
    <template #expandicon="scope"><Plus v-bind="scope" /></template>
    <template #collapseicon="scope"><Minus v-bind="scope" /></template>
    <KwAccordionPanel v-for="item in faq" :key="item.value" :value="item.value">
      <KwAccordionHeader>{{ item.q }}</KwAccordionHeader>
      <KwAccordionContent>{{ item.a }}</KwAccordionContent>
    </KwAccordionPanel>
  </KwAccordion>
</div>

```vue
<script setup>
import { Minus, Plus } from "@lucide/vue";
</script>

<KwAccordion>
  <template #expandicon="scope"><Plus v-bind="scope" /></template>
  <template #collapseicon="scope"><Minus v-bind="scope" /></template>
  <KwAccordionPanel value="0">…</KwAccordionPanel>
</KwAccordion>
```

## Accessibility

Each `KwAccordionHeader` is a `<button>` with `aria-expanded` and `aria-controls`. Each `KwAccordionContent` has `role="region"` and `aria-labelledby`, so a screen reader reads the header as the name of the region.

| Key | Action |
| --- | --- |
| <kbd>Tab</kbd> | Moves focus to the next header, or into the open content. A focus ring shows on the header. |
| <kbd>Enter</kbd>, <kbd>Space</kbd> | Opens or closes the focused panel. |
| <kbd>↓</kbd>, <kbd>↑</kbd> | Moves focus to the next or the previous header. |
| <kbd>Home</kbd>, <kbd>End</kbd> | Moves focus to the first or the last header. |

- The toggle icon has `aria-hidden`. The `aria-expanded` attribute gives the state.

## Pass Through

Each part has its own `pt` prop. Each part has a `data-kw-section` attribute, and its root has a `data-kw-name` attribute.

| Part | Global key | Sections |
| --- | --- | --- |
| `KwAccordion` | `accordion` | `root` |
| `KwAccordionPanel` | `accordionPanel` | `root`. It has `data-p-active` when it is open. |
| `KwAccordionHeader` | `accordionHeader` | `root` (the `<button>`), `toggleicon` |
| `KwAccordionContent` | `accordionContent` | `root`, `contentWrapper`, `content` |

```vue
<KwAccordionHeader :pt="{ root: { class: 'font-semibold' } }">…</KwAccordionHeader>
```

To style every accordion in your app, use the global `pt` with these keys.

## API

Each part takes all the props, slots and events of its PrimeVue 4 part ([Accordion](https://v4.primevue.org/accordion/#api)), with these changes:

| PrimeVue | Kwenzio |
| --- | --- |
| `pt` | The Kwenzio `pt` (see [Pass Through](#pass-through)). |
| `ptOptions`, `unstyled`, `dt` | Removed. The parts are always unstyled, and Kwenzio gives the styles. |
| `expandicon`, `collapseicon` slots | The scope also has the icon attributes. The type is `KwAccordionSlots`. |
