import type { TabListProps } from "primevue/tablist";
import type { TabPanelProps } from "primevue/tabpanel";
import type { TabPanelsProps } from "primevue/tabpanels";
import type { TabProps, TabContext } from "primevue/tab";
import type { TabsProps, TabsSlots, TabsState } from "primevue/tabs";
import type { VNode } from "vue";
import type { PassThrough, PTAttrs, PTContext } from "../../utils/pt";

// KwTabs

/**
 * All PrimeVue Tabs props, except its styling props: `pt` is the Kwenzio
 * `pt`, and the wrapper is always unstyled (`dt` works only in styled mode).
 */
export interface KwTabsProps
  extends /* @vue-ignore */ Omit<TabsProps, "pt" | "ptOptions" | "unstyled" | "dt"> {
  /** PrimeVue's required `value` prop. Declared, so Vue passes it on as a prop */
  value: TabsProps["value"];
  /** local Pass Through options. They add to the global options */
  pt?: KwTabsPassThrough;
}

/** elements `pt` can style. The names are PrimeVue's */
export const tabsSections = [
  "root",
] as const;

export type KwTabsSection = (typeof tabsSections)[number];

/** context for function-form `pt`: PrimeVue's resolved props and the state */
export type KwTabsContext = PTContext<TabsProps, TabsState>;

export type KwTabsPassThrough = PassThrough<KwTabsSection, KwTabsContext>;

// KwTabList

/**
 * All PrimeVue TabList props, except its styling props: `pt` is the Kwenzio
 * `pt`, and the wrapper is always unstyled (`dt` works only in styled mode).
 */
export interface KwTabListProps
  extends /* @vue-ignore */ Omit<TabListProps, "pt" | "ptOptions" | "unstyled" | "dt"> {
  /** local Pass Through options. They add to the global options */
  pt?: KwTabListPassThrough;
}

/** elements `pt` can style. The names are PrimeVue's */
export const tabListSections = [
  "root",
  "prevButton",
  "nextButton",
  "content",
  "tabList",
  "activeBar",
] as const;

export type KwTabListSection = (typeof tabListSections)[number];

/** context for function-form `pt`: PrimeVue's resolved props. No state */
export type KwTabListContext = PTContext<TabListProps>;

export type KwTabListPassThrough = PassThrough<KwTabListSection, KwTabListContext>;

// KwTab

/**
 * All PrimeVue Tab props, except its styling props: `pt` is the Kwenzio
 * `pt`, and the wrapper is always unstyled (`dt` works only in styled mode).
 */
export interface KwTabProps
  extends /* @vue-ignore */ Omit<TabProps, "pt" | "ptOptions" | "unstyled" | "dt"> {
  /** PrimeVue's required `value` prop. Declared, so Vue passes it on as a prop */
  value: TabProps["value"];
  /** local Pass Through options. They add to the global options */
  pt?: KwTabPassThrough;
}

/** elements `pt` can style. The names are PrimeVue's */
export const tabSections = [
  "root",
] as const;

export type KwTabSection = (typeof tabSections)[number];

/** context for function-form `pt`: PrimeVue's resolved props and the tab state */
export type KwTabContext = PTContext<TabProps, TabContext>;

export type KwTabPassThrough = PassThrough<KwTabSection, KwTabContext>;

/** the scroll buttons of each TabList render these icons with the attributes in the scope */
export interface KwTabsSlots extends Omit<TabsSlots, "previcon" | "nexticon"> {
  /** custom icon of the "previous" scroll button. Bind the scope: `<svg v-bind="scope">` */
  previcon(scope: PTAttrs): VNode[];
  /** custom icon of the "next" scroll button. Bind the scope to get the attributes */
  nexticon(scope: PTAttrs): VNode[];
}

// KwTabPanels

/**
 * All PrimeVue TabPanels props, except its styling props: `pt` is the Kwenzio
 * `pt`, and the wrapper is always unstyled (`dt` works only in styled mode).
 */
export interface KwTabPanelsProps
  extends /* @vue-ignore */ Omit<TabPanelsProps, "pt" | "ptOptions" | "unstyled" | "dt"> {
  /** local Pass Through options. They add to the global options */
  pt?: KwTabPanelsPassThrough;
}

/** elements `pt` can style. The names are PrimeVue's */
export const tabPanelsSections = [
  "root",
] as const;

export type KwTabPanelsSection = (typeof tabPanelsSections)[number];

/** context for function-form `pt`: PrimeVue's resolved props. No state */
export type KwTabPanelsContext = PTContext<TabPanelsProps>;

export type KwTabPanelsPassThrough = PassThrough<KwTabPanelsSection, KwTabPanelsContext>;

// KwTabPanel

/**
 * All PrimeVue TabPanel props, except its styling props: `pt` is the Kwenzio
 * `pt`, and the wrapper is always unstyled (`dt` works only in styled mode).
 */
export interface KwTabPanelProps
  extends /* @vue-ignore */ Omit<TabPanelProps, "pt" | "ptOptions" | "unstyled" | "dt"> {
  /** PrimeVue's required `value` prop. Declared, so Vue passes it on as a prop */
  value: TabPanelProps["value"];
  /** local Pass Through options. They add to the global options */
  pt?: KwTabPanelPassThrough;
}

/** elements `pt` can style. The names are PrimeVue's */
export const tabPanelSections = [
  "root",
] as const;

export type KwTabPanelSection = (typeof tabPanelSections)[number];

/** context for function-form `pt`: PrimeVue's resolved props. No state */
export type KwTabPanelContext = PTContext<TabPanelProps>;

export type KwTabPanelPassThrough = PassThrough<KwTabPanelSection, KwTabPanelContext>;

// register the components in the global PT configuration
declare module "../../config" {
  interface KwenzioGlobalPT {
    tabs?: KwTabsPassThrough;
    tabList?: KwTabListPassThrough;
    tab?: KwTabPassThrough;
    tabPanels?: KwTabPanelsPassThrough;
    tabPanel?: KwTabPanelPassThrough;
  }
}
