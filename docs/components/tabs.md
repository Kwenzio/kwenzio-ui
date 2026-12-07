<script setup>
import { ref } from "vue";
import { KwTab, KwTabList, KwTabPanel, KwTabPanels, KwTabs } from "kwenzio-ui";

const tab = ref("overview");
const many = Array.from({ length: 20 }, (_, i) => `Tab ${i + 1}`);
</script>

# Tabs

`KwTabs` shows one panel of content at a time. The user selects a tab to see its panel. It wraps PrimeVue's Tabs and adds the Kwenzio styles.

A tab set has 5 parts, as in PrimeVue: `KwTabs`, `KwTabList`, `KwTab`, `KwTabPanels` and `KwTabPanel`.

## When to use

- To split related content into views on one page, for example "Overview", "Billing" and "Members".

## When not to use

- For the steps of a process. Use [Stepper](./stepper).
- To show and hide many sections at the same time. Use [Accordion](./accordion).
- To go to another page. Use links or a [Menu](./menu).

**Related:** [Accordion](./accordion), [Stepper](./stepper), [SelectButton](./select-button).

## Import

```ts
import { KwTab, KwTabList, KwTabPanel, KwTabPanels, KwTabs } from "kwenzio-ui";
```

## Examples

### Basic

`v-model:value` on `KwTabs` is the value of the selected tab. Each `KwTab` and its `KwTabPanel` have the same `value`. `disabled` on a `KwTab` stops the selection.

<div class="vp-raw rounded-kw-md border border-kw-border p-kw-4 font-kw-body text-kw-fg">
  <KwTabs v-model:value="tab">
    <KwTabList>
      <KwTab value="overview">Overview</KwTab>
      <KwTab value="billing">Billing</KwTab>
      <KwTab value="members">Members</KwTab>
      <KwTab value="audit" disabled>Audit log</KwTab>
    </KwTabList>
    <KwTabPanels>
      <KwTabPanel value="overview">Your workspace at a glance.</KwTabPanel>
      <KwTabPanel value="billing">Plan, invoices and payment method.</KwTabPanel>
      <KwTabPanel value="members">People who can see this workspace.</KwTabPanel>
      <KwTabPanel value="audit">Every change, with who and when.</KwTabPanel>
    </KwTabPanels>
  </KwTabs>
</div>

```vue
<KwTabs v-model:value="tab">
  <KwTabList>
    <KwTab value="overview">Overview</KwTab>
    <KwTab value="billing">Billing</KwTab>
    <KwTab value="members">Members</KwTab>
    <KwTab value="audit" disabled>Audit log</KwTab>
  </KwTabList>
  <KwTabPanels>
    <KwTabPanel value="overview">Your workspace at a glance.</KwTabPanel>
    <KwTabPanel value="billing">Plan, invoices and payment method.</KwTabPanel>
    <KwTabPanel value="members">People who can see this workspace.</KwTabPanel>
    <KwTabPanel value="audit">Every change, with who and when.</KwTabPanel>
  </KwTabPanels>
</KwTabs>
```

### Scrollable

`scrollable` adds a button at each end when the tabs do not fit. The buttons show Lucide's `ChevronLeft` and `ChevronRight`, and they flip in right-to-left pages. To use other icons, give the `previcon` and `nexticon` slots on `KwTabs`. Each slot gets the icon attributes (`class`, `data-kw-section`) in its scope.

<div class="vp-raw max-w-md rounded-kw-md border border-kw-border p-kw-4 font-kw-body text-kw-fg">
  <KwTabs value="Tab 1" scrollable>
    <KwTabList>
      <KwTab v-for="name in many" :key="name" :value="name">{{ name }}</KwTab>
    </KwTabList>
    <KwTabPanels>
      <KwTabPanel v-for="name in many" :key="name" :value="name">Content of {{ name }}.</KwTabPanel>
    </KwTabPanels>
  </KwTabs>
</div>

```vue
<KwTabs value="Tab 1" scrollable>
  <KwTabList>
    <KwTab v-for="name in tabs" :key="name" :value="name">{{ name }}</KwTab>
  </KwTabList>
  <KwTabPanels>…</KwTabPanels>
</KwTabs>
```

## Accessibility

`KwTabList` has `role="tablist"`. Each `KwTab` is a `<button>` with `role="tab"` and `aria-selected`. Each `KwTabPanel` has `role="tabpanel"`. PrimeVue connects each tab to its panel with `aria-controls` and `aria-labelledby`.

| Key | Action |
| --- | --- |
| <kbd>Tab</kbd> | Moves focus to the selected tab, then into the panel. A focus ring shows inside the tab, and around the panel. |
| <kbd>→</kbd>, <kbd>←</kbd> | Moves focus to the next or the previous tab. |
| <kbd>Home</kbd>, <kbd>End</kbd> | Moves focus to the first or the last tab. |
| <kbd>Enter</kbd>, <kbd>Space</kbd> | Selects the focused tab. |

- By default, the focus does not select a tab. To select the tab when it gets the focus, set `select-on-focus` on `KwTabs`.
- The scroll buttons are in the tab order. Their names ("Previous", "Next") come from `locale.aria` in the PrimeVue configuration. Their icons have `aria-hidden`.

## Pass Through

Each part has its own `pt` prop. Each part has a `data-kw-section` attribute, and its root has a `data-kw-name` attribute.

| Part | Global key | Sections |
| --- | --- | --- |
| `KwTabs` | `tabs` | `root` |
| `KwTabList` | `tabList` | `root`, `content` (the scroll box), `tabList` (the row of tabs), `activeBar` (the line under the selected tab), `prevButton`, `nextButton` |
| `KwTab` | `tab` | `root`. It has `data-p-active` when it is selected. |
| `KwTabPanels` | `tabPanels` | `root` |
| `KwTabPanel` | `tabPanel` | `root` |

```vue
<KwTabList :pt="{ activeBar: { class: 'h-1' } }">…</KwTabList>
```

To style every tab set in your app, use the global `pt` with these keys.

## API

Each part takes all the props, slots and events of its PrimeVue 4 part ([Tabs](https://v4.primevue.org/tabs/#api)), with these changes:

| PrimeVue | Kwenzio |
| --- | --- |
| `pt` | The Kwenzio `pt` (see [Pass Through](#pass-through)). |
| `ptOptions`, `unstyled`, `dt` | Removed. The parts are always unstyled, and Kwenzio gives the styles. |
| `previcon`, `nexticon` slots | The scope also has the icon attributes. The type is `KwTabsSlots`. |
