<script setup>
import { KwFluid, KwInputText, KwPassword } from "kwenzio-ui";
</script>

# Fluid

`KwFluid` makes each field inside it fill the full width. It wraps PrimeVue's Fluid.

## When to use

- For a form where all the fields have the full width, so you do not set `fluid` on each field.

## When not to use

- For one field. Set `fluid` on the field.

**Related:** [InputText](./input-text), [InputGroup](./input-group).

## Import

```ts
import { KwFluid } from "kwenzio-ui";
```

## Examples

### Basic

Each Kwenzio field inside `KwFluid` gets `fluid`. A field with `:fluid="false"` keeps its own width.

<div class="vp-raw max-w-md rounded-kw-md border border-kw-border p-kw-4 font-kw-body text-kw-fg">
  <KwFluid class="flex flex-col items-start gap-kw-3">
    <KwInputText aria-label="Name" placeholder="Name" />
    <KwPassword aria-label="Password" placeholder="Password" :feedback="false" toggle-mask />
    <KwInputText aria-label="Code" placeholder="Not fluid" :fluid="false" />
  </KwFluid>
</div>

```vue
<KwFluid class="flex flex-col gap-kw-3">
  <KwInputText v-model="name" aria-label="Name" />
  <KwPassword v-model="password" aria-label="Password" :feedback="false" toggle-mask />
  <KwInputText v-model="code" aria-label="Code" :fluid="false" />
</KwFluid>
```

## Accessibility

`KwFluid` is a `<div>` with no role. It changes only the width of the fields. The fields keep their own keyboard behavior and focus ring.

## Pass Through

| Section | Element |
| --- | --- |
| `root` | The `<div>`. It has `data-kw-name="fluid"` and no default styles. |

```vue
<KwFluid :pt="{ root: { class: 'grid gap-kw-3' } }">…</KwFluid>
```

To style every `KwFluid` in your app, use the global `pt` with the key `fluid`.

## API

`KwFluid` takes all the props and slots of [PrimeVue 4's Fluid](https://v4.primevue.org/fluid/#api), with these changes:

| PrimeVue | KwFluid |
| --- | --- |
| `pt` | The Kwenzio `pt` (see [Pass Through](#pass-through)). |
| `ptOptions`, `unstyled`, `dt` | Removed. `KwFluid` is always unstyled. |
