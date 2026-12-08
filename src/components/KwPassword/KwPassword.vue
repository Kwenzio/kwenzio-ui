<script setup lang="ts">
import { Eye, EyeOff, X } from "@lucide/vue";
import { usePrimeVue } from "primevue/config";
import type { InputTextContext, InputTextProps } from "primevue/inputtext";
import Password, { type PasswordSlots, type PasswordState } from "primevue/password";
import { h, mergeProps, useAttrs } from "vue";
import { useWrapperPT, withSectionAttrs } from "../../composables/useWrapperPT";
import { hasAttr } from "../../utils/attrs";
import type { PTAttrs } from "../../utils/pt";
import { inputTextSections, type KwInputTextSection } from "../KwInputText/types";
import { passwordSections, type KwPasswordContextProps, type KwPasswordProps, type KwPasswordSection } from "./types";

// the render function passes the attributes to <Password> itself
defineOptions({ inheritAttrs: false });

// PrimeVue props, events and v-model are not declared at runtime: they are in the attributes
const props = defineProps<KwPasswordProps>();
const slots = defineSlots<PasswordSlots>();
const attrs = useAttrs();
const primevue = usePrimeVue();

// PrimeVue's locale has no name for the toggle: Kwenzio reads `aria.showPassword`
const showPasswordLabel = () =>
  (primevue.config.locale?.aria as Record<string, string | undefined> | undefined)?.showPassword ?? "Show password";

// PrimeVue swaps the 2 toggle icons, so the focused one goes away: focus the new one
const keepFocus = (event: MouseEvent) => {
  const icon = event.currentTarget as Element;
  if (document.activeElement !== icon) return;
  const root = icon.parentElement;
  setTimeout(() => root?.querySelector<SVGElement | HTMLElement>('[data-kw-section$="askIcon"]')?.focus());
};

// PrimeVue 4.5.5's toggle is an icon with only a click handler: make it a
// named toggle button that the keyboard can reach and press
const toggleA11y = (pressed: boolean) => (): PTAttrs => ({
  tabindex: 0,
  role: "button",
  "aria-label": showPasswordLabel(),
  "aria-pressed": pressed,
  onClick: keepFocus,
  onKeydown: (event: KeyboardEvent) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    event.currentTarget?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
  },
});

// PrimeVue gives the icon slots no pt attributes, so the Lucide icons get them here
const { pt: passwordPT, sectionAttrs } = withSectionAttrs(
  useWrapperPT<KwPasswordSection, KwPasswordContextProps, PasswordState>("password", () => props.pt, passwordSections, {
    maskIcon: toggleA11y(true),
    unmaskIcon: toggleA11y(false),
  }),
);
const pt = {
  ...passwordPT,
  // the inner InputText gets the KwInputText preset and the global `inputText` pt
  pcInputText: useWrapperPT<KwInputTextSection, InputTextProps, InputTextContext>("inputText", () => undefined, inputTextSections),
};

type ToggleScope = Parameters<PasswordSlots["maskicon"]>[0];

// Lucide's icon, unless the user gives a slot (2 names) or PrimeVue's icon class
const lucideToggle = (section: "maskIcon" | "unmaskIcon") => {
  const [slot, oldSlot] = section === "maskIcon" ? (["maskicon", "hideicon"] as const) : (["unmaskicon", "showicon"] as const);
  if (slots[slot] || slots[oldSlot] || hasAttr(attrs, section)) return undefined;
  const icon = section === "maskIcon" ? EyeOff : Eye;
  return (scope: ToggleScope) => h(icon, mergeProps(sectionAttrs(section), { onClick: scope.toggleCallback }));
};

// the user's slots, and the Lucide defaults. The slots have different scopes,
// so a render function forwards them, not a template v-for
const render = () =>
  h(Password, { ...attrs, unstyled: true, pt }, {
    ...slots,
    maskicon: lucideToggle("maskIcon") ?? slots.maskicon,
    unmaskicon: lucideToggle("unmaskIcon") ?? slots.unmaskicon,
    clearicon:
      slots.clearicon ??
      ((scope: Parameters<PasswordSlots["clearicon"]>[0]) => h(X, { ...sectionAttrs("clearIcon"), onClick: scope.clearCallback })),
  });
</script>

<template>
  <component :is="render" />
</template>
