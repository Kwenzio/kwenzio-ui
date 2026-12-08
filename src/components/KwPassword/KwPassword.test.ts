import { describe, expect, it } from "vitest";
import { userEvent } from "vitest/browser";
import { h, ref } from "vue";
import { render } from "vitest-browser-vue";
import { KwenzioUI } from "../../config";
import { expectNoAxeViolations } from "../../test/axe";
import { kwRoot, kwSection, renderKw } from "../../test/render";
import KwPassword from "./KwPassword.vue";

const overlay = () => document.querySelector<HTMLElement>('[data-kw-section="overlay"]');

describe("KwPassword", () => {
  it("updates v-model as the user types, in a password input with the field styles", async () => {
    const value = ref("");
    const screen = await render(
      { setup: () => () => h(KwPassword, { "aria-label": "Password", feedback: false, modelValue: value.value, "onUpdate:modelValue": (v: string) => (value.value = v) }) },
      { global: { plugins: [KwenzioUI] } },
    );
    const input = kwRoot(screen.container, "input-text");
    expect(input.getAttribute("type")).toBe("password");
    expect(input.className).toContain("border-kw-border-strong");
    await userEvent.type(input, "secret");
    expect(value.value).toBe("secret");
  });

  it("makes the toggle a named button that the keyboard can press, and keeps the focus", async () => {
    const screen = await renderKw(KwPassword, { "aria-label": "Password", feedback: false, toggleMask: true, modelValue: "secret" });
    const root = kwRoot(screen.container, "password");
    const input = kwRoot(screen.container, "input-text");
    await userEvent.tab();
    await userEvent.tab();
    const toggle = screen.getByRole("button", { name: "Show password" });
    await expect.element(toggle).toHaveFocus();
    expect(toggle.element().getAttribute("aria-pressed")).toBe("false");
    expect(toggle.element().getAttribute("class")).toContain("lucide-eye");
    expect(toggle.element().getAttribute("class")).toContain("focus-visible:outline-kw-focus");
    await userEvent.keyboard("{Enter}");
    expect(input.getAttribute("type")).toBe("text");
    // PrimeVue swaps the icon: the new one gets the focus
    await expect.poll(() => document.activeElement?.getAttribute("data-kw-section")).toBe("maskIcon");
    expect(kwSection(root, "maskIcon")?.getAttribute("aria-pressed")).toBe("true");
    expect(kwSection(root, "maskIcon")?.getAttribute("class")).toContain("lucide-eye-off");
    await userEvent.keyboard(" ");
    expect(input.getAttribute("type")).toBe("password");
  });

  it("takes the toggle name from the PrimeVue locale", async () => {
    const screen = await renderKw(KwPassword, { "aria-label": "Password", feedback: false, toggleMask: true }, {}, {
      primevue: { locale: { aria: { showPassword: "Passwort anzeigen" } } } as never,
    });
    await expect.element(screen.getByRole("button", { name: "Passwort anzeigen" })).toBeVisible();
  });

  it("takes the toggle name from the global pt", async () => {
    const screen = await renderKw(KwPassword, { "aria-label": "Password", feedback: false, toggleMask: true }, {}, {
      pt: { password: { unmaskIcon: { "aria-label": "Passwort anzeigen" } } },
    });
    await expect.element(screen.getByRole("button", { name: "Passwort anzeigen" })).toBeVisible();
  });

  it("uses PrimeVue's icon class or the user's slot instead of the Lucide icon", async () => {
    const screen = await renderKw(KwPassword, { "aria-label": "A", feedback: false, toggleMask: true, unmaskIcon: "my-eye" });
    expect(screen.container.querySelector("i.my-eye")?.getAttribute("role")).toBe("button");
    screen.unmount();
    const slotted = await renderKw(KwPassword, { "aria-label": "B", feedback: false, toggleMask: true }, {
      unmaskicon: ({ toggleCallback }) => h("button", { type: "button", class: "my-toggle", onClick: toggleCallback }, "Show"),
    });
    expect(slotted.container.querySelector(".my-toggle")).not.toBeNull();
    expect(slotted.container.querySelector(".lucide")).toBeNull();
  });

  it("shows the strength in the overlay", async () => {
    const screen = await renderKw(KwPassword, { "aria-label": "Password" });
    await userEvent.type(kwRoot(screen.container, "input-text"), "abc");
    await expect.poll(overlay).not.toBeNull();
    const bar = overlay()!.querySelector<HTMLElement>('[data-kw-section="meterLabel"]')!;
    expect(bar.getAttribute("data-p")).toContain("weak");
    expect(bar.className).toContain("data-[p~=weak]:bg-kw-error");
    expect(overlay()!.querySelector('[data-kw-section="meterText"]')?.textContent).toBe("Weak");
  });

  it("has no axe violations", async () => {
    const screen = await renderKw(KwPassword, { "aria-label": "Password", feedback: false, toggleMask: true, showClear: true, modelValue: "secret" });
    // PrimeVue puts aria-expanded and aria-haspopup on the input. A textbox does not permit them
    await expectNoAxeViolations(screen.container, ["aria-allowed-attr"]);
  });
});
