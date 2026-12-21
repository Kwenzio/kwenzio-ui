# Changelog

All notable changes to kwenzio-ui are listed here. The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

Until version 1.0, a minor version can have breaking changes. Each breaking change is listed under **Breaking**.

## [Unreleased]

## [0.1.0] - 2026-12-21

This release completes Phase 1 of the roadmap: the Kw wrappers for the PrimeVue components. DataTable and VirtualScroller come later.

### Added

- Form wrappers: `KwPassword`, `KwInputMask`, `KwSlider`, `KwRating`, `KwFluid`, and the group `KwInputGroup` (`KwInputGroupAddon`).
  - The inputs in `KwPassword` and `KwInputMask` get the `KwInputText` styles.
  - `KwPassword` uses Lucide's `Eye`, `EyeOff` and `X` icons. `KwRating` uses Lucide's `Star`.
  - `KwPassword`: the show-password icon is a focusable button with `aria-pressed` and a name. <kbd>Enter</kbd> and <kbd>Space</kbd> press it, and the focus stays on it. PrimeVue 4.5.5 gives it only a click handler.
  - `KwPassword`: the name of that button comes from the new PrimeVue locale key `aria.showPassword`, or "Show password".
  - `KwPassword`: the type of `autocomplete` is `string`, as on `KwInputText`.
  - `KwSlider`: a disabled handle is not in the Tab order and has `aria-disabled="true"`. In PrimeVue 4.5.5, its arrow keys still change the value.
- Panel and layout wrappers: `KwPanel`, `KwFieldset` and `KwToolbar`.
  - The toggle icons of `KwPanel` and `KwFieldset` are Lucide's `Plus` and `Minus`. Their `toggleicon` slot gets the icon's classes and attributes in its scope.
  - The toggle button of `KwPanel` gets the `KwButton` styles and the global `button` pt.
- The `KwMeterGroup` wrapper. Its parts get the chart colors in order, unless an item has its own `color`.
  - `KwMeterGroup`: `aria-valuemin` is `0` and `aria-valuemax` is `100`, as `aria-valuenow` is a percent. `aria-valuetext` gives the percent, unless you give your own. PrimeVue 4.5.5 gives `min` and `max` as the range.
- The `KwSplitter` and `KwSplitterPanel` wrappers.
  - `KwSplitterPanel` has the Vue name `SplitterPanel`, because PrimeVue's Splitter finds its panels by that name.
  - `KwSplitter` handles the arrow keys itself. In PrimeVue 4.5.5, they move the gutter by 1 pixel with 2 panels, and in the wrong direction with 3 or more. The keys follow RTL, and <kbd>Home</kbd> and <kbd>End</kbd> go to the smallest and the largest size.
  - The gutter handle has the name "Resize panels", `aria-valuemin="0"`, `aria-valuemax="100"`, its own `aria-valuenow` on each gutter, and the correct `aria-orientation`.
- The `KwInplace` wrapper.
  - <kbd>Space</kbd> also opens the display, and <kbd>Escape</kbd> closes the content. PrimeVue 4.5.5 opens it only with <kbd>Enter</kbd> and has no <kbd>Escape</kbd>.
  - When the content opens, the focus goes to its first field. In PrimeVue 4.5.5, the focus goes to the page.
  - A disabled display is not in the Tab order and has `aria-disabled="true"`.
- The `KwDataView` wrapper.
  - Its paginator gets the `KwPaginator` styles and the global `paginator` pt. It is PrimeVue's own paginator, so its page icons are PrimeVue's, not Lucide, and they have no slots. They flip in RTL.
  - With `paginatorPosition="both"`, the 2 paginator landmarks are named "Pagination, top" and "Pagination, bottom". The text comes from the new PrimeVue locale keys `aria.paginationTop` and `aria.paginationBottom`. PrimeVue 4.5.5 gives them no name.
