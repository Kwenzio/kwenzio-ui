import { describe, expect, it, vi } from "vitest";
import { userEvent } from "vitest/browser";
import { h } from "vue";
import { expectNoAxeViolations } from "../../test/axe";
import { kwRoot, kwSection, renderKw, type TestSlots } from "../../test/render";
import KwDataView from "./KwDataView.vue";

interface Product {
  name: string;
  price: number;
}

const products: Product[] = [
  { name: "Desk", price: 300 },
  { name: "Lamp", price: 40 },
  { name: "Chair", price: 150 },
  { name: "Shelf", price: 90 },
  { name: "Rug", price: 120 },
];

// each item is one <li>, so the tests can read the names of the page
const list: TestSlots = {
  list: ({ items }) => h("ul", (items as Product[]).map((item) => h("li", item.name))),
};
const names = (container: Element) => [...container.querySelectorAll("li")].map((li) => li.textContent);

const allSections = (root: Element, section: string) =>
  [...root.querySelectorAll<HTMLElement>(`[data-kw-section="${section}"]`)];

describe("KwDataView", () => {
  it("renders the items with the list slot, and the Kwenzio styles", async () => {
    const screen = await renderKw(KwDataView, { value: products }, list);
    expect(names(screen.container)).toEqual(["Desk", "Lamp", "Chair", "Shelf", "Rug"]);
    const root = kwRoot(screen.container, "data-view");
    expect(root.className).toContain("divide-kw-border");
    expect(kwSection(root, "content")?.className).toContain("py-kw-2");
  });

  it("uses the grid slot when layout is grid", async () => {
    const screen = await renderKw(KwDataView, { value: products, layout: "grid" }, {
      ...list,
      grid: ({ items }) => h("div", { class: "my-grid" }, (items as Product[]).map((item) => h("p", item.name))),
    });
    expect(screen.container.querySelector(".my-grid")?.children).toHaveLength(5);
    expect(screen.container.querySelector("ul")).toBeNull();
  });

  it("shows one page, and changes the page with the paginator", async () => {
    const onPage = vi.fn();
    const onFirst = vi.fn();
    const screen = await renderKw(KwDataView, { value: products, paginator: true, rows: 2, onPage, "onUpdate:first": onFirst }, list);
    expect(names(screen.container)).toEqual(["Desk", "Lamp"]);
    const paginator = kwRoot(screen.container, "paginator");
    await userEvent.click(allSections(paginator, "page")[1]!);
    await expect.poll(() => names(screen.container)).toEqual(["Chair", "Shelf"]);
    expect(onFirst).toHaveBeenLastCalledWith(2);
    expect(onPage).toHaveBeenLastCalledWith(expect.objectContaining({ page: 1, first: 2, rows: 2 }));
  });

  it("gives the paginator the KwPaginator styles, and flips its icons in RTL", async () => {
    const screen = await renderKw(KwDataView, { value: products, paginator: true, rows: 2 }, list);
    const paginator = kwRoot(screen.container, "paginator");
    const page = allSections(paginator, "page")[0]!;
    expect(page.className).toContain("data-[p-active=true]:bg-kw-primary");
    expect(page.className).toContain("focus-visible:outline-kw-focus");
    for (const icon of ["firstIcon", "prevIcon", "nextIcon", "lastIcon"]) {
      const svg = kwSection(paginator, icon)!;
      expect(svg.getAttribute("class")).toContain("rtl:-scale-x-100");
      expect(svg.getAttribute("class")).toContain("size-[1.125em]");
    }
  });

  it("gives the paginator the global paginator pt", async () => {
    const screen = await renderKw(KwDataView, { value: products, paginator: true, rows: 2 }, list, {
      pt: { paginator: { root: { class: "my-paginator" } } },
    });
    // the paginator root has data-kw-name="paginator"
    expect(kwRoot(screen.container, "paginator").className).toContain("my-paginator");
  });

  it("shows a paginator above and below with paginatorPosition both", async () => {
    const screen = await renderKw(KwDataView, { value: products, paginator: true, rows: 2, paginatorPosition: "both" }, list);
    expect(screen.container.querySelectorAll('[data-kw-name="paginator"]')).toHaveLength(2);
  });

  it("names the 2 paginators when paginatorPosition is both, and keeps the names after a page change", async () => {
    const screen = await renderKw(KwDataView, { value: products, paginator: true, rows: 2, paginatorPosition: "both" }, list);
    const top = screen.getByRole("navigation", { name: "Pagination, top" });
    const bottom = screen.getByRole("navigation", { name: "Pagination, bottom" });
    await expect.element(top).toBeInTheDocument();
    // the top <nav> is before the bottom one in the page
    expect(top.element().compareDocumentPosition(bottom.element()) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    await userEvent.click(allSections(bottom.element(), "page")[2]!);
    await expect.poll(() => names(screen.container)).toEqual(["Rug"]);
    await expect.element(screen.getByRole("navigation", { name: "Pagination, top" })).toBe(top.element());
  });

  it("takes the 2 paginator names from the PrimeVue locale", async () => {
    const screen = await renderKw(KwDataView, { value: products, paginator: true, rows: 2, paginatorPosition: "both" }, list, {
      primevue: { locale: { aria: { paginationTop: "Seiten oben", paginationBottom: "Seiten unten" } } } as never,
    });
    await expect.element(screen.getByRole("navigation", { name: "Seiten oben" })).toBeInTheDocument();
    await expect.element(screen.getByRole("navigation", { name: "Seiten unten" })).toBeInTheDocument();
  });

  it("gives one paginator no name", async () => {
    const screen = await renderKw(KwDataView, { value: products, paginator: true, rows: 2 }, list);
    expect(screen.container.querySelector("nav")?.hasAttribute("aria-label")).toBe(false);
  });

  it("sorts all the items before it makes the pages", async () => {
    const screen = await renderKw(KwDataView, { value: products, paginator: true, rows: 2, sortField: "price", sortOrder: 1 }, list);
    expect(names(screen.container)).toEqual(["Lamp", "Shelf"]);
  });

  it("shows the empty slot when there are no items", async () => {
    const screen = await renderKw(KwDataView, { value: [] }, { ...list, empty: () => "No products yet" });
    const empty = kwSection(kwRoot(screen.container, "data-view"), "emptyMessage")!;
    expect(empty.textContent).toBe("No products yet");
    expect(empty.className).toContain("text-kw-fg-muted");
  });

  it("adds the local pt to the header and the footer", async () => {
    const screen = await renderKw(
      KwDataView,
      { value: products, pt: { header: { class: "my-header" }, footer: { class: "my-footer" } } },
      { ...list, header: () => "Products", footer: () => "5 products" },
    );
    const root = kwRoot(screen.container, "data-view");
    expect(kwSection(root, "header")?.className).toContain("my-header");
    expect(kwSection(root, "footer")?.className).toContain("my-footer");
  });

  it("has no axe violations", async () => {
    const screen = await renderKw(
      KwDataView,
      { value: products, paginator: true, rows: 2, paginatorPosition: "both" },
      { ...list, header: () => "Products" },
    );
    await expectNoAxeViolations(screen.container);
  });
});
