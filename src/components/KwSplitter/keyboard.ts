import type { VNode } from "vue";

// PrimeVue writes each panel size in its flex-basis: "calc(30% - 4px)"
export const panelSize = (panel: HTMLElement): number => parseFloat(panel.style.flexBasis.replace("calc(", ""));

export const panelElements = (root: Element | null | undefined): HTMLElement[] =>
  Array.from(root?.children ?? []).filter((el): el is HTMLElement => el.getAttribute("data-pc-name") === "splitterpanel");

// PrimeVue finds a panel by its name, at the top of the slot or one level down
const isPanel = (node: unknown): boolean =>
  typeof node === "object" && node !== null && ((node as VNode).type as { name?: string })?.name === "SplitterPanel";

/** the minSize of each panel in the slot, in the order of PrimeVue's panels */
export const panelMinSizes = (nodes: VNode[]): number[] =>
  nodes
    .flatMap((node) => (isPanel(node) ? [node] : Array.isArray(node.children) ? (node.children.filter(isPanel) as VNode[]) : []))
    .map((panel) => Number(panel.props?.minSize ?? panel.props?.["min-size"] ?? 0));

export interface SplitterKeyOptions {
  vertical: boolean;
  /** PrimeVue's `step`, in pixels */
  step: number;
  gutterSize: number;
  minSizes: number[];
}

/**
 * Resizes the 2 panels next to a gutter for one key, as in the WAI-ARIA window
 * splitter pattern. Returns the sizes of all panels and the index of the panel
 * before the gutter, or undefined for another key. In RTL, the arrows change places.
 */
export function resizeByKey(
  key: string,
  gutter: HTMLElement,
  options: SplitterKeyOptions,
): { sizes: number[]; index: number } | undefined {
  const panels = panelElements(gutter.parentElement);
  const index = panels.indexOf(gutter.previousElementSibling as HTMLElement);
  if (index < 0 || index + 1 >= panels.length) return undefined;

  const rtl = !options.vertical && getComputedStyle(gutter).direction === "rtl";
  const forward = options.vertical ? "ArrowDown" : rtl ? "ArrowLeft" : "ArrowRight";
  const back = options.vertical ? "ArrowUp" : rtl ? "ArrowRight" : "ArrowLeft";

  const sizes = panels.map(panelSize);
  // the guard above makes sure that both panels exist
  const pair = sizes[index]! + sizes[index + 1]!;
  const min = options.minSizes[index] ?? 0;
  const max = pair - (options.minSizes[index + 1] ?? 0);
  const length = options.vertical ? gutter.parentElement!.clientHeight : gutter.parentElement!.clientWidth;
  const step = (options.step / length) * 100;

  const target = { [forward]: sizes[index]! + step, [back]: sizes[index]! - step, Home: min, End: max }[key];
  if (target === undefined) return undefined;

  const size = Math.min(Math.max(target, min), max);
  sizes[index] = size;
  sizes[index + 1] = pair - size;
  // the same flex-basis as PrimeVue, so a mouse drag continues from here
  const gutters = (panels.length - 1) * options.gutterSize;
  for (const i of [index, index + 1]) panels[i]!.style.flexBasis = `calc(${sizes[i]}% - ${gutters}px)`;
  return { sizes, index };
}
