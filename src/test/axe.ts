import axe from "axe-core";
import { expect } from "vitest";

// run axe on a rendered component. Fails with the rule ids and their help text.
// `skip`: rule ids to leave out. Each call that skips a rule must say why
export async function expectNoAxeViolations(el: Element, skip: string[] = []): Promise<void> {
  const rules = Object.fromEntries(skip.map((id) => [id, { enabled: false }]));
  const { violations } = await axe.run(el, { rules });
  expect(violations.map((v) => `${v.id}: ${v.help} (${v.nodes.length})`)).toEqual([]);
}
