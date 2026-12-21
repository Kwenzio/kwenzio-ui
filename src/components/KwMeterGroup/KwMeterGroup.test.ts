import { describe, expect, it } from "vitest";
import { h } from "vue";
import { expectNoAxeViolations } from "../../test/axe";
import { kwRoot, kwSection, renderKw } from "../../test/render";
import KwMeterGroup from "./KwMeterGroup.vue";

const storage = [
  { label: "Apps", value: 16 },
  { label: "Messages", value: 8 },
  { label: "Media", value: 24 },
  { label: "System", value: 10 },
  { label: "Other", value: 6 },
  { label: "Cache", value: 4 },
];

const sections = (root: Element, section: string) =>
  Array.from(root.querySelectorAll<HTMLElement>(`[data-kw-section="${section}"]`));

describe("KwMeterGroup", () => {
  it("is a meter with a 0 to 100 range and a percent text", async () => {
    const screen = await renderKw(KwMeterGroup, { value: storage, "aria-label": "Storage" });
    const meter = screen.getByRole("meter", { name: "Storage" });
    await expect.element(meter).toHaveAttribute("aria-valuenow", "68");
    await expect.element(meter).toHaveAttribute("aria-valuemin", "0");
    await expect.element(meter).toHaveAttribute("aria-valuemax", "100");
    await expect.element(meter).toHaveAttribute("aria-valuetext", "68%");
  });

  it("keeps the range 0 to 100 when max is not 100", async () => {
    // 112 of 200 is 56%. PrimeVue gives aria-valuemax="200" with aria-valuenow="56"
    const value = [{ label: "Used", value: 72 }, { label: "Reserved", value: 40 }];
    const screen = await renderKw(KwMeterGroup, { value, max: 200, "aria-label": "Disk" });
    const meter = screen.getByRole("meter", { name: "Disk" });
    await expect.element(meter).toHaveAttribute("aria-valuenow", "56");
    await expect.element(meter).toHaveAttribute("aria-valuemax", "100");
    await expect.element(meter).toHaveAttribute("aria-valuetext", "56%");
  });

  it("keeps the user's aria-valuetext", async () => {
    const value = [{ label: "Used", value: 30 }];
    const screen = await renderKw(KwMeterGroup, { value, "aria-label": "Disk", "aria-valuetext": "3 of 10 GB" });
    await expect.element(screen.getByRole("meter")).toHaveAttribute("aria-valuetext", "3 of 10 GB");
  });

  it("gives the meters the chart colors in order, and starts again after 5", async () => {
    const screen = await renderKw(KwMeterGroup, { value: storage, "aria-label": "Storage" });
    const meters = sections(kwRoot(screen.container, "meter-group"), "meter");
    expect(meters).toHaveLength(6);
    const fills = ["bg-kw-chart-1", "bg-kw-chart-2", "bg-kw-chart-3", "bg-kw-chart-4", "bg-kw-chart-5", "bg-kw-chart-1"];
    meters.forEach((meter, index) => expect(meter.classList).toContain(fills[index]));
  });

  it("lets an item's own color win", async () => {
    const value = [{ label: "Paid", value: 60, color: "rgb(1, 2, 3)" }];
    const screen = await renderKw(KwMeterGroup, { value, "aria-label": "Invoices" });
    const root = kwRoot(screen.container, "meter-group");
    expect(getComputedStyle(kwSection(root, "meter")!).backgroundColor).toBe("rgb(1, 2, 3)");
    expect(getComputedStyle(kwSection(root, "labelMarker")!).backgroundColor).toBe("rgb(1, 2, 3)");
  });

  it("lists each item with its percent and a marker", async () => {
    const screen = await renderKw(KwMeterGroup, { value: storage, "aria-label": "Storage" });
    const root = kwRoot(screen.container, "meter-group");
    expect(kwSection(root, "labelList")?.tagName).toBe("OL");
    expect(sections(root, "labelText").map((text) => text.textContent)).toEqual([
      "Apps (16%)",
      "Messages (8%)",
      "Media (24%)",
      "System (10%)",
      "Other (6%)",
      "Cache (4%)",
    ]);
    // the markers get their color from the position of the <li>
    expect(kwSection(root, "labelMarker")?.className).toContain("[li:nth-child(5n+1)>&]:bg-kw-chart-1");
  });

  it("forwards the start and end slots with their scope", async () => {
    const screen = await renderKw(
      KwMeterGroup,
      { value: storage, "aria-label": "Storage" },
      {
        start: (scope) => h("span", { "data-testid": "start" }, `${scope.totalPercent}% used`),
        end: () => h("span", { "data-testid": "end" }, "of 100 GB"),
      },
    );
    await expect.element(screen.getByTestId("start")).toHaveTextContent("68% used");
    await expect.element(screen.getByTestId("end")).toHaveTextContent("of 100 GB");
  });

  it("has no axe violations, horizontal and vertical", async () => {
    const screen = await renderKw(KwMeterGroup, { value: storage, "aria-label": "Storage" });
    await expectNoAxeViolations(screen.container);
    const vertical = await renderKw(KwMeterGroup, { value: storage, orientation: "vertical", "aria-label": "Storage" });
    await expectNoAxeViolations(vertical.container);
  });
});