- The `KwTree` wrapper.
  - Its icons are Lucide's `ChevronRight`, `ChevronDown`, `Check`, `Minus`, `Search` and `LoaderCircle`. The closed chevron flips in RTL. The icon slots get the section's classes and attributes in their scope.
  - The search field and the node checkboxes get the `KwInputText` and `KwCheckbox` styles.
  - Correct ARIA: `aria-selected` in single and multiple mode and `aria-checked` (with `"mixed"`) in checkbox mode, `aria-setsize` as the number of siblings, no `aria-expanded` on leaves, and `aria-multiselectable` in multiple and checkbox mode. PrimeVue 4.5.5 swaps the selected and checked states, and gives the number of children as the set size.
  - <kbd>Right</kbd> opens a node and the focus stays, <kbd>Left</kbd> and <kbd>Right</kbd> follow RTL, and <kbd>Home</kbd> and <kbd>End</kbd> go to the first and the last node. PrimeVue 4.5.5 moves the focus when <kbd>Right</kbd> opens a node, and has no <kbd>Home</kbd> or <kbd>End</kbd>.
- New tokens in `theme.css`: `kw-chart-1` to `kw-chart-5`, the series colors for charts and meters. Use them in this order. Each pair that can touch, chart-5 next to chart-1 included, stays distinct for red-green colorblind users.

## [0.0.2] - 2026-12-06

### Added

- The `KwButton` component, a wrapper around PrimeVue's Button. It takes the PrimeVue props, slots and events, and the Kwenzio `pt`.
- Wrappers for more PrimeVue components, with the same pattern: `KwAvatar`, `KwAvatarGroup`, `KwBadge`, `KwCard`, `KwChip`, `KwDivider`, `KwMessage`, `KwProgressBar`, `KwProgressSpinner`, `KwSkeleton` and `KwTag`.
  - The `icon` slot of `KwAvatar`, `KwChip`, `KwMessage` and `KwTag` gives the icon's classes and attributes in its scope.
  - `KwChip`: the remove icon is a focusable button with a name, and <kbd>Space</kbd> removes the chip. PrimeVue 4.5 hides it from screen readers.
  - The `badge` of `KwButton` gets the `KwBadge` styles.
- Form wrappers: `KwInputText`, `KwTextarea`, `KwIconField`, `KwInputIcon`, `KwFloatLabel`, `KwIftaLabel`, `KwCheckbox`, `KwRadioButton`, `KwToggleSwitch`, `KwInputNumber`, `KwInputOtp`, `KwToggleButton` and `KwSelectButton`.
  - The inputs in `KwInputNumber` and `KwInputOtp` get the `KwInputText` styles. The options of `KwSelectButton` get the `KwToggleButton` styles.
  - `KwCheckbox` uses Lucide's `Check` and `Minus` icons. `KwInputNumber` uses Lucide's `ChevronUp`, `ChevronDown` and `X` icons.
  - `KwInputOtp`: the root is a `role="group"`, and each input has its number as `aria-label`. PrimeVue gives the inputs no name.
  - `KwInputText`: the type of `autocomplete` is `string`. Vue's exact type is too large for TypeScript to compare (error TS2590).
- Overlays: `KwPopover`, `KwDialog`, `KwDrawer`, `KwConfirmDialog`, `KwToast` and the `vKwTooltip` directive.
  - `KwenzioUI` installs PrimeVue's ToastService and ConfirmationService, unless `primevue: false` or the app already has them. `useKwToast()` and `useKwConfirm()` give their methods.
  - `vKwTooltip` merges the Kwenzio `pt` (global key `tooltip`) in each binding, and then calls PrimeVue's Tooltip.
  - `KwPopover` exposes PrimeVue's methods: `toggle()`, `show()`, `hide()` and `alignOverlay()`.
  - The header buttons of `KwDialog`, `KwDrawer` and `KwConfirmDialog` get the `KwButton` styles. Their icons are Lucide's `X`, `Maximize2` and `Minimize2`.
  - `KwToast` uses Lucide's `Info`, `CircleCheck`, `TriangleAlert`, `CircleX` and `X` icons.
  - `KwDialog`: the maximize button has the name "Maximize" or "Minimize". PrimeVue gives it no name.
  - `KwDrawer`: with `header`, the title names the drawer (`aria-labelledby`). PrimeVue does not link them.
