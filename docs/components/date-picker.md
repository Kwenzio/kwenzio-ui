<script setup>
import { ref } from "vue";
import { KwDatePicker } from "kwenzio-ui";

const date = ref();
const button = ref();
const range = ref();
const inline = ref(new Date());
const time = ref();
const month = ref();
</script>

# DatePicker

`KwDatePicker` lets the user choose a date, a range of dates or a time from a calendar. It wraps PrimeVue's DatePicker and adds the Kwenzio styles.

## When to use

- To choose a date near today, for example a due date or a booking date.
- To choose a range of dates, for example the dates of a report.

## When not to use

- For a date that the user knows well and far from today, for example a date of birth. 3 fields (day, month, year) or a typed date are faster.
- For a date that is only text. Use [InputText](./input-text).

**Related:** [InputText](./input-text), [InputNumber](./input-number).

## Import

```ts
import { KwDatePicker } from "kwenzio-ui";
```

## Examples

### Basic

`v-model` is a `Date`. A click on the field opens the calendar. `date-format` sets the format of the text, for example `dd/mm/yy` (the default is `mm/dd/yy`). `min-date`, `max-date` and `disabled-dates` stop some dates.

<div class="vp-raw flex max-w-sm flex-col gap-kw-3 rounded-kw-md border border-kw-border p-kw-4 font-kw-body text-kw-fg">
  <label for="doc-dp-date" class="text-kw-body-sm font-semibold">Start date</label>
  <KwDatePicker v-model="date" input-id="doc-dp-date" placeholder="Choose a date" fluid />
</div>

```vue
<label for="start">Start date</label>
<KwDatePicker v-model="date" input-id="start" placeholder="Choose a date" />
```

### Icons, clear and range

`show-icon` adds a button with a calendar icon. With `icon-display="input"`, the icon is in the field. `show-clear` adds a clear icon. `selection-mode="range"` keeps an array of 2 dates, and `selection-mode="multiple"` keeps many dates. `show-button-bar` adds the "Today" and "Clear" buttons.

<div class="vp-raw flex max-w-sm flex-col gap-kw-3 rounded-kw-md border border-kw-border p-kw-4">
  <KwDatePicker v-model="button" show-icon show-clear placeholder="Button" aria-label="Date" fluid />
  <KwDatePicker v-model="button" show-icon icon-display="input" placeholder="Icon in the field" aria-label="Date" fluid />
  <KwDatePicker v-model="range" selection-mode="range" :manual-input="false" show-button-bar placeholder="Range" aria-label="Range" fluid />
</div>

```vue
<KwDatePicker v-model="date" show-icon show-clear />
<KwDatePicker v-model="date" show-icon icon-display="input" />
<KwDatePicker v-model="range" selection-mode="range" :manual-input="false" show-button-bar />
```

The icons are Lucide's `Calendar`, `X`, `ChevronLeft`, `ChevronRight`, `ChevronUp` and `ChevronDown`. To use other icons, give the `dropdownicon`, `inputicon`, `clearicon`, `previcon`, `nexticon`, `incrementicon` or `decrementicon` slot, and bind the slot scope to your icon: `v-bind="scope"`. PrimeVue's `icon`, `prev-icon`, `next-icon`, `increment-icon` and `decrement-icon` class props also replace them. In a right-to-left page, the arrows flip.

### Inline

`inline` shows the calendar in the page, with no field. `show-week` adds the week numbers. `number-of-months` shows more months.

<div class="vp-raw rounded-kw-md border border-kw-border p-kw-4">
  <KwDatePicker v-model="inline" inline show-week aria-label="Date" />
</div>

```vue
<KwDatePicker v-model="date" inline show-week />
```

### Time, month and year

`show-time` adds a time picker, and `time-only` shows only the time. `hour-format` is `24` (the default) or `12`. `view="month"` and `view="year"` choose a month or a year.

<div class="vp-raw flex max-w-sm flex-col gap-kw-3 rounded-kw-md border border-kw-border p-kw-4">
  <KwDatePicker v-model="time" show-time hour-format="12" placeholder="Date and time" aria-label="Date and time" fluid />
  <KwDatePicker v-model="month" view="month" date-format="mm/yy" placeholder="Month" aria-label="Month" fluid />
</div>

```vue
<KwDatePicker v-model="date" show-time hour-format="12" />
<KwDatePicker v-model="month" view="month" date-format="mm/yy" />
```

### States and sizes

