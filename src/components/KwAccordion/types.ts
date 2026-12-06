import type { AccordionContentProps, AccordionContentContext } from "primevue/accordioncontent";
import type { AccordionHeaderProps, AccordionHeaderContext } from "primevue/accordionheader";
import type { AccordionPanelProps } from "primevue/accordionpanel";
import type { AccordionProps, AccordionSlots, AccordionState } from "primevue/accordion";
import type { VNode } from "vue";
import type { PassThrough, PTAttrs, PTContext } from "../../utils/pt";

// KwAccordion

/**
 * All PrimeVue Accordion props, except its styling props: `pt` is the Kwenzio
 * `pt`, and the wrapper is always unstyled (`dt` works only in styled mode).
 */
export interface KwAccordionProps
  extends /* @vue-ignore */ Omit<AccordionProps, "pt" | "ptOptions" | "unstyled" | "dt"> {
  /** local Pass Through options. They add to the global options */
  pt?: KwAccordionPassThrough;
}

/** elements `pt` can style. The names are PrimeVue's */
export const accordionSections = [
  "root",
] as const;

export type KwAccordionSection = (typeof accordionSections)[number];

/** context for function-form `pt`: PrimeVue's resolved props and the state */
export type KwAccordionContext = PTContext<AccordionProps, AccordionState>;

export type KwAccordionPassThrough = PassThrough<KwAccordionSection, KwAccordionContext>;

/** each header renders these icons with its `toggleicon` attributes in the scope */
export interface KwAccordionSlots extends Omit<AccordionSlots, "expandicon" | "collapseicon"> {
  /** custom icon of a closed panel. Bind the scope to get the styles: `<svg v-bind="scope">` */
  expandicon(scope: PTAttrs): VNode[];
  /** custom icon of an open panel. Bind the scope to get the styles */
  collapseicon(scope: PTAttrs): VNode[];
}

// KwAccordionPanel

/**
 * All PrimeVue AccordionPanel props, except its styling props: `pt` is the Kwenzio
 * `pt`, and the wrapper is always unstyled (`dt` works only in styled mode).
 */
export interface KwAccordionPanelProps
  extends /* @vue-ignore */ Omit<AccordionPanelProps, "pt" | "ptOptions" | "unstyled" | "dt"> {
  /** PrimeVue's required `value` prop. Declared, so Vue passes it on as a prop */
  value: AccordionPanelProps["value"];
  /** local Pass Through options. They add to the global options */
  pt?: KwAccordionPanelPassThrough;
}

/** elements `pt` can style. The names are PrimeVue's */
export const accordionPanelSections = [
  "root",
] as const;

export type KwAccordionPanelSection = (typeof accordionPanelSections)[number];

/** context for function-form `pt`: PrimeVue's resolved props. No state */
export type KwAccordionPanelContext = PTContext<AccordionPanelProps>;

export type KwAccordionPanelPassThrough = PassThrough<KwAccordionPanelSection, KwAccordionPanelContext>;

// KwAccordionHeader

/**
 * All PrimeVue AccordionHeader props, except its styling props: `pt` is the Kwenzio
 * `pt`, and the wrapper is always unstyled (`dt` works only in styled mode).
 */
export interface KwAccordionHeaderProps
  extends /* @vue-ignore */ Omit<AccordionHeaderProps, "pt" | "ptOptions" | "unstyled" | "dt"> {
  /** local Pass Through options. They add to the global options */
  pt?: KwAccordionHeaderPassThrough;
}

/** elements `pt` can style. The names are PrimeVue's */
export const accordionHeaderSections = [
  "root",
  "toggleicon",
] as const;

export type KwAccordionHeaderSection = (typeof accordionHeaderSections)[number];

/** context for function-form `pt`: PrimeVue's resolved props and the panel state */
export type KwAccordionHeaderContext = PTContext<AccordionHeaderProps, AccordionHeaderContext>;

export type KwAccordionHeaderPassThrough = PassThrough<KwAccordionHeaderSection, KwAccordionHeaderContext>;

// KwAccordionContent

/**
 * All PrimeVue AccordionContent props, except its styling props: `pt` is the Kwenzio
 * `pt`, and the wrapper is always unstyled (`dt` works only in styled mode).
 */
export interface KwAccordionContentProps
  extends /* @vue-ignore */ Omit<AccordionContentProps, "pt" | "ptOptions" | "unstyled" | "dt"> {
  /** local Pass Through options. They add to the global options */
  pt?: KwAccordionContentPassThrough;
}

/** elements `pt` can style. The names are PrimeVue's */
export const accordionContentSections = [
  "root",
  "contentWrapper",
  "content",
] as const;

export type KwAccordionContentSection = (typeof accordionContentSections)[number];

/** context for function-form `pt`: PrimeVue's resolved props and the panel state */
export type KwAccordionContentContext = PTContext<AccordionContentProps, AccordionContentContext>;

export type KwAccordionContentPassThrough = PassThrough<KwAccordionContentSection, KwAccordionContentContext>;

// register the components in the global PT configuration
declare module "../../config" {
  interface KwenzioGlobalPT {
    accordion?: KwAccordionPassThrough;
    accordionPanel?: KwAccordionPanelPassThrough;
    accordionHeader?: KwAccordionHeaderPassThrough;
    accordionContent?: KwAccordionContentPassThrough;
  }
}
