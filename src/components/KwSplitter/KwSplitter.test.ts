import { describe, expect, it, vi } from "vitest";
import { userEvent } from "vitest/browser";
import { defineComponent, h } from "vue";
import { expectNoAxeViolations } from "../../test/axe";
import { renderKw, type TestProps } from "../../test/render";
import KwSplitter from "./KwSplitter.vue";
import KwSplitterPanel from "./KwSplitterPanel.vue";

// the tests load no CSS, so the layout is inline: PrimeVue measures the panels
const layout = "display: flex; width: 600px; height: 300px";

// a splitter with one panel for each size
const renderSplitter = (sizes: number[], props: TestProps = {}) =>
  renderKw(
    defineComponent(() => () =>
      h(KwSplitter, { style: layout, ...props }, () =>
        sizes.map((size, i) => h(KwSplitterPanel, { size, minSize: 10 }, () => `Panel ${i + 1}`)),
      ),
    ),
  );

const handles = (container: Element) => Array.from(container.querySelectorAll<HTMLElement>('[role="separator"]'));
const panels = (container: Element) =>
  Array.from(container.querySelectorAll<HTMLElement>('[data-kw-name="splitter-panel"]'));

describe("KwSplitter", () => {
  it("finds the KwSplitterPanel children and sets their sizes", async () => {
    const screen = await renderSplitter([30, 70]);
    expect(panels(screen.container).map((panel) => panel.style.flexBasis)).toEqual(["calc(30% - 4px)", "calc(70% - 4px)"]);
    expect(screen.container.textContent).toBe("Panel 1Panel 2");
    expect(handles(screen.container)).toHaveLength(1);
  });

  it("gives the handle a name, a 0 to 100 range and a vertical orientation", async () => {
    const screen = await renderSplitter([30, 70]);
    const handle = screen.getByRole("separator", { name: "Resize panels" });
    await expect.element(handle).toHaveAttribute("aria-orientation", "vertical");
    await expect.element(handle).toHaveAttribute("aria-valuemin", "0");
    await expect.element(handle).toHaveAttribute("aria-valuemax", "100");
    await expect.element(handle).toHaveAttribute("aria-valuenow", "30");
  });

  it("has a horizontal handle in the vertical layout", async () => {
    const screen = await renderSplitter([40, 60], { layout: "vertical" });
    await expect.element(screen.getByRole("separator")).toHaveAttribute("aria-orientation", "horizontal");
  });

  it("gives each gutter the size of the panel before it", async () => {
    const screen = await renderSplitter([20, 30, 50]);
    const [first, second] = handles(screen.container);
    await expect.element(first).toHaveAttribute("aria-valuenow", "20");
    await expect.element(second).toHaveAttribute("aria-valuenow", "30");
  });

  it("moves the gutter one step for each arrow key, and changes only its 2 panels", async () => {
    const onResizeend = vi.fn();
    const screen = await renderSplitter([20, 30, 50], { onResizeend });
    const [first, second] = handles(screen.container);
    second.focus();
    // a step is 5px: 6 steps of 600px are 5%
    await userEvent.keyboard("{ArrowRight>6/}");
    await expect.element(second).toHaveAttribute("aria-valuenow", "35");
    expect(first.getAttribute("aria-valuenow")).toBe("20");
    expect(panels(screen.container).map((panel) => Math.round(parseFloat(panel.style.flexBasis.slice(5))))).toEqual([20, 35, 45]);
    expect(onResizeend).toHaveBeenCalledTimes(6);
    expect(onResizeend.mock.lastCall?.[0].sizes.map(Math.round)).toEqual([20, 35, 45]);

    await userEvent.keyboard("{ArrowLeft}");
    await expect.element(second).toHaveAttribute("aria-valuenow", "34");
  });

  it("goes to minSize with Home, and to the largest size with End", async () => {
    const screen = await renderSplitter([20, 30, 50]);
    const [, second] = handles(screen.container);
    second.focus();
    await userEvent.keyboard("{Home}");
    await expect.element(second).toHaveAttribute("aria-valuenow", "10");
    // the 2 panels have 80%, and the next panel keeps its minSize of 10%
    await userEvent.keyboard("{End}");
    await expect.element(second).toHaveAttribute("aria-valuenow", "70");
    await userEvent.keyboard("{ArrowRight}");
    await expect.element(second).toHaveAttribute("aria-valuenow", "70");
  });

  it("follows the direction of the page in RTL", async () => {
    const screen = await renderKw(
      defineComponent(() => () =>
        h("div", { dir: "rtl" }, h(KwSplitter, { style: layout }, () => [h(KwSplitterPanel, () => "A"), h(KwSplitterPanel, () => "B")])),
      ),
    );
    const [handle] = handles(screen.container);
    handle.focus();
    // the first panel is on the right, so the left arrow makes it larger
    await userEvent.keyboard("{ArrowLeft>6/}");
    await expect.element(handle).toHaveAttribute("aria-valuenow", "55");
  });

  it("uses the up and down arrows in the vertical layout", async () => {
    const screen = await renderSplitter([50, 50], { layout: "vertical", style: `${layout}; flex-direction: column` });
    const [handle] = handles(screen.container);
    handle.focus();
    // a step is 5px: 3 steps of 300px are 5%
    await userEvent.keyboard("{ArrowDown}{ArrowDown}{ArrowDown}");
    await expect.element(handle).toHaveAttribute("aria-valuenow", "55");
    await userEvent.keyboard("{ArrowLeft}");
    await expect.element(handle).toHaveAttribute("aria-valuenow", "55");
  });

  it("resizes with the mouse", async () => {
    const screen = await renderSplitter([50, 50]);
    const [handle] = handles(screen.container);
    // drag the gutter (at 50%) to the center of the second panel (at about 75%)
    await userEvent.dragAndDrop(handle.parentElement!, panels(screen.container)[1]);
    await expect.poll(() => Number(handle.getAttribute("aria-valuenow"))).toBeGreaterThan(70);
  });

  it("lets the pt give the handle another name", async () => {
    const screen = await renderSplitter([50, 50], { pt: { gutterHandle: { "aria-label": "Resize the chat" } } });
    await expect.element(screen.getByRole("separator", { name: "Resize the chat" })).toBeInTheDocument();
  });

  it("works with a splitter inside a panel", async () => {
    const screen = await renderKw(
      defineComponent(() => () =>
        h(KwSplitter, { style: layout }, () => [
          h(KwSplitterPanel, () => "Side"),
          h(KwSplitterPanel, () =>
            h(KwSplitter, { layout: "vertical" }, () => [h(KwSplitterPanel, () => "Top"), h(KwSplitterPanel, () => "Bottom")]),
          ),
        ]),
      ),
    );
    expect(handles(screen.container)).toHaveLength(2);
    expect(screen.container.textContent).toBe("SideTopBottom");
  });

  it("has no axe violations", async () => {
    const screen = await renderSplitter([30, 70]);
    await expectNoAxeViolations(screen.container);
  });
});
