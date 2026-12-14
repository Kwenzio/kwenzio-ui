const treeItem = '[role="treeitem"]';

/** the keys that KwTree handles. Up and Down Arrow, Enter and Space stay PrimeVue's */
const treeKeys = ["ArrowLeft", "ArrowRight", "Home", "End"];

// the same roving tabindex as PrimeVue: only the focused node is in the Tab order
function focusNode(from: HTMLElement, to: HTMLElement | null | undefined) {
  if (!to) return;
  from.tabIndex = -1;
  to.tabIndex = 0;
  to.focus();
}

// PrimeVue opens and closes a node with a click on its toggle button
const toggle = (node: HTMLElement) =>
  node.querySelector<HTMLElement>(':scope > [data-pc-section="nodecontent"] > [data-pc-section="nodetogglebutton"]')?.click();

/**
 * Handles a WAI-ARIA tree key on the focused node: Right opens a closed node or goes
 * to its first child, Left closes an open node or goes to its parent, Home and End go
 * to the first and the last visible node. In RTL, Left and Right change places.
 * Returns true when it handled the key.
 */
export function handleTreeKey(event: KeyboardEvent): boolean {
  const node = event.currentTarget as HTMLElement;
  // the keydown also goes through the parent nodes. Only the focused node handles it
  if (event.target !== node || !treeKeys.includes(event.key)) return false;

  const rtl = getComputedStyle(node).direction === "rtl";
  const open = rtl ? "ArrowLeft" : "ArrowRight";
  // KwTree gives a leaf no aria-expanded
  const expanded = node.getAttribute("aria-expanded");
  // PrimeVue renders only the children of open nodes, so all these nodes are visible
  const nodes = Array.from(node.closest('[role="tree"]')?.querySelectorAll<HTMLElement>(treeItem) ?? []);

  if (event.key === "Home") focusNode(node, nodes[0]);
  else if (event.key === "End") focusNode(node, nodes[nodes.length - 1]);
  else if (event.key === open) {
    if (expanded === "false") toggle(node);
    else if (expanded === "true") focusNode(node, node.querySelector<HTMLElement>(`:scope > [role="group"] > ${treeItem}`));
  } else if (expanded === "true") toggle(node);
  else focusNode(node, node.parentElement?.closest<HTMLElement>(treeItem));
  return true;
}
