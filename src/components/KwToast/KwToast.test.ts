import { describe, expect, it } from "vitest";
import type { ToastMessageOptions } from "primevue/toast";
import { defineComponent, h, onMounted } from "vue";
import { expectNoAxeViolations } from "../../test/axe";
import { renderKw, type TestProps } from "../../test/render";
import KwToast from "./KwToast.vue";
import { useKwToast } from "./useKwToast";

// a KwToast that shows one message when it mounts
const demo = (message: ToastMessageOptions, props: TestProps = {}) =>
  defineComponent({
    setup() {
      const toast = useKwToast();
      onMounted(() => toast.add(message));
      return () => h(KwToast, props);
    },
  });

const message = () => document.querySelector<HTMLElement>('[data-kw-section="message"]');
const section = (name: string) => message()?.querySelector<HTMLElement>(`[data-kw-section="${name}"]`);

describe("KwToast", () => {
  it("shows the message as an alert with the severity styles and its Lucide icon", async () => {
    await renderKw(demo({ severity: "success", summary: "Saved", detail: "All changes are saved." }));
    await expect.poll(message).not.toBeNull();
    expect(message()?.getAttribute("role")).toBe("alert");
    expect(message()?.className).toContain("border-kw-success");
    expect(section("summary")?.textContent).toBe("Saved");
    const icon = section("messageIcon")!;
    expect(icon.getAttribute("class")).toContain("lucide-circle-check");
    expect(icon.getAttribute("class")).toContain("text-kw-success");
    // the severity helps the slot choose the icon. It is not a DOM attribute
    expect(icon.hasAttribute("severity")).toBe(false);
  });

  it("uses the info icon when the message has no severity", async () => {
    await renderKw(demo({ summary: "Note" }));
    await expect.poll(message).not.toBeNull();
    expect(section("messageIcon")?.getAttribute("class")).toContain("lucide-info");
  });

  it("uses PrimeVue's icon-class prop instead of the Lucide icon", async () => {
    await renderKw(demo({ severity: "error", summary: "Failed" }, { errorIcon: "my-error-icon" }));
    await expect.poll(message).not.toBeNull();
    expect(section("messageIcon")?.tagName).toBe("SPAN");
    expect(section("messageIcon")?.className).toContain("my-error-icon");
  });

  it("removes the message with the close button", async () => {
    await renderKw(demo({ severity: "info", summary: "Hello" }));
    await expect.poll(message).not.toBeNull();
    const close = section("closeButton")!;
    expect(close.getAttribute("aria-label")).toBe("Close");
    expect(section("closeIcon")?.getAttribute("class")).toContain("lucide-x");
    close.click();
    await expect.poll(message).toBeNull();
  });

  it("shows the focus ring on the close button", async () => {
    await renderKw(demo({ severity: "info", summary: "Hello" }));
    await expect.poll(message).not.toBeNull();
    const close = section("closeButton")!;
    close.focus();
    expect(document.activeElement).toBe(close);
    expect(close.className).toContain("focus-visible:outline-kw-focus");
  });

  it("has no axe violations", async () => {
    const screen = await renderKw(demo({ severity: "warn", summary: "Low storage", detail: "Delete old files." }));
    await expect.poll(message).not.toBeNull();
    await expectNoAxeViolations(document.querySelector('[data-kw-name="toast"]')!);
    await expectNoAxeViolations(screen.container);
  });
});
