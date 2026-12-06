// the shared parts of Checkbox, RadioButton and ToggleSwitch. Internal.
// The size follows the text size, so the small and large sizes need no extra classes
export const choiceRoot =
  "relative inline-flex shrink-0 align-middle text-kw-body data-[p~=small]:text-kw-body-sm data-[p~=large]:text-kw-body-lg data-[p~=disabled]:opacity-50";

// the real input is invisible on top of the box, so it gets the clicks
export const choiceInput =
  "peer absolute inset-0 z-1 m-0 size-full cursor-pointer appearance-none opacity-0 disabled:cursor-not-allowed";
