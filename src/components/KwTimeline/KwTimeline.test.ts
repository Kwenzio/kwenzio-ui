import { describe, expect, it } from "vitest";
import { h } from "vue";
import { expectNoAxeViolations } from "../../test/axe";
import { kwRoot, renderKw } from "../../test/render";
import KwTimeline from "./KwTimeline.vue";

const value = ["Ordered", "Shipped", "Delivered"];
const content = { content: ({ item }: Record<string, unknown>) => h("span", String(item)) };
const sections = (root: Element, name: string) => [...root.querySelectorAll<HTMLElement>(`[data-kw-section="${name}"]`)];

describe("KwTimeline", () => {
  it("renders an ordered list of events, with a connector between 2 events", async () => {
    const screen = await renderKw(KwTimeline, { value }, content);
    const root = kwRoot(screen.container, "timeline");
    expect(root.tagName).toBe("OL");
    expect(screen.getByRole("listitem").all()).toHaveLength(3);
    expect(sections(root, "eventMarker")).toHaveLength(3);
    expect(sections(root, "eventConnector")).toHaveLength(2);
    expect(screen.getByText("Shipped").element()).toBeTruthy();
  });

  it("puts every second event in reverse with align alternate", async () => {
    const screen = await renderKw(KwTimeline, { value, align: "alternate" }, content);
    const events = sections(kwRoot(screen.container, "timeline"), "event");
    expect(events[0].className).toContain("flex-row");
    expect(events[0].className).not.toContain("flex-row-reverse");
    expect(events[1].className).toContain("flex-row-reverse");
  });

  it("uses a column for each event in the horizontal layout", async () => {
    const screen = await renderKw(KwTimeline, { value, layout: "horizontal", align: "top" }, content);
    const root = kwRoot(screen.container, "timeline");
    expect(root.className).toContain("flex-row");
    expect(sections(root, "event")[0].className).toContain("flex-col");
    expect(sections(root, "eventConnector")[0].className).toContain("h-0.5");
  });

  it("has no axe violations", async () => {
    const screen = await renderKw(KwTimeline, { value }, content);
    await expectNoAxeViolations(kwRoot(screen.container, "timeline"));
  });
});
