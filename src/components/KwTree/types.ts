import type { VNode } from "vue";
import type { TreeContext, TreeProps, TreeSlots, TreeState } from "primevue/tree";
import type { TreeNode } from "primevue/treenode";
import type { PassThrough, PTAttrs, PTContext } from "../../utils/pt";

/**
 * All PrimeVue Tree props, except its styling props: `pt` is the Kwenzio
 * `pt`, and the wrapper is always unstyled (`dt` works only in styled mode).
 */
export interface KwTreeProps extends /* @vue-ignore */ Omit<TreeProps, "pt" | "ptOptions" | "unstyled" | "dt"> {
  /** local Pass Through options. They add to the global options */
  pt?: KwTreePassThrough;
}

/**
 * elements `pt` can style. The names are PrimeVue's. The filter field and the
 * node checkboxes get the KwIconField, KwInputText, KwInputIcon and KwCheckbox styles
 */
export const treeSections = [
  "root",
  "mask",
  "loadingIcon",
  "filterIcon",
  "wrapper",
  "rootChildren",
  "node",
  "nodeContent",
  "nodeToggleButton",
  "nodeToggleIcon",
  "nodeIcon",
  "nodeLabel",
  "nodeChildren",
  "dropPoint",
  "emptyMessage",
] as const;

export type KwTreeSection = (typeof treeSections)[number];

/** context for function-form `pt`: PrimeVue's props and state, and for a node its context (node, expanded, selected…) */
export type KwTreeContext = PTContext<TreeProps, Partial<TreeState & TreeContext>>;

export type KwTreePassThrough = PassThrough<KwTreeSection, KwTreeContext>;

/** the Tree slots. KwTree gives Lucide icons by default. The icon scopes have the section's pt attributes */
export interface KwTreeSlots extends Pick<TreeSlots, "default" | "header" | "footer" | "empty" | "nodeicon"> {
  /** custom toggle icon of a node. Bind the scope to get the styles: `<svg v-bind="scope">` */
  nodetoggleicon(scope: { node: TreeNode; expanded: boolean } & PTAttrs): VNode[];
  /** @deprecated since PrimeVue 4.0. Use `nodetoggleicon` */
  nodetogglericon(scope: { node: TreeNode; expanded: boolean } & PTAttrs): VNode[];
  /** @deprecated since PrimeVue 4.0. Use `nodetoggleicon` */
  togglericon(scope: { node: TreeNode; expanded: boolean } & PTAttrs): VNode[];
  /** custom icon of a node checkbox */
  checkboxicon(scope: { checked: boolean; partialChecked: boolean } & PTAttrs): VNode[];
  /** custom icon of the filter field */
  filtericon(scope: PTAttrs): VNode[];
  /** @deprecated since PrimeVue 4.0. Use `filtericon` */
  searchicon(scope: PTAttrs): VNode[];
  /** custom icon of the loading mask */
  loadingicon(scope: PTAttrs): VNode[];
  /** the content of the nodes of one `type`, with the same scope as `default` */
  [type: string]: (scope: never) => VNode[];
}

// register the component in the global PT configuration
declare module "../../config" {
  interface KwenzioGlobalPT {
    tree?: KwTreePassThrough;
  }
}
