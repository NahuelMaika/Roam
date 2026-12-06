import type { LucideIcon } from "lucide-react-native";
import { Pressable, View } from "react-native";

import { cn } from "@/utils/cn";

import { Icon } from "./icon";
import { Text } from "./text";

export type SegmentedOption<T extends string> = { value: T; label: string; icon?: LucideIcon };

export type SegmentedControlProps<T extends string> = {
  options: SegmentedOption<T>[];
  value: T;
  onChange: (value: T) => void;
  /** Layout only. */
  className?: string;
};

export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  className,
}: SegmentedControlProps<T>) {
  return (
    <View accessibilityRole="tablist" className={cn("h-12 flex-row rounded-full bg-field p-1", className)}>
      {options.map((option) => {
        const selected = option.value === value;
        return (
          <Pressable
            key={option.value}
            accessibilityRole="tab"
            accessibilityLabel={option.label}
            accessibilityState={{ selected }}
            onPress={() => onChange(option.value)}
            className={cn(
              "flex-1 flex-row items-center justify-center gap-2 rounded-full active:opacity-70",
              selected && "bg-inverse",
            )}
          >
            {option.icon ? (
              <Icon icon={option.icon} size="md" className={selected ? "text-on-inverse" : "text-ink"} />
            ) : null}
            <Text variant="label" tone={selected ? "on-inverse" : "ink"}>
              {option.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
