import { render } from "vitest-browser-vue";
import type { Component } from "vue";
import { KwenzioUI, type KwenzioConfig } from "../config";

// the PrimeVue props are not in the Kw props at runtime, but users pass them
export type TestProps = Record<string, unknown>;
export type TestSlots = Record<string, (scope: Record<string, unknown>) => unknown>;

// render a component with the KwenzioUI plugin. Real transitions: the
// overlays bind their listeners in the transition hooks
export function renderKw(
  component: Component,
  props: TestProps = {},
  slots: TestSlots = {},
  config: KwenzioConfig = {},
) {
  return render(component, {
    props,
    slots,
    global: { plugins: [[KwenzioUI, config]], stubs: { transition: false, "transition-group": false } },
  });
}

// the root element of a Kw component, found by its data-kw-name hook
export const kwRoot = (container: Element, name: string) =>
  container.querySelector<HTMLElement>(`[data-kw-name="${name}"]`)!;

// the element of one pt section inside a root
export const kwSection = (root: Element, section: string) =>
  root.querySelector<HTMLElement>(`[data-kw-section="${section}"]`);
