<script setup>
import { KwButton, KwStep, KwStepItem, KwStepList, KwStepPanel, KwStepPanels, KwStepper } from "kwenzio-ui";

const steps = [
  { value: "1", title: "Account", text: "Your name and email." },
  { value: "2", title: "Workspace", text: "Name the workspace and invite people." },
  { value: "3", title: "Plan", text: "Choose a plan. You can change it later." },
];
</script>

# Stepper

`KwStepper` splits a long task into steps. It shows the steps in order, and the content of the current step. It wraps PrimeVue's Stepper and adds the Kwenzio styles.

A stepper has 6 parts, as in PrimeVue: `KwStepper`, `KwStepList`, `KwStep`, `KwStepPanels`, `KwStepPanel` and `KwStepItem` (for the vertical layout).

## When to use

- For a task with an order, for example the setup of a new workspace or a checkout.

## When not to use

- For views that the user can see in any order. Use [Tabs](./tabs).
- For the history of an item. Use [Timeline](./timeline).

**Related:** [Tabs](./tabs), [Timeline](./timeline).

## Import

```ts
import { KwStep, KwStepItem, KwStepList, KwStepPanel, KwStepPanels, KwStepper } from "kwenzio-ui";
```

## Examples

### Horizontal

`value` on `KwStepper` is the current step. Each `KwStep` and its `KwStepPanel` have the same `value`. The default slot of `KwStepPanel` gives `activateCallback(value)`, to go to another step.

<div class="vp-raw max-w-2xl rounded-kw-md border border-kw-border p-kw-4 font-kw-body text-kw-fg">
  <KwStepper value="1">
    <KwStepList>
      <KwStep v-for="step in steps" :key="step.value" :value="step.value">{{ step.title }}</KwStep>
    </KwStepList>
    <KwStepPanels>
      <KwStepPanel v-for="(step, i) in steps" :key="step.value" v-slot="{ activateCallback }" :value="step.value">
        <p class="m-0 mb-kw-4">{{ step.text }}</p>
        <div class="flex gap-kw-2">
          <KwButton v-if="i > 0" label="Back" outlined @click="activateCallback(steps[i - 1].value)" />
          <KwButton v-if="i < steps.length - 1" label="Next" @click="activateCallback(steps[i + 1].value)" />
        </div>
      </KwStepPanel>
    </KwStepPanels>
  </KwStepper>
</div>

```vue
<KwStepper value="1">
  <KwStepList>
    <KwStep value="1">Account</KwStep>
    <KwStep value="2">Workspace</KwStep>
    <KwStep value="3">Plan</KwStep>
  </KwStepList>
  <KwStepPanels>
    <KwStepPanel v-slot="{ activateCallback }" value="1">
      <p>Your name and email.</p>
      <KwButton label="Next" @click="activateCallback('2')" />
    </KwStepPanel>
    …
  </KwStepPanels>
</KwStepper>
```

### Vertical

Put each `KwStep` and its `KwStepPanel` in a `KwStepItem`. The panel opens below its step. In this layout, the line between the steps shows only next to the open panel.

<div class="vp-raw max-w-2xl rounded-kw-md border border-kw-border p-kw-4 font-kw-body text-kw-fg">
  <KwStepper value="1">
    <KwStepItem v-for="(step, i) in steps" :key="step.value" :value="step.value">
      <KwStep>{{ step.title }}</KwStep>
      <KwStepPanel v-slot="{ activateCallback }">
        <p class="m-0 mb-kw-4">{{ step.text }}</p>
        <KwButton v-if="i < steps.length - 1" label="Next" @click="activateCallback(steps[i + 1].value)" />
      </KwStepPanel>
    </KwStepItem>
  </KwStepper>
</div>

```vue
<KwStepper value="1">
  <KwStepItem value="1">
    <KwStep>Account</KwStep>
    <KwStepPanel v-slot="{ activateCallback }">
      <p>Your name and email.</p>
      <KwButton label="Next" @click="activateCallback('2')" />
    </KwStepPanel>
  </KwStepItem>
  …
</KwStepper>
```

### Linear

`linear` stops the user from selecting a step in the list. Only your buttons in the panels (with `activateCallback`) change the step.

<div class="vp-raw max-w-2xl rounded-kw-md border border-kw-border p-kw-4 font-kw-body text-kw-fg">
  <KwStepper value="1" linear>
    <KwStepList>
      <KwStep v-for="step in steps" :key="step.value" :value="step.value">{{ step.title }}</KwStep>
    </KwStepList>
  </KwStepper>
</div>

```vue
<KwStepper value="1" linear>…</KwStepper>
```

## Accessibility

`KwStepList` has `role="tablist"`. Each `KwStep` has a `<button>` with `role="tab"` and `aria-controls`. The current step has `aria-current="step"`. Each `KwStepPanel` has `role="tabpanel"`.

| Key | Action |
| --- | --- |
| <kbd>Tab</kbd> | Moves focus to the next step button, or into the panel. A focus ring shows on the step button. |
| <kbd>Enter</kbd>, <kbd>Space</kbd> | Goes to the focused step. |

- The name of a step button is the number and the title with no space, for example "1Account". This comes from PrimeVue.
- In a `linear` stepper, all the step buttons except the current one are disabled.

## Pass Through

Each part has its own `pt` prop. Each part has a `data-kw-section` attribute, and its root has a `data-kw-name` attribute.

| Part | Global key | Sections |
| --- | --- | --- |
| `KwStepper` | `stepper` | `root`, `separator` (the line between the steps) |
| `KwStepList` | `stepList` | `root` |
| `KwStep` | `step` | `root`, `header` (the `<button>`), `number`, `title`. The root has `data-p-active` for the current step. |
| `KwStepPanels` | `stepPanels` | `root` |
| `KwStepPanel` | `stepPanel` | `root`, `contentWrapper`, `content` |
| `KwStepItem` | `stepItem` | `root` |

The `separator` is in the `pt` of `KwStepper`, because PrimeVue reads it from the Stepper for each line.

```vue
<KwStepper value="1" :pt="{ separator: { class: 'bg-kw-primary' } }">…</KwStepper>
```

To style every stepper in your app, use the global `pt` with these keys.

## API

Each part takes all the props, slots and events of its PrimeVue 4 part ([Stepper](https://v4.primevue.org/stepper/#api)), with these changes:

| PrimeVue | Kwenzio |
| --- | --- |
| `pt` | The Kwenzio `pt` (see [Pass Through](#pass-through)). |
| `ptOptions`, `unstyled`, `dt` | Removed. The parts are always unstyled, and Kwenzio gives the styles. |
