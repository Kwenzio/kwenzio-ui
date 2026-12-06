import type { IconFieldProps } from "primevue/iconfield";
import type { InputIconProps } from "primevue/inputicon";
import type { InputTextContext, InputTextProps } from "primevue/inputtext";
import { iconFieldSections, type KwIconFieldSection } from "../components/KwIconField/types";
import { inputIconSections, type KwInputIconSection } from "../components/KwInputIcon/types";
import { inputTextSections, type KwInputTextSection } from "../components/KwInputText/types";
import { attrValue } from "../utils/attrs";
import { useWrapperPT } from "./useWrapperPT";

type NoState = Record<string, never>;

/**
 * The `pt` of the search field in a list (Select, MultiSelect, Listbox). Its
 * parts get the KwIconField, KwInputText and KwInputIcon presets and global pt.
 * PrimeVue gives the search input no name: it gets `filterPlaceholder`, or "Search".
 * Internal: not exported from the package.
 */
export function useFilterPT(attrs: Record<string, unknown>) {
  return {
    pcFilterContainer: useWrapperPT<KwIconFieldSection, IconFieldProps, NoState>("iconField", () => undefined, iconFieldSections),
    pcFilter: useWrapperPT<KwInputTextSection, InputTextProps, InputTextContext>("inputText", () => undefined, inputTextSections, {
      root: () => ({ class: "w-full", "aria-label": String(attrValue(attrs, "filterPlaceholder") ?? "Search") }),
    }),
    pcFilterIconContainer: useWrapperPT<KwInputIconSection, InputIconProps, NoState>("inputIcon", () => undefined, inputIconSections),
  };
}
