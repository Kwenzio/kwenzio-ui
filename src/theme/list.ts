// the shared look of the option lists: Select, MultiSelect, AutoComplete and
// Listbox. Internal. PrimeVue puts the option state in data-p-selected,
// data-p-focused and data-p-disabled ("true" or "false")
export const overlayPanel =
  "absolute box-border overflow-hidden rounded-kw-md border border-kw-border bg-kw-bg font-kw-body text-kw-body text-kw-fg shadow-kw-md";

export const listContainer = "overflow-auto";

export const list = "m-0 flex list-none flex-col gap-px p-kw-1";

export const optionGroup = "m-0 px-kw-3 pt-kw-2 pb-kw-1 text-kw-body-sm font-semibold text-kw-fg-muted";

// an option with a checkbox: the checkbox shows the selection, not the fill
export const checkOption = [
  "relative flex cursor-pointer items-center gap-kw-2 rounded-kw-sm px-kw-3 py-kw-2 text-kw-fg transition-colors",
  "data-[p-focused=true]:bg-kw-surface",
  "data-[p-disabled=true]:cursor-not-allowed data-[p-disabled=true]:opacity-50",
].join(" ");

// a selected option is filled with the primary color
export const option = [
  checkOption,
  "data-[p-selected=true]:bg-kw-primary data-[p-selected=true]:text-kw-on-primary",
  "data-[p-selected=true]:data-[p-focused=true]:bg-kw-primary-hover",
].join(" ");

export const emptyMessage = "px-kw-3 py-kw-2 text-kw-fg-muted";

// the search field at the top of a list
export const filterHeader = "p-kw-2 pb-0";
