import type { StepItemProps } from "primevue/stepitem";
import type { StepListProps } from "primevue/steplist";
import type { StepPanelProps } from "primevue/steppanel";
import type { StepPanelsProps } from "primevue/steppanels";
import type { StepProps, StepContext } from "primevue/step";
import type { StepperProps, StepperState } from "primevue/stepper";
import type { PassThrough, PTContext } from "../../utils/pt";

// KwStepper

/**
 * All PrimeVue Stepper props, except its styling props: `pt` is the Kwenzio
 * `pt`, and the wrapper is always unstyled (`dt` works only in styled mode).
 */
export interface KwStepperProps
  extends /* @vue-ignore */ Omit<StepperProps, "pt" | "ptOptions" | "unstyled" | "dt"> {
  /** local Pass Through options. They add to the global options */
  pt?: KwStepperPassThrough;
}

/** elements `pt` can style. The names are PrimeVue's */
export const stepperSections = [
  "root",
  "separator",
] as const;

export type KwStepperSection = (typeof stepperSections)[number];

/** context for function-form `pt`: PrimeVue's resolved props and the state */
export type KwStepperContext = PTContext<StepperProps, StepperState>;

export type KwStepperPassThrough = PassThrough<KwStepperSection, KwStepperContext>;

// KwStepList

/**
 * All PrimeVue StepList props, except its styling props: `pt` is the Kwenzio
 * `pt`, and the wrapper is always unstyled (`dt` works only in styled mode).
 */
export interface KwStepListProps
  extends /* @vue-ignore */ Omit<StepListProps, "pt" | "ptOptions" | "unstyled" | "dt"> {
  /** local Pass Through options. They add to the global options */
  pt?: KwStepListPassThrough;
}

/** elements `pt` can style. The names are PrimeVue's */
export const stepListSections = [
  "root",
] as const;

export type KwStepListSection = (typeof stepListSections)[number];

/** context for function-form `pt`: PrimeVue's resolved props. No state */
export type KwStepListContext = PTContext<StepListProps>;

export type KwStepListPassThrough = PassThrough<KwStepListSection, KwStepListContext>;

// KwStep

/**
 * All PrimeVue Step props, except its styling props: `pt` is the Kwenzio
 * `pt`, and the wrapper is always unstyled (`dt` works only in styled mode).
 */
export interface KwStepProps
  extends /* @vue-ignore */ Omit<StepProps, "pt" | "ptOptions" | "unstyled" | "dt"> {
  /** local Pass Through options. They add to the global options */
  pt?: KwStepPassThrough;
}

/** elements `pt` can style. The names are PrimeVue's */
export const stepSections = [
  "root",
  "header",
  "number",
  "title",
] as const;

export type KwStepSection = (typeof stepSections)[number];

/** context for function-form `pt`: PrimeVue's resolved props and the step state */
export type KwStepContext = PTContext<StepProps, StepContext>;

export type KwStepPassThrough = PassThrough<KwStepSection, KwStepContext>;

// KwStepPanels

/**
 * All PrimeVue StepPanels props, except its styling props: `pt` is the Kwenzio
 * `pt`, and the wrapper is always unstyled (`dt` works only in styled mode).
 */
export interface KwStepPanelsProps
  extends /* @vue-ignore */ Omit<StepPanelsProps, "pt" | "ptOptions" | "unstyled" | "dt"> {
  /** local Pass Through options. They add to the global options */
  pt?: KwStepPanelsPassThrough;
}

/** elements `pt` can style. The names are PrimeVue's */
export const stepPanelsSections = [
  "root",
] as const;

export type KwStepPanelsSection = (typeof stepPanelsSections)[number];

/** context for function-form `pt`: PrimeVue's resolved props. No state */
export type KwStepPanelsContext = PTContext<StepPanelsProps>;

export type KwStepPanelsPassThrough = PassThrough<KwStepPanelsSection, KwStepPanelsContext>;

// KwStepPanel

/**
 * All PrimeVue StepPanel props, except its styling props: `pt` is the Kwenzio
 * `pt`, and the wrapper is always unstyled (`dt` works only in styled mode).
 */
export interface KwStepPanelProps
  extends /* @vue-ignore */ Omit<StepPanelProps, "pt" | "ptOptions" | "unstyled" | "dt"> {
  /** local Pass Through options. They add to the global options */
  pt?: KwStepPanelPassThrough;
}

/** elements `pt` can style. The names are PrimeVue's */
export const stepPanelSections = [
  "root",
  "contentWrapper",
  "content",
] as const;

export type KwStepPanelSection = (typeof stepPanelSections)[number];

/** context for function-form `pt`: PrimeVue's resolved props. No state */
export type KwStepPanelContext = PTContext<StepPanelProps>;

export type KwStepPanelPassThrough = PassThrough<KwStepPanelSection, KwStepPanelContext>;

// KwStepItem

/**
 * All PrimeVue StepItem props, except its styling props: `pt` is the Kwenzio
 * `pt`, and the wrapper is always unstyled (`dt` works only in styled mode).
 */
export interface KwStepItemProps
  extends /* @vue-ignore */ Omit<StepItemProps, "pt" | "ptOptions" | "unstyled" | "dt"> {
  /** local Pass Through options. They add to the global options */
  pt?: KwStepItemPassThrough;
}

/** elements `pt` can style. The names are PrimeVue's */
export const stepItemSections = [
  "root",
] as const;

export type KwStepItemSection = (typeof stepItemSections)[number];

/** context for function-form `pt`: PrimeVue's resolved props. No state */
export type KwStepItemContext = PTContext<StepItemProps>;

export type KwStepItemPassThrough = PassThrough<KwStepItemSection, KwStepItemContext>;

// register the components in the global PT configuration
declare module "../../config" {
  interface KwenzioGlobalPT {
    stepper?: KwStepperPassThrough;
    stepList?: KwStepListPassThrough;
    step?: KwStepPassThrough;
    stepPanels?: KwStepPanelsPassThrough;
    stepPanel?: KwStepPanelPassThrough;
    stepItem?: KwStepItemPassThrough;
  }
}
