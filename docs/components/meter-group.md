<script setup>
import { KwMeterGroup } from "kwenzio-ui";

const storage = [
  { label: "Apps", value: 16 },
  { label: "Messages", value: 8 },
  { label: "Media", value: 24 },
  { label: "System", value: 10 },
  { label: "Other", value: 6 },
];
const quota = [
  { label: "Used", value: 72 },
  { label: "Reserved", value: 40 },
];
const invoices = [
  { label: "Paid", value: 60, color: "var(--color-kw-success)" },
  { label: "Overdue", value: 15, color: "var(--color-kw-error)" },
];
</script>

# MeterGroup

`KwMeterGroup` shows how a total divides into parts, in one bar. For example, how much storage apps, messages and media use. It wraps PrimeVue's MeterGroup and adds the Kwenzio styles.

## When to use

- To show the parts of one total that has a limit: storage, a plan quota, seats in a team.
- For 2 to 5 parts. A list with labels and percents comes with the bar.

## When not to use

- For the progress of a task. Use [ProgressBar](./progress-bar).
- To compare values that are not parts of one total. Use a bar chart.
- For more than about 5 parts. The colors start again after 5. Put the smallest parts together in an "Other" item.

**Related:** [ProgressBar](./progress-bar).

## Import

```ts
import { KwMeterGroup } from "kwenzio-ui";
```

## Examples

### Basic

`value` is a list of items. Each item has a `label` and a `value`. By default, the values are from 0 to 100, and the list below the bar shows each percent.

<div class="vp-raw rounded-kw-md border border-kw-border p-kw-4">
  <KwMeterGroup :value="storage" aria-label="Storage" />
</div>

```vue
<script setup lang="ts">
const storage = [
  { label: "Apps", value: 16 },
  { label: "Messages", value: 8 },
  { label: "Media", value: 24 },
  { label: "System", value: 10 },
  { label: "Other", value: 6 },
];
</script>

<template>
  <KwMeterGroup :value="storage" aria-label="Storage" />
</template>
```

### Min and max

`min` and `max` set the range of the values. Here the values are in GB, of 200 GB. The bar and the list show percents.

<div class="vp-raw rounded-kw-md border border-kw-border p-kw-4">
  <KwMeterGroup :value="quota" :max="200" aria-label="Disk, of 200 GB" />
</div>

```vue
<KwMeterGroup :value="quota" :max="200" aria-label="Disk, of 200 GB" />
```

### Colors

The items get the 5 chart colors in order: `kw-chart-1` to `kw-chart-5`. A 6th item starts again at `kw-chart-1`. The colors in this order stay distinct for users with red-green color blindness.

To give an item its own color, set `color`. It wins over the chart color, in the bar and in the list. Use a status color only when the item is a status, for example "Overdue".

<div class="vp-raw rounded-kw-md border border-kw-border p-kw-4">
  <KwMeterGroup :value="invoices" aria-label="Invoices" />
</div>

```ts
const invoices = [
  { label: "Paid", value: 60, color: "var(--color-kw-success)" },
  { label: "Overdue", value: 15, color: "var(--color-kw-error)" },
];
```

### Labels and orientation

`label-position="start"` puts the list above the bar. `label-orientation="vertical"` shows one item on each line. `orientation="vertical"` shows a vertical bar, 10rem high by default.

<div class="vp-raw flex flex-col gap-kw-6 rounded-kw-md border border-kw-border p-kw-4">
  <KwMeterGroup :value="storage" label-position="start" aria-label="Storage" />
  <KwMeterGroup :value="storage" orientation="vertical" label-orientation="vertical" aria-label="Storage" />
</div>

```vue
<KwMeterGroup :value="storage" label-position="start" aria-label="Storage" />
<KwMeterGroup :value="storage" orientation="vertical" label-orientation="vertical" aria-label="Storage" />
```

## Accessibility

`KwMeterGroup` renders a `<div>` with `role="meter"`. It is not interactive, so it has no keyboard support.

- A meter needs a name. Give `aria-label` (for example "Storage"), or `aria-labelledby` with the id of a visible label.
- The screen reader gets the total of all items as a percent: `aria-valuenow`, from `aria-valuemin="0"` to `aria-valuemax="100"`, and `aria-valuetext` (for example "56%").
  - PrimeVue 4.5.5 gives `min` and `max` as the range, but the total as a percent. So with `:max="200"`, the range was wrong. `KwMeterGroup` fixes it.
  - To give other text, set `aria-valuetext` (for example "112 of 200 GB"). Your text wins.
- The screen reader does not get the parts from the meter. The list of labels gives them. If you hide the list, give the parts in text near the meter.
- The color of a part is not the only clue: each part has its label and percent in the list. Some chart colors have low contrast with the track, so do not remove the list.

## Pass Through

Use `pt` to add classes or attributes to each part. Each part has a `data-kw-section` attribute, and the root also has `data-kw-name="meter-group"`.

| Section | Element |
| --- | --- |
| `root` | The container of the bar and the list. |
| `meters` | The bar (the track). |
| `meter` | One part of the bar. The state has the item and its `index`. |
| `labelList` | The `<ol>` list of labels. |
| `label` | One `<li>` of the list. |
| `labelMarker` | The color dot of a label. |
| `labelIcon` | The icon of a label, when the item has an `icon` class. |
| `labelText` | The label and its percent. |

```vue
<KwMeterGroup
  :value="storage"
  aria-label="Storage"
  :pt="{ meters: { class: 'h-kw-4!' }, labelText: { class: 'text-kw-fg-muted!' } }"
/>
```

The `!` modifier makes your class win over the Kwenzio class for the same CSS property. Without it, the order in Tailwind's CSS file decides.

To style every meter group in your app, use the global `pt` with the key `meterGroup`:

```ts
app.use(KwenzioUI, {
  pt: { meterGroup: { meters: { class: "h-kw-3!" } } },
});
```

## API

`KwMeterGroup` takes all the props and slots of [PrimeVue 4's MeterGroup](https://v4.primevue.org/metergroup/#api), with these changes:

| PrimeVue | KwMeterGroup |
| --- | --- |
| `pt` | The Kwenzio `pt` (see [Pass Through](#pass-through)). |
| `ptOptions`, `unstyled`, `dt` | Removed. `KwMeterGroup` is always unstyled, and Kwenzio gives the styles. |
| `aria-valuemin`, `aria-valuemax` | Always `0` and `100`, as `aria-valuenow` is a percent. |
| `aria-valuetext` | The total as a percent, unless you give your own. |

In PrimeVue 4.5.5, the `icon` slot does not work: the label list gets no slots. To change the list, use the `label` slot. Its scope has `value`, `totalPercent` and `percentages`.
