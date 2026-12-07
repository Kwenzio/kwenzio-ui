import { describe, expect, it } from "vitest";
import { userEvent } from "vitest/browser";
import { h, ref } from "vue";
import { render } from "vitest-browser-vue";
import { KwenzioUI } from "../../config";
import { expectNoAxeViolations } from "../../test/axe";
import { kwRoot, renderKw } from "../../test/render";
import KwSelectButton from "./KwSelectButton.vue";

const options = ["Monthly", "Yearly"];

describe("KwSelectButton", () => {
  it("selects an option with the keyboard", async () => {
    const value = ref("Monthly");
    const screen = await render(
      { setup: () => () => h(KwSelectButton, { options, "aria-labelledby": "x", modelValue: value.value, "onUpdate:modelValue": (v: string) => (value.value = v) }) },
      { global: { plugins: [KwenzioUI] } },
    );
    await userEvent.tab();
    await userEvent.tab();
    const yearly = screen.getByRole("button", { name: "Yearly" });
    await expect.element(yearly).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    expect(value.value).toBe("Yearly");
    await expect.element(yearly).toHaveAttribute("aria-pressed", "true");
  });

  it("renders each option as a KwToggleButton", async () => {
    const screen = await renderKw(KwSelectButton, { options, modelValue: "Monthly" });
    const root = kwRoot(screen.container, "select-button");
    expect(root.getAttribute("role")).toBe("group");
    const buttons = root.querySelectorAll('[data-kw-name="toggle-button"]');
    expect(buttons).toHaveLength(2);
    expect(buttons[0].className).toContain("bg-kw-primary");
  });

  it("forwards the option slot", async () => {
    const screen = await renderKw(KwSelectButton, { options }, { option: ({ option }) => h("em", String(option)) });
    expect(screen.container.querySelectorAll("em")).toHaveLength(2);
  });

  it("gives each option the focus ring of KwToggleButton, above its neighbor", async () => {
    const screen = await renderKw(KwSelectButton, { options, "aria-label": "Billing" });
    await userEvent.tab();
    const monthly = screen.getByRole("button", { name: "Monthly" });
    await expect.element(monthly).toHaveFocus();
    expect(monthly.element().className).toContain("focus-visible:outline-kw-focus");
    expect(kwRoot(screen.container, "select-button").className).toContain("[&>button:focus-visible]:z-1");
  });

  it("has no axe violations", async () => {
    const screen = await render(
      { setup: () => () => [h("span", { id: "billing" }, "Billing"), h(KwSelectButton, { options, modelValue: "Yearly", "aria-labelledby": "billing" })] },
      { global: { plugins: [KwenzioUI] } },
    );
    await expectNoAxeViolations(screen.container);
  });
});
