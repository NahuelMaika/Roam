import { Minus, Plus } from "lucide-react-native";
import { Pressable, View } from "react-native";

import { cn } from "@/utils/cn";

import { Icon } from "./icon";
import { Text } from "./text";

export type StepperProps = {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  /** What is being counted, e.g. "Guests". Used by screen readers. */
  accessibilityLabel: string;
  /** Layout only. */
  className?: string;
};

export function Stepper({ value, onChange, min = 0, max = Infinity, accessibilityLabel, className }: StepperProps) {
  const canDecrement = value > min;
  const canIncrement = value < max;

  return (
    <View
      accessible
      accessibilityRole="adjustable"
      accessibilityLabel={accessibilityLabel}
      accessibilityValue={{ now: value, min, max: Number.isFinite(max) ? max : undefined }}
      onAccessibilityAction={(e) => {
        if (e.nativeEvent.actionName === "increment" && canIncrement) onChange(value + 1);
        if (e.nativeEvent.actionName === "decrement" && canDecrement) onChange(value - 1);
      }}
      accessibilityActions={[{ name: "increment" }, { name: "decrement" }]}
      className={cn("h-12 flex-row items-center self-start rounded-full border border-border bg-surface px-1", className)}
    >
      <Pressable
        accessibilityElementsHidden
        importantForAccessibility="no"
        disabled={!canDecrement}
        onPress={() => onChange(value - 1)}
        className={cn("size-10 items-center justify-center rounded-full active:bg-field", !canDecrement && "opacity-40")}
      >
        <Icon icon={Minus} />
      </Pressable>
      <Text variant="title" className="min-w-10 text-center">
        {value}
      </Text>
      <Pressable
        accessibilityElementsHidden
        importantForAccessibility="no"
        disabled={!canIncrement}
        onPress={() => onChange(value + 1)}
        className={cn("size-10 items-center justify-center rounded-full active:bg-field", !canIncrement && "opacity-40")}
      >
        <Icon icon={Plus} />
      </Pressable>
    </View>
  );
}
