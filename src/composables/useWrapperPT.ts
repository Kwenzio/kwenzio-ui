import type { KwenzioComponentName } from "../config";
import type { PassThrough, PTAttrs, PTContext } from "../utils/pt";
import { usePassThroughMerge } from "./usePassThrough";

// what PrimeVue gives a function-form pt section: `state` is the component
// data, `context` is per section (for example: is this option selected)
export interface PrimeVuePTOptions<Props, State> {
  props: Props;
  state?: State;
  context?: State;
}

/**
 * Builds the `pt` object that a Kw wrapper gives to its PrimeVue component.
 * Each section is a function, so PrimeVue calls it at each render with its
 * current props and state. Internal: not exported from the package.
 */
export function useWrapperPT<Section extends string, Props, State>(
  name: KwenzioComponentName,
  local: () => PassThrough<Section, PTContext<Props, State>> | undefined,
  sections: readonly Section[],
  // attributes the wrapper adds before all PT layers, for example a fix for ARIA.
  // They get PrimeVue's options, for example the context of a Tree node
  internal: Partial<Record<Section, (options: PrimeVuePTOptions<Props, State>) => PTAttrs>> = {},
): Record<Section, (options: PrimeVuePTOptions<Props, State>) => PTAttrs> {
  const merge = usePassThroughMerge<Section, PTContext<Props, State>>(name, local);
  const pt = {} as Record<Section, (options: PrimeVuePTOptions<Props, State>) => PTAttrs>;
  for (const section of sections) {
    pt[section] = (options) =>
      merge(
        section,
        {
          props: options.props,
          // our context has one `state`: both, merged
          state: { ...options.state, ...options.context } as State,
        },
        internal[section]?.(options),
      );
  }
  return pt;
}

/**
 * Saves PrimeVue's options from `root`, so the wrapper can get the attributes
 * of a section for content that it renders itself (for example a Lucide icon).
 * PrimeVue calls `root` before the other sections at each render.
 */
export function withSectionAttrs<Section extends string, Props, State>(
  base: Record<Section | "root", (options: PrimeVuePTOptions<Props, State>) => PTAttrs>,
): {
  pt: Record<Section | "root", (options: PrimeVuePTOptions<Props, State>) => PTAttrs>;
  sectionAttrs: (section: Section) => PTAttrs;
} {
  let current: PrimeVuePTOptions<Props, State> | undefined;
  const pt = {
    ...base,
    root: (options: PrimeVuePTOptions<Props, State>) => {
      current = options;
      return base.root(options);
    },
  };
  const sectionAttrs = (section: Section): PTAttrs => (current ? base[section](current) : {});
  return { pt, sectionAttrs };
}
