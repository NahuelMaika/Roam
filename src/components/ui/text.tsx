import { Text as RNText, type TextProps as RNTextProps } from "react-native";

import { cn } from "@/utils/cn";

const variants = {
  "display-lg": "font-sans-extrabold text-display-lg",
  display: "font-sans-extrabold text-display",
  heading: "font-sans-bold text-heading",
  title: "font-sans-bold text-title",
  body: "font-sans-regular text-body",
  label: "font-sans-medium text-label",
  "label-strong": "font-sans-semibold text-label",
  caption: "font-sans-medium text-caption",
  button: "font-sans-semibold text-button",
} as const;

const tones = {
  ink: "text-ink",
  muted: "text-ink-muted",
  subtle: "text-ink-subtle",
  primary: "text-primary",
  "on-primary": "text-on-primary",
  "on-inverse": "text-on-inverse",
  "secondary-strong": "text-secondary-strong",
  success: "text-success",
  danger: "text-danger",
  info: "text-info",
} as const;

export type TextVariant = keyof typeof variants;
export type TextTone = keyof typeof tones;

export type TextProps = RNTextProps & {
  variant?: TextVariant;
  tone?: TextTone;
  /** Layout only (margins, alignment, flex). Never size, weight, or color. */
  className?: string;
};

export function Text({ variant = "body", tone = "ink", className, ...props }: TextProps) {
  return <RNText className={cn(variants[variant], tones[tone], className)} {...props} />;
}
