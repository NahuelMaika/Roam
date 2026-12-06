import { ChevronRight, type LucideIcon } from "lucide-react-native";
import { Pressable, View } from "react-native";

import { cn } from "@/utils/cn";

import { Icon } from "./icon";
import { Text } from "./text";

export type PolicyCardProps = {
  icon: LucideIcon;
  title: string;
  description: string;
  onPress?: () => void;
  /** Layout only. */
  className?: string;
};

export function PolicyCard({ icon, title, description, onPress, className }: PolicyCardProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${title}. ${description}`}
      onPress={onPress}
      className={cn("flex-row items-center gap-4 rounded-lg bg-secondary-soft p-3 active:opacity-80", className)}
    >
      <View className="size-14 items-center justify-center rounded-md bg-secondary">
        <Icon icon={icon} size="lg" className="text-secondary-strong" />
      </View>
      <View className="flex-1 gap-0.5">
        <Text variant="label-strong" numberOfLines={1}>
          {title}
        </Text>
        <Text variant="caption" tone="muted" numberOfLines={2}>
          {description}
        </Text>
      </View>
      <Icon icon={ChevronRight} size="lg" className="text-secondary-strong" />
    </Pressable>
  );
}
