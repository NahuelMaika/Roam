import type { LucideIcon } from "lucide-react-native";
import { Pressable, type PressableProps } from "react-native";

import { cn } from "@/utils/cn";

import { Icon } from "./icon";
import { Text } from "./text";

const variants = {
  /** Search refinements ("Under $300", "Pet Friendly"): lavender when selected. */
  filter: { base: "h-12 px-6", selected: "bg-secondary border-secondary", text: "label" },
  /** Stay categories ("Cabins", "Beach"): yellow when selected, optional icon. */
  category: { base: "h-11 px-4", selected: "bg-primary border-primary", text: "caption" },
} as const;

export type ChipProps = Omit<PressableProps, "children" | "style"> & {
  label: string;
  variant?: keyof typeof variants;
  icon?: LucideIcon;
  selected?: boolean;
  /** Layout only. */
  className?: string;
};

export function Chip({
  label,
  variant = "filter",
  icon,
  selected = false,
  disabled = false,
  className,
  ...props
}: ChipProps) {
  const v = variants[variant];
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ selected, disabled: !!disabled }}
      disabled={disabled}
      className={cn(
        "flex-row items-center justify-center gap-2 rounded-full border active:opacity-70",
        v.base,
        selected ? v.selected : "border-border bg-surface",
        disabled && "opacity-40",
        className,
      )}
      {...props}
    >
      {icon ? <Icon icon={icon} size="md" className={selected ? "text-on-primary" : "text-ink"} /> : null}
      <Text variant={v.text} tone={selected ? "on-primary" : "ink"} numberOfLines={1}>
        {label}
      </Text>
    </Pressable>
  );
}
