import { describe, expect, it } from "vitest";
import { userEvent } from "vitest/browser";
import type { TreeNode } from "primevue/treenode";
import { defineComponent, h, ref } from "vue";
import { expectNoAxeViolations } from "../../test/axe";
import { kwRoot, kwSection, renderKw, type TestProps } from "../../test/render";
import KwTree from "./KwTree.vue";

const nodes: TreeNode[] = [
  {
    key: "docs",
    label: "Documents",
    children: [
      { key: "work", label: "Work", children: [{ key: "report", label: "Report.pdf" }] },
      { key: "home", label: "Home" },
    ],
  },
  { key: "pics", label: "Pictures", children: [{ key: "trip", label: "Trip.jpg" }] },
  { key: "notes", label: "Notes.txt" },
];

// a tree with v-model on the selection: PrimeVue keeps no selection state of its own
const SelectTree = defineComponent({
  props: { selectionMode: String, initial: { type: Object, default: () => ({}) } },
  setup(props, { attrs }) {
    const selection = ref<Record<string, unknown>>(props.initial);
    return () =>
      h(KwTree, {
        ...attrs,
        value: nodes,
        ariaLabel: "Files",
        selectionMode: props.selectionMode,
        selectionKeys: selection.value,
        "onUpdate:selectionKeys": (keys: Record<string, unknown>) => (selection.value = keys),
      });
  },
});

const renderTree = (props: TestProps = {}) => renderKw(KwTree, { value: nodes, ariaLabel: "Files", ...props });
// axe counts the child nodes as visible text of an open node, but the WAI-ARIA name is only its label
const openNodeAxe = ["label-content-name-mismatch"];
const item = (screen: Awaited<ReturnType<typeof renderTree>>, name: string) =>
  screen.getByRole("treeitem", { name, exact: true });

