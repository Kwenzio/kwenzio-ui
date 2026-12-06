<script setup>
import { Check } from "@lucide/vue";
import { KwTimeline } from "kwenzio-ui";

const events = [
  { status: "Ordered", date: "06/12 10:30" },
  { status: "Processing", date: "06/12 14:00" },
  { status: "Shipped", date: "07/12 16:15" },
  { status: "Delivered", date: "08/12 10:00" },
];
</script>

# Timeline

`KwTimeline` shows events in the order that they happen. It wraps PrimeVue's Timeline and adds the Kwenzio styles.

## When to use

- For the history of an item, for example the status of an order or the changes to a document.

## When not to use

- For the steps that the user must do. Use [Stepper](./stepper).

**Related:** [Stepper](./stepper).

## Import

```ts
import { KwTimeline } from "kwenzio-ui";
```

## Examples

### Basic

`value` is the list of events. The `content` slot shows each event. The `opposite` slot shows content on the other side of the line, for example a date. An empty opposite side takes no space.

<div class="vp-raw flex flex-col gap-kw-6 rounded-kw-md border border-kw-border p-kw-4 font-kw-body text-kw-fg">
  <KwTimeline :value="events">
    <template #content="{ item }">{{ item.status }}</template>
  </KwTimeline>
  <KwTimeline :value="events">
    <template #opposite="{ item }">{{ item.date }}</template>
    <template #content="{ item }">{{ item.status }}</template>
  </KwTimeline>
</div>

```vue
<KwTimeline :value="events">
  <template #opposite="{ item }">{{ item.date }}</template>
  <template #content="{ item }">{{ item.status }}</template>
</KwTimeline>
```

### Align and layout

`align` puts the content on one side: `left` (the default) or `right`, or `alternate` to change the side for each event. `layout="horizontal"` puts the events in a row. Then `align` is `top`, `bottom` or `alternate`. Left and right are the start and the end, so right-to-left pages work.

<div class="vp-raw flex flex-col gap-kw-6 rounded-kw-md border border-kw-border p-kw-4 font-kw-body text-kw-fg">
  <KwTimeline :value="events" align="alternate">
    <template #opposite="{ item }">{{ item.date }}</template>
    <template #content="{ item }">{{ item.status }}</template>
  </KwTimeline>
  <KwTimeline :value="events" layout="horizontal" align="top">
    <template #content="{ item }">{{ item.status }}</template>
  </KwTimeline>
</div>

```vue
<KwTimeline :value="events" align="alternate">…</KwTimeline>
<KwTimeline :value="events" layout="horizontal" align="top">…</KwTimeline>
```

### Custom marker

The `marker` slot replaces the dot. The `connector` slot replaces the line.

<div class="vp-raw rounded-kw-md border border-kw-border p-kw-4 font-kw-body text-kw-fg">
  <KwTimeline :value="events">
    <template #marker="{ index }">
      <span class="flex size-6 items-center justify-center rounded-full" :class="index < 2 ? 'bg-kw-primary text-kw-on-primary' : 'border-2 border-kw-border bg-kw-bg'">
        <Check v-if="index < 2" class="size-3.5" aria-hidden="true" />
      </span>
    </template>
    <template #content="{ item }">{{ item.status }}</template>
  </KwTimeline>
</div>

```vue
<KwTimeline :value="events">
  <template #marker="{ index }">
    <span class="flex size-6 items-center justify-center rounded-full bg-kw-primary text-kw-on-primary">
      <Check class="size-3.5" aria-hidden="true" />
    </span>
  </template>
  <template #content="{ item }">{{ item.status }}</template>
</KwTimeline>
```

## Accessibility

The root is an `<ol>`, and each event is an `<li>`. A screen reader reads the number of events and their order. The timeline does not get the focus.

- A marker shows a state only with color. Also write the state in the content, for example "Delivered".

## Pass Through

Use `pt` to add classes or attributes to each part. Each part has a `data-kw-section` attribute, and the root also has `data-kw-name="timeline"`.

| Section | Element |
| --- | --- |
| `root` | The `<ol>`. `data-p` has the layout and the align. |
| `event` | An event `<li>`. |
| `eventOpposite` | The opposite side. |
| `eventSeparator` | The box of the marker and the connector. |
| `eventMarker` | The dot. |
| `eventConnector` | The line to the next event. |
| `eventContent` | The content side. |

A function in `pt` gets the event `index` and the `count` of events in `state`.

```vue
<KwTimeline :value="events" :pt="{ eventMarker: ({ state }) => ({ class: state.index === 0 ? 'bg-kw-primary' : '' }) }" />
```

To style every timeline in your app, use the global `pt` with the key `timeline`.

## API

`KwTimeline` takes all the props and slots of [PrimeVue 4's Timeline](https://v4.primevue.org/timeline/#api), with these changes:

| PrimeVue | KwTimeline |
| --- | --- |
| `pt` | The Kwenzio `pt` (see [Pass Through](#pass-through)). |
| `ptOptions`, `unstyled`, `dt` | Removed. `KwTimeline` is always unstyled, and Kwenzio gives the styles. |
