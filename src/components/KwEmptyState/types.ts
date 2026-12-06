import type { PassThrough, PTContext } from "../../utils/pt";

export interface KwEmptyStateProps {
  /** The main message. */
  title?: string;
  /** The text below the title. The `description` slot replaces it. */
  description?: string;
  /** The heading element for the title: 2 is `<h2>`, 6 is `<h6>`. Default: 2. */
  headingLevel?: 2 | 3 | 4 | 5 | 6;
  /** Local Pass Through options. They add to the global options. */
  pt?: KwEmptyStatePassThrough;
}

/** The elements that `pt` can style. */
export type KwEmptyStateSection =
  | "root"
  | "icon"
  | "title"
  | "description"
  | "actions";

/** What a function-form `pt` section gets. There is no internal state. */
export type KwEmptyStateContext = PTContext<KwEmptyStateProps>;

export type KwEmptyStatePassThrough = PassThrough<
  KwEmptyStateSection,
  KwEmptyStateContext
>;

// register the component in the global PT configuration
declare module "../../config" {
  interface KwenzioGlobalPT {
    emptyState?: KwEmptyStatePassThrough;
  }
}
