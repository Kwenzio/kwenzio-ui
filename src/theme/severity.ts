// PrimeVue's severity names, shared by the presets. Internal, not public API
export type Severity =
  | "primary"
  | "secondary"
  | "success"
  | "info"
  | "warn"
  | "danger"
  | "help"
  | "contrast";

const severities: readonly string[] = [
  "primary",
  "secondary",
  "success",
  "info",
  "warn",
  "danger",
  "help",
  "contrast",
];

// no severity, or an unknown one: primary. Message calls danger "error"
export const toSeverity = (value: string | null | undefined): Severity =>
  value === "error"
    ? "danger"
    : typeof value === "string" && severities.includes(value)
      ? (value as Severity)
      : "primary";

// full class strings per severity: Tailwind reads them as text
export const severityFill: Record<Severity, string> = {
  primary: "border-kw-primary bg-kw-primary text-kw-on-primary",
  secondary: "border-kw-border-strong bg-kw-surface text-kw-fg",
  success: "border-kw-success bg-kw-success text-kw-on-status",
  info: "border-kw-info bg-kw-info text-kw-on-status",
  warn: "border-kw-warning bg-kw-warning text-kw-on-status",
  danger: "border-kw-error bg-kw-error text-kw-on-status",
  help: "border-kw-accent bg-kw-accent text-kw-on-status",
  contrast: "border-kw-fg bg-kw-fg text-kw-bg",
};

export const severityFillHover: Record<Severity, string> = {
  primary: "hover:border-kw-primary-hover hover:bg-kw-primary-hover",
  secondary: "hover:bg-kw-border",
  success: "hover:border-kw-success/85 hover:bg-kw-success/85",
  info: "hover:border-kw-info/85 hover:bg-kw-info/85",
  warn: "hover:border-kw-warning/85 hover:bg-kw-warning/85",
  danger: "hover:border-kw-error/85 hover:bg-kw-error/85",
  help: "hover:border-kw-accent/85 hover:bg-kw-accent/85",
  contrast: "hover:border-kw-fg/85 hover:bg-kw-fg/85",
};

export const severityBorder: Record<Severity, string> = {
  primary: "border-kw-primary",
  secondary: "border-kw-border-strong",
  success: "border-kw-success",
  info: "border-kw-info",
  warn: "border-kw-warning",
  danger: "border-kw-error",
  help: "border-kw-accent",
  contrast: "border-kw-fg",
};

export const severityText: Record<Severity, string> = {
  primary: "text-kw-primary",
  secondary: "text-kw-fg",
  success: "text-kw-success",
  info: "text-kw-info",
  warn: "text-kw-warning",
  danger: "text-kw-error",
  help: "text-kw-accent",
  contrast: "text-kw-fg",
};