`invalid`, `disabled`, `variant="filled"`, `fluid` and `size` (`small` or `large`) work as on [InputText](./input-text#states).

## Accessibility

The field is an `<input>` with `aria-haspopup="dialog"`. The calendar is a `<div role="dialog">` with the name "Choose Date". The days are in a `<table role="grid">`.

| Key | Action |
| --- | --- |
| <kbd>↓</kbd> | In the field, opens the calendar. |
| <kbd>Tab</kbd> | Moves focus between the buttons in the header, the days and the button bar. Each one shows a focus ring. |
| <kbd>←</kbd> <kbd>→</kbd> <kbd>↑</kbd> <kbd>↓</kbd> | In the days, moves to the previous or next day, or week. |
| <kbd>Home</kbd> <kbd>End</kbd> | Moves to the first or last day of the week. |
| <kbd>Page Up</kbd> <kbd>Page Down</kbd> | Moves to the previous or next month. With <kbd>Shift</kbd>, moves a year. |
| <kbd>Enter</kbd>, <kbd>Space</kbd> | Selects the focused day. |
| <kbd>Escape</kbd> | Closes the calendar. |

- Give each field a name: a `<label for="…">` with the same `input-id` (best), `aria-labelledby` or `aria-label`. With `inline`, use `aria-label` or `aria-labelledby`.
- The names of the buttons come from PrimeVue's locale, for example `locale.chooseDate`, `locale.prevMonth` and `locale.nextMonth`. Set the locale to translate them.
- PrimeVue's markup has 2 problems that `pt` cannot fix: the days have `aria-selected` but no role, and the month and year buttons have the names "Choose Month" and "Choose Year", not the visible month and year.

## Pass Through

Use `pt` to add classes or attributes to each part. Each part has a `data-kw-section` attribute, and the root also has `data-kw-name="date-picker"`.

| Section | Element |
| --- | --- |
| `root` | The `<span>` around the field. `data-p` has `fluid`. |
| `dropdown` | The calendar `<button>`, with `show-icon`. |
| `dropdownIcon` | Its icon. |
| `inputIconContainer`, `inputIcon` | The icon in the field, with `icon-display="input"`. |
| `clearIcon` | The clear icon, with `show-clear`. |
| `panel` | The calendar. `data-p` has `inline`. |
| `calendarContainer`, `calendar` | The box of the months, and one month. |
| `header` | The row with the arrows and the title. |
| `title`, `selectMonth`, `selectYear`, `decade` | The title, and its month and year buttons. |
| `dayView` | The `<table>` of days. |
| `tableHeader`, `tableHeaderRow`, `tableHeaderCell`, `weekDay` | The row of week day names. |
| `weekHeader`, `weekHeaderLabel`, `weekNumber`, `weekLabelContainer` | The week numbers, with `show-week`. |
| `tableBody`, `tableBodyRow`, `dayCell` | The rows and cells of days. |
| `day` | A day. `data-p` has `today`, `other-month`, `selected` and `disabled`. |
| `monthView`, `month` | The months, with `view="month"`. A month has `data-p-selected` and `data-p-disabled`. |
| `yearView`, `year` | The years, with `view="year"`. |
| `timePicker` | The time picker. `data-p` has `time-only`. |
| `hourPicker`, `hour`, `minutePicker`, `minute`, `secondPicker`, `second`, `ampmPicker`, `ampm` | The columns and values of the time. |
| `separatorContainer`, `separator` | The `:` between them. |
| `buttonbar` | The row with "Today" and "Clear", with `show-button-bar`. |

The input has the [InputText](./input-text) styles and `data-kw-name="input-text"`. The buttons in the calendar have the [Button](./button) styles. Each also gets the global `pt` with its key.

```vue
<KwDatePicker inline :pt="{ day: { class: 'rounded-kw-sm!' } }" />
```

To style every date picker in your app, use the global `pt` with the key `datePicker`:

```ts
app.use(KwenzioUI, {
  pt: { datePicker: { panel: { class: "p-kw-4" } } },
});
```

## API

`KwDatePicker` takes all the props, slots and events of [PrimeVue 4's DatePicker](https://v4.primevue.org/datepicker/#api), with these changes:

| PrimeVue | KwDatePicker |
| --- | --- |
| `pt` | The Kwenzio `pt` (see [Pass Through](#pass-through)). It has no `pcInputText` or button sections: use the global `inputText` and `button` keys. |
| `ptOptions`, `unstyled`, `dt` | Removed. `KwDatePicker` is always unstyled, and Kwenzio gives the styles. |
| Icon slots | The scope also has the icon's Kwenzio classes and attributes. |
