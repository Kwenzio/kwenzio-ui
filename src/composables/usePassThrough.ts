import { useKwenzioConfig, type KwenzioComponentName } from "../config";
import { kwenzioPT } from "../theme/kwenzio";
import { mergeSection, type PassThrough, type PTAttrs } from "../utils/pt";

const toKebab = (name: string) =>
  name.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);

/**
 * Connects a component to the PT system.
 *
 * Returns `ptm(section, internalAttrs?)` for use in the template. Call it in
 * the template (not once in setup) so function-form PT sees current state on
 * every render. That's also why `local` and `context` are getters.
 *
 * Every section gets `data-kw-section`; the root also gets `data-kw-name`.
 * These are stable, documented hooks for plain-CSS users: public API.
 *
 * @param name    Key in the global PT config, e.g. "emptyState".
 * @param local   Getter for the component's `pt` prop.
 * @param context Getter for the `{ props, state }` passed to function-form PT.
 */
export function usePassThrough<Section extends string, Ctx>(
  name: KwenzioComponentName,
  local: () => PassThrough<Section, Ctx> | undefined,
  context: () => Ctx,
) {
  const config = useKwenzioConfig();
  const dataName = toKebab(name);

  function ptm(section: Section, internal?: PTAttrs): PTAttrs {
    // `unstyled: true` removes the Kwenzio preset, not the user's own PT
    const preset = config.unstyled
      ? undefined
      : (kwenzioPT[name] as PassThrough<Section, Ctx> | undefined);
    const global = config.pt?.[name] as PassThrough<Section, Ctx> | undefined;
    const hooks: PTAttrs = { "data-kw-section": section };
    if (section === "root") hooks["data-kw-name"] = dataName;

    return mergeSection(
      { ...hooks, ...internal },
      [preset?.[section], global?.[section], local()?.[section]],
      context(),
    );
  }

  return { ptm };
}
