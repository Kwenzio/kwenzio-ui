import { describe, expect, it } from "vitest";
import { userEvent } from "vitest/browser";
import { h, ref } from "vue";
import { render } from "vitest-browser-vue";
import { KwenzioUI } from "../../config";
import { expectNoAxeViolations } from "../../test/axe";
import { kwRoot, kwSection, renderKw } from "../../test/render";
import KwRating from "./KwRating.vue";

const options = (root: Element) => [...root.querySelectorAll<HTMLElement>('[data-kw-section="option"]')];

describe("KwRating", () => {
  it("changes v-model with a click and with the arrow keys", async () => {
    const value = ref(2);
    const screen = await render(
      { setup: () => () => h(KwRating, { modelValue: value.value, "onUpdate:modelValue": (v: number) => (value.value = v) }) },
      { global: { plugins: [KwenzioUI] } },
    );
    const root = kwRoot(screen.container, "rating");
    await userEvent.click(options(root)[3]);
    expect(value.value).toBe(4);
    await userEvent.keyboard("{ArrowLeft}");
    expect(value.value).toBe(3);
  });

  it("marks the active stars, and uses Lucide's star", async () => {
    const screen = await renderKw(KwRating, { modelValue: 3 });
    const root = kwRoot(screen.container, "rating");
    expect(options(root).map((o) => o.getAttribute("data-p")?.includes("active"))).toEqual([true, true, true, false, false]);
    expect(kwSection(root, "onIcon")?.classList).toContain("lucide-star");
    expect(kwSection(root, "offIcon")?.classList).toContain("lucide-star");
  });

  it("uses the user's slot or PrimeVue's icon class instead of the Lucide star", async () => {
    const screen = await renderKw(KwRating, { modelValue: 2, onIcon: "my-on" }, { officon: () => h("i", { class: "my-off" }) });
    expect(screen.container.querySelector(".my-on")).not.toBeNull();
    expect(screen.container.querySelector("i.my-off")).not.toBeNull();
    expect(screen.container.querySelector(".lucide")).toBeNull();
  });

  it("shows the focus ring on the option of the focused radio input", async () => {
    const screen = await renderKw(KwRating, { modelValue: 1 });
    await userEvent.tab();
    const root = kwRoot(screen.container, "rating");
    expect(root.contains(document.activeElement)).toBe(true);
    expect(options(root)[0].className).toContain("has-[:focus-visible]:outline-kw-focus");
  });

  it("does not change when readonly", async () => {
    const value = ref(2);
    const screen = await render(
      { setup: () => () => h(KwRating, { readonly: true, modelValue: value.value, "onUpdate:modelValue": (v: number) => (value.value = v) }) },
      { global: { plugins: [KwenzioUI] } },
    );
    await userEvent.click(options(kwRoot(screen.container, "rating"))[4]);
    expect(value.value).toBe(2);
  });

  it("puts the user's role and name on the root", async () => {
    const screen = await renderKw(KwRating, { modelValue: 3, role: "radiogroup", "aria-label": "Your rating" });
    await expect.element(screen.getByRole("radiogroup", { name: "Your rating" })).toBeVisible();
    await expect.element(screen.getByRole("radio", { name: "3 stars" })).toBeChecked();
  });

  it("has no axe violations", async () => {
    const screen = await renderKw(KwRating, { modelValue: 3, role: "radiogroup", "aria-label": "Your rating" });
    await expectNoAxeViolations(screen.container);
  });
});