- List and picker wrappers: `KwSelect`, `KwMultiSelect`, `KwAutoComplete`, `KwListbox`, `KwDatePicker` and `KwFileUpload`.
  - The inner inputs, search fields, checkboxes, chips, buttons, badges, progress bars and messages get the styles of their Kwenzio wrappers, and the global `pt` with their keys.
  - The control icons are Lucide icons, for example `ChevronDown`, `X`, `Search`, `Calendar`, `Check` and `Plus`. The icon slots get the icon's classes and attributes in their scope.
  - The search field of `KwSelect`, `KwMultiSelect` and `KwListbox` gets the name from `filterPlaceholder`, or "Search". PrimeVue gives it no name.
  - `KwMultiSelect`: the checkbox in each option has `aria-hidden="true"`, because the option already has `aria-selected`. The X of a chip removes the value.
  - `KwAutoComplete`: the dropdown button gets the name "Show options". PrimeVue gives it no name. A chip that has the focus (<kbd>←</kbd> <kbd>→</kbd>) shows a focus ring.
  - `KwFileUpload`: the file input has the `hidden` attribute. The remove button gets the name "Remove", and the progress bar the name "Upload progress". The image preview is decorative (`alt=""`).
- Navigation wrappers: `KwBreadcrumb`, `KwMenu`, `KwTieredMenu`, `KwPaginator`, `KwTimeline`, and the groups `KwTabs` (`KwTabList`, `KwTab`, `KwTabPanels`, `KwTabPanel`), `KwAccordion` (`KwAccordionPanel`, `KwAccordionHeader`, `KwAccordionContent`) and `KwStepper` (`KwStepList`, `KwStep`, `KwStepPanels`, `KwStepPanel`, `KwStepItem`).
  - A PrimeVue group gets one wrapper for each part. Each part has its own `pt` prop and global key.
  - The control icons are Lucide icons, for example `ChevronRight`, `ChevronDown`, `ChevronUp` and `ChevronsLeft`. Icons that point in a direction flip in right-to-left pages.
  - The `separator` slot of `KwBreadcrumb`, the `previcon`/`nexticon` slots of `KwTabs` and the `expandicon`/`collapseicon` slots of `KwAccordion` give the icon's classes and attributes in their scope (`KwBreadcrumbSlots`, `KwTabsSlots`, `KwAccordionSlots`).
  - `KwBreadcrumb`: the `<nav>` gets the name "Breadcrumb", unless you give `aria-label`. PrimeVue gives it no name.
  - `KwMenu` and `KwTieredMenu` expose PrimeVue's methods: `toggle()`, `show()` and `hide()`.
  - `KwTabs`, `KwTab`, `KwTabPanel` and `KwAccordionPanel` declare PrimeVue's required `value` prop.
  - The page Selects and the page input of `KwPaginator` get the `KwSelect`, `KwInputNumber` and `KwInputText` styles.
- A docs page for each component.
- `@lucide/vue` (ISC) as a dependency, for control icons. The Button loading icon, the Chip remove icon and the Message close icon are now Lucide icons. The icon slots and PrimeVue's icon-class props still replace them.
- New tokens in `theme.css`:
  - `kw-on-status`: the text color on a filled status color.
  - `kw-backdrop`: the color behind modals.
  - `shadow-kw-sm`, `shadow-kw-md` and `shadow-kw-lg`, with a shadow color for each theme.
  - `animate-kw-indeterminate`: the animation of an indeterminate progress bar.

### Changed

- Light mode: `kw-error` is now `#b42318` (was `#851b1b`), so danger looks different from primary.

## [0.0.1] - 2026-12-06

The first release.

### Added

- The `KwenzioUI` plugin. It installs PrimeVue in unstyled mode with the Kwenzio presets. Options: `pt`, `primevue` and `unstyled`.
- `useKwenzioConfig()` and `KwenzioConfigKey`, to read the active configuration.
- The `KwEmptyState` component, with the `icon`, `description` and `actions` slots.
- `kwenzio-ui/theme.css`: the design tokens, for dark mode and light mode.
- The `kwenzioPT` and `primevuePT` presets. `primevuePT` is empty for now.
- The Pass Through types: `KwenzioGlobalPT`, `PassThrough`, `PTSection`, `PTAttrs` and `PTContext`.

[Unreleased]: https://github.com/Kwenzio/kwenzio-ui/compare/v0.1.0...HEAD
[0.1.0]: https://github.com/Kwenzio/kwenzio-ui/compare/v0.0.2...v0.1.0
[0.0.2]: https://github.com/Kwenzio/kwenzio-ui/releases/tag/v0.0.2
[0.0.1]: https://github.com/Kwenzio/kwenzio-ui/releases/tag/v0.0.1
