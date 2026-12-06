import Tooltip from "primevue/tooltip";
import type { TooltipContext } from "primevue/tooltip";
import type { DirectiveBinding, DirectiveHook, ObjectDirective, VNode } from "vue";
import { createPassThroughMerge } from "../../composables/usePassThrough";
import { KwenzioConfigKey, type KwenzioConfig } from "../../config";
import type { PTAttrs } from "../../utils/pt";
import { tooltipSections, type KwTooltipContext, type KwTooltipSection, type KwTooltipValue } from "./types";

type Binding = DirectiveBinding<KwTooltipValue>;

// a directive has no setup, so it cannot call inject(). It reads the app's provides
const configOf = (binding: Binding): KwenzioConfig =>
  (binding.instance?.$.appContext.provides as Record<symbol, KwenzioConfig | undefined> | undefined)?.[
    KwenzioConfigKey as symbol
  ] ?? {};

// PrimeVue takes `pt` in the options object. Each section is a function that
// merges the Kwenzio layers: preset, global `tooltip` pt, then the local `pt`
function withKwenzioPT(binding: Binding): Binding {
  if (!binding.value) return binding;
  const { pt: local, ...options } = typeof binding.value === "string" ? { value: binding.value } : binding.value;
  const merge = createPassThroughMerge<KwTooltipSection, KwTooltipContext>(configOf(binding), "tooltip", () => local);
  // as in PrimeVue's styled mode: a tooltip that hides itself does not take the pointer
  const internal: Partial<Record<KwTooltipSection, PTAttrs>> = {
    root: options.autoHide === false ? {} : { class: "pointer-events-none" },
  };
  const pt = Object.fromEntries(
    tooltipSections.map((section) => [
      section,
      ({ context }: { context: TooltipContext }) => merge(section, { props: options, state: context }, internal[section]),
    ]),
  );
  return { ...binding, value: { ...options, pt } as KwTooltipValue };
}

// forward one hook of PrimeVue's Tooltip, with the Kwenzio `pt` in the binding.
// `Prev` is the previous VNode: null before an update, a VNode in `updated`
type Hook = "created" | "beforeMount" | "mounted" | "beforeUpdate" | "updated" | "beforeUnmount" | "unmounted";
function forward<Prev extends VNode | null>(hook: Hook): DirectiveHook<HTMLElement, Prev, KwTooltipValue> {
  return (el, binding, vnode, prev) => {
    const primeHook = Tooltip[hook] as DirectiveHook<HTMLElement, Prev> | undefined;
    primeHook?.(el, withKwenzioPT(binding), vnode, prev);
  };
}

/**
 * PrimeVue's Tooltip directive with the Kwenzio styles. The value is the text,
 * or PrimeVue's options. The modifiers set the position: `.top`, `.right`, ...
 */
export const vKwTooltip: ObjectDirective<HTMLElement, KwTooltipValue> = {
  created: forward<null>("created"),
  beforeMount: forward<null>("beforeMount"),
  mounted: forward<null>("mounted"),
  beforeUpdate: forward<VNode>("beforeUpdate"),
  updated: forward<VNode>("updated"),
  beforeUnmount: forward<null>("beforeUnmount"),
  unmounted: forward<null>("unmounted"),
};
