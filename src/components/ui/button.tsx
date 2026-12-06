import type { ReactNode } from "react";
import { ActivityIndicator, Pressable, type PressableProps, View } from "react-native";

import { cn } from "@/utils/cn";

import { Text } from "./text";

const variants = {
  primary: { container: "bg-primary", text: "on-primary", spinner: "text-on-primary" },
  secondary: { container: "bg-surface border border-border", text: "ink", spinner: "text-ink" },
} as const;

const sizes = {
  md: "h-12 px-5",
  lg: "h-14 px-6",
} as const;

export type ButtonProps = Omit<PressableProps, "children" | "style"> & {
  title: string;
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  /** Element before the label, e.g. a brand mark. */
  leading?: ReactNode;
  /** Element pinned to the trailing edge, e.g. an arrow icon. */
  trailing?: ReactNode;
  loading?: boolean;
  /** Layout only (margins, width, flex). */
  className?: string;
};

export function Button({
  title,
  variant = "primary",
  size = "lg",
  leading,
  trailing,
  loading = false,
  disabled = false,
  className,
  ...props
}: ButtonProps) {
  const v = variants[variant];
  const inactive = disabled || loading;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={title}
      accessibilityState={{ disabled: inactive, busy: loading }}
      disabled={inactive}
      className={cn(
        "flex-row items-center justify-center gap-3 rounded-full active:opacity-80",
        v.container,
        sizes[size],
        disabled && "opacity-40",
        className,
      )}
      {...props}
    >
      {loading ? (
        <ActivityIndicator className={v.spinner} />
      ) : (
        <>
          {leading}
          <Text variant="button" tone={v.text} numberOfLines={1}>
            {title}
          </Text>
          {trailing ? <View className="absolute right-6">{trailing}</View> : null}
        </>
      )}
    </Pressable>
  );
}
