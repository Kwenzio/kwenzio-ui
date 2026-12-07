import { describe, expect, it } from "vitest";
import { userEvent } from "vitest/browser";
import { h, ref } from "vue";
import { render } from "vitest-browser-vue";
import { KwenzioUI } from "../../config";
import { expectNoAxeViolations } from "../../test/axe";
import { kwRoot, kwSection, renderKw } from "../../test/render";
import KwToggleSwitch from "./KwToggleSwitch.vue";

describe("KwToggleSwitch", () => {
  it("is a switch that toggles v-model with Space", async () => {
    const value = ref(false);
    const screen = await render(
      { setup: () => () => h(KwToggleSwitch, { "aria-label": "Alerts", modelValue: value.value, "onUpdate:modelValue": (v: boolean) => (value.value = v) }) },
      { global: { plugins: [KwenzioUI] } },
    );
    await userEvent.tab();
    const input = screen.getByRole("switch", { name: "Alerts" });
    await expect.element(input).toHaveFocus();
    await userEvent.keyboard(" ");
    expect(value.value).toBe(true);
    await expect.element(input).toHaveAttribute("aria-checked", "true");
  });

  it("moves the handle with a logical property, so RTL works", async () => {
    const screen = await renderKw(KwToggleSwitch, { "aria-label": "Alerts", modelValue: true });
    const handle = kwSection(kwRoot(screen.container, "toggle-switch"), "handle");
    expect(handle?.getAttribute("data-p")).toContain("checked");
    expect(handle?.className).toContain("data-[p~=checked]:start-");
  });

  it("forwards the handle slot with the state", async () => {
    const screen = await renderKw(KwToggleSwitch, { "aria-label": "Alerts", modelValue: true }, {
      handle: ({ checked }) => h("span", { class: "my-handle" }, checked ? "on" : "off"),
    });
    expect(screen.container.querySelector(".my-handle")?.textContent).toBe("on");
  });

  it("shows the focus ring on the slider when the input has keyboard focus", async () => {
    const screen = await renderKw(KwToggleSwitch, { "aria-label": "Alerts" });
    await userEvent.tab();
    await expect.element(screen.getByRole("switch", { name: "Alerts" })).toHaveFocus();
    const root = kwRoot(screen.container, "toggle-switch");
    expect(kwSection(root, "input")?.className).toContain("peer");
    expect(kwSection(root, "slider")?.className).toContain("peer-focus-visible:outline-kw-focus");
  });

  it("has no axe violations", async () => {
    const screen = await renderKw(KwToggleSwitch, { "aria-label": "Alerts", invalid: true });
    await expectNoAxeViolations(screen.container);
  });
});
