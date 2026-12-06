import { h, type Component, type VNode } from "vue";
import type { PTAttrs } from "../utils/pt";

type Slot = (scope: never) => VNode[];

/**
 * A control-icon slot for a wrapper's render function. The user's slot gets
 * the section's pt attributes in its scope. Without a slot, Lucide's icon
 * shows, unless the user gives PrimeVue's icon-class prop. Internal.
 */
export function iconSlot(
  slot: Slot | undefined,
  hasIconProp: boolean,
  attrs: () => PTAttrs,
  lucide: Component,
): ((scope: object) => VNode | VNode[]) | undefined {
  if (slot) return (scope) => (slot as (scope: object) => VNode[])({ ...scope, ...attrs() });
  return hasIconProp ? undefined : () => h(lucide, attrs());
}

/** the same for a clear icon: the Lucide icon calls `clearCallback` on click */
export function clearIconSlot(
  slot: Slot | undefined,
  hasIconProp: boolean,
  attrs: () => PTAttrs,
  lucide: Component,
): ((scope: { clearCallback: (event: Event) => void }) => VNode | VNode[]) | undefined {
  if (slot) return (scope) => (slot as (scope: object) => VNode[])({ ...scope, ...attrs() });
  return hasIconProp ? undefined : (scope) => h(lucide, { ...attrs(), onClick: scope.clearCallback });
}

/** adds the RTL flip to an icon that points in a direction, for example "next" */
export const withFlip = (attrs: PTAttrs): PTAttrs => ({ ...attrs, class: [attrs.class, "rtl:-scale-x-100"] });

/**
 * A control-icon slot that PrimeVue renders as a component, with the section's
 * pt attributes as its props. Without the user's slot, Lucide's icon gets them.
 */
export function componentIconSlot(
  slot: Slot | undefined,
  lucide: Component,
  flip = false,
): (attrs: PTAttrs) => VNode | VNode[] {
  if (slot) return slot as (attrs: PTAttrs) => VNode[];
  // some parents also pass state props (for example `active`): not for the svg
  return ({ active: _active, ...attrs }) => h(lucide, flip ? withFlip(attrs) : attrs);
}
