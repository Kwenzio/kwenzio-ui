import { describe, expect, it, vi } from "vitest";
import { userEvent } from "vitest/browser";
import { h } from "vue";
import { expectNoAxeViolations } from "../../test/axe";
import { kwRoot, renderKw, type TestProps } from "../../test/render";
import KwStep from "./KwStep.vue";
import KwStepItem from "./KwStepItem.vue";
import KwStepList from "./KwStepList.vue";
import KwStepPanel from "./KwStepPanel.vue";
import KwStepPanels from "./KwStepPanels.vue";
import KwStepper from "./KwStepper.vue";

const steps = ["Account", "Workspace", "Plan"];

// the horizontal KwStepper markup, as a user writes it
const renderStepper = (props: TestProps = {}) =>
  renderKw(KwStepper, { value: "1", ...props }, {
    default: () => [
      h(KwStepList, () => steps.map((name, i) => h(KwStep, { value: String(i + 1) }, () => name))),
      h(KwStepPanels, () =>
        steps.map((name, i) =>
          h(KwStepPanel, { value: String(i + 1) }, {
            default: ({ activateCallback }: { activateCallback: (value: string) => void }) => [
              `${name} form`,
              h("button", { onClick: () => activateCallback(String(i + 2)) }, "Next"),
            ],
          }),
        ),
      ),
    ],
  });

const stepRoots = (root: Element) => [...root.querySelectorAll<HTMLElement>('[data-kw-name="step"]')];

describe("KwStepper", () => {
  // PrimeVue renders the number and the title with no space: the tab name is "1Account"
  it("renders the steps as tabs, with numbers and separators", async () => {
    const screen = await renderStepper();
    const root = kwRoot(screen.container, "stepper");
    expect(kwRoot(root, "step-list").className).toContain("flex");
    const step = stepRoots(root)[0];
    expect(step.getAttribute("aria-current")).toBe("step");
    expect(step.querySelector('[data-kw-section="number"]')?.textContent).toBe("1");
    expect(screen.getByRole("tab", { name: "1Account" }).element().getAttribute("data-kw-section")).toBe("header");
    // the separator gets its styles from the Stepper pt
    const separators = root.querySelectorAll('[data-kw-section="separator"]');
    expect(separators).toHaveLength(2);
    expect(separators[0].className).toContain("bg-kw-border");
  });

  it("moves with a step click and emits update:value", async () => {
    const onUpdate = vi.fn();
    const screen = await renderStepper({ "onUpdate:value": onUpdate });
    await userEvent.click(screen.getByRole("tab", { name: "3Plan" }));
    expect(onUpdate).toHaveBeenLastCalledWith("3");
    await expect.poll(() => screen.getByRole("tabpanel").element().textContent).toContain("Plan form");
  });

  it("moves with the panel callback and marks the step completed", async () => {
    const onUpdate = vi.fn();
    const next = await renderStepper({ "onUpdate:value": onUpdate });
    await userEvent.click(next.getByRole("button", { name: "Next" }));
    expect(onUpdate).toHaveBeenLastCalledWith("2");
    await expect.poll(() => stepRoots(kwRoot(next.container, "stepper"))[0].getAttribute("data-p")).toContain("completed");
  });

  it("disables the other steps when linear", async () => {
    const screen = await renderStepper({ linear: true });
    expect(screen.getByRole("tab", { name: "2Workspace" }).element().hasAttribute("disabled")).toBe(true);
    expect(screen.getByRole("tab", { name: "1Account" }).element().hasAttribute("disabled")).toBe(false);
  });

  it("renders a vertical stepper with step items", async () => {
    const screen = await renderKw(KwStepper, { value: "1" }, {
      default: () =>
        steps.map((name, i) =>
          h(KwStepItem, { value: String(i + 1) }, () => [h(KwStep, () => name), h(KwStepPanel, () => `${name} form`)]),
        ),
    });
    const root = kwRoot(screen.container, "stepper");
    expect(kwRoot(root, "step-item").className).toContain("flex-col");
    expect(stepRoots(root)[0].getAttribute("data-p")).toContain("vertical");
    expect(screen.getByRole("tabpanel").element().textContent).toContain("Account form");
  });

  it("shows the focus ring on the step button", async () => {
    const screen = await renderStepper();
    await userEvent.tab();
    const step = stepRoots(kwRoot(screen.container, "stepper"))[0];
    await expect.poll(() => step.contains(document.activeElement)).toBe(true);
    expect((document.activeElement as HTMLElement).className).toContain("focus-visible:outline-kw-focus");
  });

  it("has no axe violations", async () => {
    const screen = await renderStepper();
    // PrimeVue's root is the tablist, and the panels are inside it
    await expectNoAxeViolations(kwRoot(screen.container, "stepper"), ["aria-required-children"]);
  });
});
