import type { InputNumberProps, InputNumberState } from "primevue/inputnumber";
import type { InputTextContext, InputTextProps } from "primevue/inputtext";
import type { PaginatorContext, PaginatorProps, PaginatorState } from "primevue/paginator";
import type { SelectProps, SelectState } from "primevue/select";
import { useWrapperPT, withSectionAttrs } from "../../composables/useWrapperPT";
import type { PTAttrs } from "../../utils/pt";
import { inputNumberSections, type KwInputNumberSection } from "../KwInputNumber/types";
import { inputTextSections, type KwInputTextSection } from "../KwInputText/types";
import { selectSections, type KwSelectSection } from "../KwSelect/types";
import { paginatorSections, type KwPaginatorPassThrough, type KwPaginatorSection } from "./types";

/**
 * The PrimeVue pt of a paginator: the KwPaginator preset and the global `paginator` pt,
 * with the inner Selects and page input. KwPaginator and the paginator inside
 * KwDataView use it. Internal.
 */
export function usePaginatorPT(
  local: () => KwPaginatorPassThrough | undefined,
  internal: Partial<Record<KwPaginatorSection, () => PTAttrs>> = {},
) {
  // the inner Selects get the KwSelect preset and the global `select` pt. PrimeVue
  // gives their icon slot no pt attributes, so sectionAttrs gives them
  const select = () =>
    withSectionAttrs(useWrapperPT<KwSelectSection, SelectProps, SelectState>("select", () => undefined, selectSections));
  const rowsSelect = select();
  const pageSelect = select();

  const pt = {
    ...useWrapperPT<KwPaginatorSection, PaginatorProps, PaginatorState & Partial<PaginatorContext>>(
      "paginator",
      local,
      paginatorSections,
      internal,
    ),
    pcRowPerPageDropdown: rowsSelect.pt,
    pcJumpToPageDropdown: pageSelect.pt,
    // the page input gets the KwInputNumber and KwInputText presets. A page number is short
    pcJumpToPageInputText: {
      ...useWrapperPT<KwInputNumberSection, InputNumberProps, InputNumberState>("inputNumber", () => undefined, inputNumberSections),
      pcInputText: useWrapperPT<KwInputTextSection, InputTextProps, InputTextContext>("inputText", () => undefined, inputTextSections, {
        root: () => ({ class: "w-16" }),
      }),
    },
  };

  return { pt, rowsSelect, pageSelect };
}