describe("KwTree", () => {
  it("renders the nodes with the Kwenzio styles and Lucide chevrons", async () => {
    const screen = await renderTree();
    const root = kwRoot(screen.container, "tree");
    expect(root.className).toContain("font-kw-body");
    expect(kwSection(root, "nodeContent")!.className).toContain("rounded-kw-md");
    expect(kwSection(root, "nodeToggleIcon")!.getAttribute("class")).toContain("lucide");
    await expect.element(screen.getByRole("tree", { name: "Files" })).toBeInTheDocument();
  });

  it("gives the WAI-ARIA expanded state and set size", async () => {
    const screen = await renderTree({ expandedKeys: { docs: true } });
    await expect.element(item(screen, "Documents")).toHaveAttribute("aria-expanded", "true");
    await expect.element(item(screen, "Pictures")).toHaveAttribute("aria-expanded", "false");
    // a leaf has no aria-expanded
    await expect.element(item(screen, "Notes.txt")).not.toHaveAttribute("aria-expanded");
    // aria-setsize is the number of siblings, not of children
    await expect.element(item(screen, "Notes.txt")).toHaveAttribute("aria-setsize", "3");
    await expect.element(item(screen, "Home")).toHaveAttribute("aria-setsize", "2");
    // no selection mode: no aria-selected and no aria-checked
    await expect.element(item(screen, "Notes.txt")).not.toHaveAttribute("aria-selected");
    await expect.element(item(screen, "Notes.txt")).not.toHaveAttribute("aria-checked");
  });

  it("hides the toggle button from assistive technology", async () => {
    const screen = await renderTree();
    const button = kwSection(kwRoot(screen.container, "tree"), "nodeToggleButton")!;
    expect(button.getAttribute("aria-hidden")).toBe("true");
    expect(button.tabIndex).toBe(-1);
  });

  it("opens a closed node with Right and keeps the focus on it", async () => {
    const screen = await renderTree();
    await userEvent.tab();
    await expect.element(item(screen, "Documents")).toHaveFocus();
    await userEvent.keyboard("{ArrowRight}");
    await expect.element(item(screen, "Documents")).toHaveAttribute("aria-expanded", "true");
    await expect.element(item(screen, "Documents")).toHaveFocus();
    // on an open node, Right goes to the first child
    await userEvent.keyboard("{ArrowRight}");
    await expect.element(item(screen, "Work")).toHaveFocus();
    await expect.element(item(screen, "Work")).toHaveAttribute("tabindex", "0");
    await expect.element(item(screen, "Documents")).toHaveAttribute("tabindex", "-1");
  });

  it("goes to the parent with Left, and closes an open node with Left", async () => {
    const screen = await renderTree({ expandedKeys: { docs: true } });
    await userEvent.tab();
    await userEvent.keyboard("{ArrowDown}{ArrowDown}");
    await expect.element(item(screen, "Home")).toHaveFocus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect.element(item(screen, "Documents")).toHaveFocus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect.element(item(screen, "Documents")).toHaveAttribute("aria-expanded", "false");
    await expect.element(item(screen, "Documents")).toHaveFocus();
  });

  it("goes to the first and the last visible node with Home and End", async () => {
    const screen = await renderTree({ expandedKeys: { pics: true } });
    await userEvent.tab();
    await userEvent.keyboard("{End}");
    await expect.element(item(screen, "Notes.txt")).toHaveFocus();
    await userEvent.keyboard("{ArrowUp}");
    await expect.element(item(screen, "Trip.jpg")).toHaveFocus();
    await userEvent.keyboard("{Home}");
    await expect.element(item(screen, "Documents")).toHaveFocus();
  });

  it("swaps Left and Right in RTL", async () => {
    const screen = await renderKw(
      defineComponent(() => () => h("div", { dir: "rtl" }, h(KwTree, { value: nodes, ariaLabel: "Files" }))),
    );
    await userEvent.tab();
    await userEvent.keyboard("{ArrowLeft}");
    await expect.element(item(screen, "Documents")).toHaveAttribute("aria-expanded", "true");
    await userEvent.keyboard("{ArrowLeft}");
    await expect.element(item(screen, "Work")).toHaveFocus();
    await userEvent.keyboard("{ArrowRight}");
    await expect.element(item(screen, "Documents")).toHaveFocus();
  });

  it("gives aria-selected in single selection mode", async () => {
    const screen = await renderKw(SelectTree, { selectionMode: "single" });
    await userEvent.tab();
    await userEvent.keyboard("{Enter}");
    await expect.element(item(screen, "Documents")).toHaveAttribute("aria-selected", "true");
    await expect.element(item(screen, "Notes.txt")).toHaveAttribute("aria-selected", "false");
    await expect.element(item(screen, "Documents")).not.toHaveAttribute("aria-checked");
    await expect.element(screen.getByRole("tree")).not.toHaveAttribute("aria-multiselectable");
    await expectNoAxeViolations(screen.container);
  });

  it("is multiselectable in multiple selection mode", async () => {
    const screen = await renderKw(SelectTree, { selectionMode: "multiple", initial: { notes: true } });
    await expect.element(screen.getByRole("tree")).toHaveAttribute("aria-multiselectable", "true");
    await expect.element(item(screen, "Notes.txt")).toHaveAttribute("aria-selected", "true");
    await expectNoAxeViolations(screen.container);
  });

  it("gives aria-checked, with mixed, in checkbox mode", async () => {
    const screen = await renderKw(SelectTree, {
      selectionMode: "checkbox",
      expandedKeys: { pics: true },
      initial: { docs: { checked: false, partialChecked: true }, home: { checked: true, partialChecked: false } },
    });
    await expect.element(screen.getByRole("tree")).toHaveAttribute("aria-multiselectable", "true");
    await expect.element(item(screen, "Documents")).toHaveAttribute("aria-checked", "mixed");
    await expect.element(item(screen, "Pictures")).toHaveAttribute("aria-checked", "false");
    await expect.element(item(screen, "Pictures")).not.toHaveAttribute("aria-selected");
    await userEvent.click(screen.getByText("Trip.jpg"));
    await expect.element(item(screen, "Trip.jpg")).toHaveAttribute("aria-checked", "true");
    await expect.element(item(screen, "Pictures")).toHaveAttribute("aria-checked", "true");
    await expectNoAxeViolations(screen.container, openNodeAxe);
  });

  it("gives the node checkboxes the KwCheckbox styles and Lucide icons, out of the a11y tree", async () => {
    const screen = await renderKw(SelectTree, {
      selectionMode: "checkbox",
      initial: { docs: { checked: false, partialChecked: true }, notes: { checked: true, partialChecked: false } },
    });
    const boxes = screen.container.querySelectorAll<HTMLElement>('[data-kw-name="checkbox"]');
    expect(boxes).toHaveLength(3);
    expect(boxes[0]!.getAttribute("aria-hidden")).toBe("true");
    expect(boxes[0]!.querySelector("svg")!.getAttribute("class")).toContain("lucide-minus");
    expect(boxes[1]!.querySelector("svg")).toBeNull();
    expect(boxes[2]!.querySelector("svg")!.getAttribute("class")).toContain("lucide-check");
  });

  it("filters the nodes with a named search field", async () => {
    // the filter does not open closed nodes
    const screen = await renderTree({ filter: true, filterMode: "lenient", expandedKeys: { pics: true } });
    const search = screen.getByRole("textbox", { name: "Search" });
    await expect.element(search).toBeInTheDocument();
    expect(kwSection(kwRoot(screen.container, "tree"), "filterIcon")!.getAttribute("class")).toContain("lucide-search");
    await userEvent.fill(search, "trip");
    await expect.element(item(screen, "Trip.jpg")).toBeInTheDocument();
    expect(screen.container.querySelectorAll('[role="treeitem"]')).toHaveLength(2);
    await expectNoAxeViolations(screen.container, openNodeAxe);
  });

  it("shows a Lucide loader in the loading mask", async () => {
    const screen = await renderTree({ loading: true });
    const icon = kwSection(kwRoot(screen.container, "tree"), "loadingIcon")!;
    expect(icon.getAttribute("class")).toContain("lucide-loader-circle");
    expect(icon.getAttribute("class")).toContain("animate-spin");
  });

  it("passes the toggle icon section attributes to the slot", async () => {
    const custom = await renderKw(
      KwTree,
      { value: nodes, ariaLabel: "Files", pt: { nodeToggleIcon: { class: "my-toggle" } } },
      { nodetoggleicon: (scope) => h("i", { class: scope.class, "data-expanded": String(scope.expanded) }) },
    );
    const icon = custom.container.querySelector("i")!;
    expect(icon.className).toContain("my-toggle");
    expect(icon.className).toContain("size-4");
    expect(icon.dataset.expanded).toBe("false");
  });

  it("adds the local and the global pt, and the user's attributes win", async () => {
    const screen = await renderKw(
      KwTree,
      {
        value: nodes,
        ariaLabel: "Files",
        pt: {
          nodeLabel: { class: "my-label" },
          node: ({ state }: { state: { leaf?: boolean } }) => ({ "data-leaf": state.leaf || undefined }),
        },
      },
      {},
      { pt: { tree: { root: { class: "my-tree" } } } },
    );
    const root = kwRoot(screen.container, "tree");
    expect(root.className).toContain("my-tree");
    expect(kwSection(root, "nodeLabel")!.className).toContain("my-label");
    await expect.element(item(screen, "Notes.txt")).toHaveAttribute("data-leaf", "true");
    await expect.element(item(screen, "Documents")).not.toHaveAttribute("data-leaf");
  });

  it("has no axe violations with open nodes", async () => {
    const screen = await renderTree({ expandedKeys: { docs: true, work: true } });
    await expectNoAxeViolations(screen.container, openNodeAxe);
  });
});
