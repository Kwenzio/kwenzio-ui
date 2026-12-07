import { describe, expect, it, vi } from "vitest";
import { userEvent } from "vitest/browser";
import { expectNoAxeViolations } from "../../test/axe";
import { kwRoot, kwSection, renderKw } from "../../test/render";
import KwPaginator from "./KwPaginator.vue";

const base = { rows: 10, totalRecords: 50 };
const pageButtons = (root: Element) => [...root.querySelectorAll<HTMLElement>('[data-kw-section="page"]')];

describe("KwPaginator", () => {
  it("renders the page buttons, the current page and Lucide icons", async () => {
    const screen = await renderKw(KwPaginator, base);
    const root = kwRoot(screen.container, "paginator");
    expect(pageButtons(root)).toHaveLength(5);
    expect(pageButtons(root)[0].getAttribute("aria-current")).toBe("page");
    expect(pageButtons(root)[0].className).toContain("data-[p-active=true]:bg-kw-primary");
    expect(kwSection(root, "first")?.hasAttribute("disabled")).toBe(true);
    const next = kwSection(root, "nextIcon")!;
    expect(next.getAttribute("class")).toContain("lucide-chevron-right");
    // the page icons point to the start or the end, so they flip in RTL
    expect(next.getAttribute("class")).toContain("rtl:-scale-x-100");
  });

  it("changes the page with the buttons", async () => {
    const onPage = vi.fn();
    const screen = await renderKw(KwPaginator, { ...base, onPage, "onUpdate:first": vi.fn() });
    const root = kwRoot(screen.container, "paginator");
    await userEvent.click(kwSection(root, "next")!);
    expect(onPage).toHaveBeenLastCalledWith(expect.objectContaining({ page: 1, first: 10 }));
    await expect.poll(() => pageButtons(root)[1].getAttribute("aria-current")).toBe("page");
    await userEvent.click(pageButtons(root)[4]);
    expect(onPage).toHaveBeenLastCalledWith(expect.objectContaining({ page: 4 }));
    expect(kwSection(root, "last")?.hasAttribute("disabled")).toBe(true);
  });

  it("styles the rows Select and the page input with the Kw presets", async () => {
    const screen = await renderKw(KwPaginator, {
      ...base,
      rowsPerPageOptions: [10, 20],
      template: "PrevPageLink JumpToPageInput NextPageLink RowsPerPageDropdown",
    });
    const root = kwRoot(screen.container, "paginator");
    const select = root.querySelector<HTMLElement>('[data-kw-name="select"]')!;
    expect(select.className).toContain("border-kw-border-strong");
    expect(select.querySelector('[data-kw-section="dropdownIcon"]')?.getAttribute("class")).toContain("lucide-chevron-down");
    const input = root.querySelector<HTMLElement>('[data-kw-name="input-text"]')!;
    expect(input.className).toContain("w-16");
  });

  it("shows the focus ring on the page buttons", async () => {
    const screen = await renderKw(KwPaginator, base);
    const page = pageButtons(kwRoot(screen.container, "paginator"))[0];
    // first and previous are disabled on page 1, so Tab goes to page 1
    await userEvent.tab();
    expect(document.activeElement).toBe(page);
    expect(page.className).toContain("focus-visible:outline-kw-focus");
  });

  it("has no axe violations", async () => {
    const screen = await renderKw(KwPaginator, { ...base, rowsPerPageOptions: [10, 20] });
    await expectNoAxeViolations(kwRoot(screen.container, "paginator"));
  });
});
