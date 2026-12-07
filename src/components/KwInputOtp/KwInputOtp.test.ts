import { describe, expect, it } from "vitest";
import { userEvent } from "vitest/browser";
import { h, ref } from "vue";
import { render } from "vitest-browser-vue";
import { KwenzioUI } from "../../config";
import { expectNoAxeViolations } from "../../test/axe";
import { kwRoot, renderKw } from "../../test/render";
import KwInputOtp from "./KwInputOtp.vue";

describe("KwInputOtp", () => {
  it("moves to the next input as the user types", async () => {
    const value = ref("");
    const screen = await render(
      { setup: () => () => h(KwInputOtp, { modelValue: value.value, "onUpdate:modelValue": (v: string) => (value.value = v) }) },
      { global: { plugins: [KwenzioUI] } },
    );
    const inputs = screen.container.querySelectorAll("input");
    expect(inputs).toHaveLength(4);
    await userEvent.click(inputs[0]);
    await userEvent.keyboard("12");
    expect(value.value).toBe("12");
    expect(document.activeElement).toBe(inputs[2]);
  });

  it("gives each input the KwInputText styles, narrow and centered", async () => {
    const screen = await renderKw(KwInputOtp, {});
    const input = kwRoot(screen.container, "input-text");
    expect(input.className).toContain("border-kw-border-strong");
    expect(input.className).toContain("w-[2.5em]");
    expect(input.className).toContain("text-center");
  });

  it("is a named group of numbered inputs, also after the length changes", async () => {
    const length = ref(4);
    const screen = await render(
      { setup: () => () => h(KwInputOtp, { "aria-label": "Verification code", length: length.value }) },
      { global: { plugins: [KwenzioUI] } },
    );
    const group = screen.getByRole("group", { name: "Verification code" });
    await expect.element(group.getByRole("textbox", { name: "1", exact: true })).toBeInTheDocument();
    await expect.element(group.getByRole("textbox", { name: "4", exact: true })).toBeInTheDocument();
    length.value = 6;
    await expect.element(group.getByRole("textbox", { name: "6", exact: true })).toBeInTheDocument();
  });

  it("gives each input the focus ring of KwInputText", async () => {
    const screen = await renderKw(KwInputOtp, {});
    await userEvent.tab();
    const inputs = screen.container.querySelectorAll("input");
    expect(document.activeElement).toBe(inputs[0]);
    for (const input of inputs) expect(input.className).toContain("focus-visible:outline-kw-focus");
  });

  it("has no axe violations", async () => {
    const screen = await renderKw(KwInputOtp, { "aria-label": "Verification code", modelValue: "12" });
    await expectNoAxeViolations(screen.container);
  });
});
