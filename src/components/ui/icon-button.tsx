import type { LucideIcon } from "lucide-react-native";
import { Pressable, type PressableProps } from "react-native";

import { cn } from "@/utils/cn";

import { Icon } from "./icon";

const sizes = {
  sm: { container: "size-9", icon: "sm" },
  md: { container: "size-14", icon: "lg" },
} as const;

const variants = {
  field: "bg-field",
  surface: "bg-surface shadow-card",
} as const;

export type IconButtonProps = Omit<PressableProps, "children" | "style"> & {
  icon: LucideIcon;
  /** Required: icon-only controls have no visible text. */
  accessibilityLabel: string;
  size?: keyof typeof sizes;
  variant?: keyof typeof variants;
  /** Filled icon in primary, e.g. a saved favorite. */
  selected?: boolean;
  /** Layout only. */
  className?: string;
};

export function IconButton({
  icon,
  size = "md",
  variant = "field",
  selected = false,
  disabled = false,
  className,
  ...props
}: IconButtonProps) {
  const s = sizes[size];
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: !!disabled, selected }}
      disabled={disabled}
      className={cn(
        "items-center justify-center rounded-full active:opacity-70",
        variants[variant],
        s.container,
        disabled && "opacity-40",
        className,
      )}
      {...props}
    >
      <Icon icon={icon} size={s.icon} className={selected ? "text-primary fill-primary" : "text-ink"} />
    </Pressable>
  );
}
