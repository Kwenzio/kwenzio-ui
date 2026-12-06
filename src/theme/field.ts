import { focusRing, focusWithinRing } from "./focus";

// the shared look of the text fields (InputText, Textarea, ...). Internal.
// PrimeVue puts the state in `data-p`: invalid, filled (the variant), fluid,
// small, large. It also has the state from PrimeVue Forms and a parent Fluid
export const field = [
  "m-0 box-border min-w-0 appearance-none rounded-kw-md border border-kw-border-strong bg-kw-bg font-kw-body text-kw-fg transition-colors",
  "placeholder:text-kw-fg-muted",
  focusRing,
  "data-[p~=filled]:bg-kw-surface data-[p~=fluid]:w-full",
  // an invalid field keeps its error border on hover
  "data-[p~=invalid]:border-kw-error not-data-[p~=invalid]:enabled:hover:border-kw-fg-muted",
  "disabled:cursor-not-allowed disabled:opacity-50",
].join(" ");

// padding and text size. The data-p variants win over the normal size
export const fieldSize = [
  "px-kw-3 py-kw-2 text-kw-body",
  "data-[p~=small]:px-kw-2 data-[p~=small]:py-kw-1 data-[p~=small]:text-kw-body-sm",
  "data-[p~=large]:px-kw-4 data-[p~=large]:py-kw-3 data-[p~=large]:text-kw-body-lg",
].join(" ");

// a box that looks like a field and holds other parts (Select, MultiSelect, ...).
// The focus is on an element inside. `data-p` has the same state as a field
export const fieldBox = [
  "m-0 box-border inline-flex min-w-0 cursor-pointer items-center rounded-kw-md border border-kw-border-strong bg-kw-bg font-kw-body text-kw-fg transition-colors",
  focusWithinRing,
  "data-[p~=filled]:bg-kw-surface data-[p~=fluid]:flex data-[p~=fluid]:w-full",
  "data-[p~=small]:text-kw-body-sm data-[p~=large]:text-kw-body-lg",
  // an invalid field keeps its error border on hover
  "data-[p~=invalid]:border-kw-error not-data-[p~=invalid]:not-data-[p~=disabled]:hover:border-kw-fg-muted",
  "data-[p~=disabled]:cursor-not-allowed data-[p~=disabled]:opacity-50",
].join(" ");

// a button joined to the end of a field (AutoComplete, DatePicker). The field
// before it is the `peer`: its invalid border continues on the button
export const fieldButton = [
  "flex w-10 shrink-0 cursor-pointer items-center justify-center rounded-e-kw-md border border-s-0 border-kw-border-strong bg-kw-surface text-kw-fg-muted transition-colors",
  "hover:text-kw-fg disabled:cursor-not-allowed disabled:opacity-50",
  "peer-data-[p~=invalid]:border-kw-error",
  focusRing,
].join(" ");

// an icon at the end, inside the field. With a fieldButton, it moves before the
// button: the field before it (the `peer`) has data-p-has-dropdown
export const fieldEndIcon = [
  "pointer-events-none absolute end-kw-3 top-1/2 size-[1em] -translate-y-1/2 text-kw-fg-muted",
  "peer-data-[p-has-dropdown=true]:end-[calc(--spacing(10)+var(--spacing-kw-3))]",
].join(" ");
