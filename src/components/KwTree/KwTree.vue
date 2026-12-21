<script setup lang="ts">
import { Check, ChevronDown, ChevronRight, LoaderCircle, Minus, Search } from "@lucide/vue";
import type { CheckboxContext, CheckboxProps } from "primevue/checkbox";
import Tree, { type TreeContext, type TreeProps, type TreeSlots, type TreeState } from "primevue/tree";
import type { TreeNode } from "primevue/treenode";
import { h, useAttrs } from "vue";
import { iconSlot } from "../../composables/iconSlots";
import { useFilterPT } from "../../composables/useFilterPT";
import { useWrapperPT, withSectionAttrs, type PrimeVuePTOptions } from "../../composables/useWrapperPT";
import { attrValue, hasAttr } from "../../utils/attrs";
import type { PTAttrs } from "../../utils/pt";
import { checkboxSections, type KwCheckboxSection } from "../KwCheckbox/types";
import { handleTreeKey } from "./keyboard";
import { treeSections, type KwTreeProps, type KwTreeSection, type KwTreeSlots } from "./types";

// the render function passes the attributes to <Tree> itself
defineOptions({ inheritAttrs: false });

// PrimeVue props, events and v-model are not declared at runtime: they are in the attributes
const props = defineProps<KwTreeProps>();
const slots = defineSlots<Partial<KwTreeSlots>>();
const attrs = useAttrs();

type Options = PrimeVuePTOptions<TreeProps, Partial<TreeState & TreeContext>>;
// PrimeVue calls the node sections from its inner TreeNode, with the TreeNode props
interface TreeNodeProps {
  node: TreeNode;
  parentNode?: TreeNode | null;
  rootNodes?: TreeNode[] | null;
  selectionMode?: string | null;
}

const selectionMode = () => attrValue(attrs, "selectionMode");

// PrimeVue 4.5.5 swaps aria-selected and aria-checked, gives the child count as
// aria-setsize, and gives a leaf aria-expanded. These are the WAI-ARIA values
const nodeA11y = (options: Options): PTAttrs => {
  const { node, parentNode, rootNodes, selectionMode: mode } = options.props as unknown as TreeNodeProps;
  const { selected, checked, partialChecked, expanded, leaf } = options.context ?? {};
  const selectable = node.selectable !== false;
  return {
    "aria-selected": selectable && (mode === "single" || mode === "multiple") ? Boolean(selected) : undefined,
    "aria-checked": selectable && mode === "checkbox" ? (checked ? true : partialChecked ? "mixed" : false) : undefined,
    "aria-expanded": leaf ? undefined : Boolean(expanded),
    "aria-setsize": (parentNode ? parentNode.children : rootNodes)?.length,
    // Right, Left, Home and End: this listener runs before PrimeVue's, on the same node
    onKeydownCapture: (event: KeyboardEvent) => {
      if (!handleTreeKey(event)) return;
      event.preventDefault();
      event.stopImmediatePropagation();
    },
  };
};

// the toggle button is out of the Tab order, and the node has aria-expanded.
// Its options also give the toggle icon its pt attributes
let toggleOptions: Options | undefined;
const toggleButton = (options: Options): PTAttrs => {
  toggleOptions = options;
  return { "aria-hidden": true };
};

const tree = withSectionAttrs(
  useWrapperPT<KwTreeSection, TreeProps, Partial<TreeState & TreeContext>>("tree", () => props.pt, treeSections, {
    rootChildren: () => ({
      "aria-multiselectable": selectionMode() === "multiple" || selectionMode() === "checkbox" || undefined,
    }),
    node: nodeA11y,
    nodeToggleButton: toggleButton,
  }),
);
const toggleIconAttrs = (): PTAttrs => (toggleOptions ? tree.pt.nodeToggleIcon(toggleOptions) : {});

// the node checkboxes get the KwCheckbox preset and the global `checkbox` pt.
// They are out of the Tab order, and the node has aria-checked
const checkbox = withSectionAttrs(
  useWrapperPT<KwCheckboxSection, CheckboxProps, CheckboxContext>("checkbox", () => undefined, checkboxSections, {
    root: () => ({ "aria-hidden": true }),
  }),
);

// the search field: PrimeVue calls its input `pcFilterInput` in a Tree
const { pcFilter, ...filterPT } = useFilterPT(attrs);
const pt = { ...tree.pt, ...filterPT, pcFilterInput: pcFilter, pcNodeCheckbox: checkbox.pt };

// the user's toggle icon slot (3 names), else Lucide's chevrons. "Closed" points to the end, so it flips in RTL
const userToggleIcon = slots.nodetoggleicon ?? slots.nodetogglericon ?? slots.togglericon;
const toggleIcon = (scope: { node: TreeNode; expanded: boolean }) => {
  const iconAttrs = toggleIconAttrs();
  if (userToggleIcon) return userToggleIcon({ ...scope, ...iconAttrs });
  if (scope.node.loading && attrValue(attrs, "loadingMode") === "icon")
    return h(LoaderCircle, { ...iconAttrs, class: [iconAttrs.class, "animate-spin"] });
  // PrimeVue's icon classes on a node (`expandedIcon`, `collapsedIcon`) still work
  const nodeIcon = scope.expanded ? scope.node.expandedIcon : scope.node.collapsedIcon;
  if (nodeIcon) return h("span", { ...iconAttrs, class: [iconAttrs.class, nodeIcon] });
  if (scope.expanded) return h(ChevronDown, iconAttrs);
  return h(ChevronRight, { ...iconAttrs, class: [iconAttrs.class, "rtl:-scale-x-100"] });
};

// the user's checkbox icon slot, else Lucide's Check and Minus
const checkboxIcon = (scope: { checked: boolean; partialChecked: boolean }) => {
  const iconAttrs = checkbox.sectionAttrs("icon");
  if (slots.checkboxicon) return slots.checkboxicon({ ...scope, ...iconAttrs });
  return scope.checked ? h(Check, iconAttrs) : scope.partialChecked ? h(Minus, iconAttrs) : null;
};

const render = () =>
  h(Tree, { ...attrs, unstyled: true, pt }, {
    ...(slots as TreeSlots),
    nodetoggleicon: toggleIcon,
    checkboxicon: checkboxIcon,
    filtericon: iconSlot(slots.filtericon ?? slots.searchicon, false, () => tree.sectionAttrs("filterIcon"), Search),
    loadingicon: iconSlot(slots.loadingicon, hasAttr(attrs, "loadingIcon"), () => tree.sectionAttrs("loadingIcon"), LoaderCircle),
  });
</script>

<template>
  <component :is="render" />
</template>
