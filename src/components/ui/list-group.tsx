import { ChevronRight, type LucideIcon } from "lucide-react-native";
import { Children, Fragment, type ReactNode } from "react";
import { Pressable, View } from "react-native";

import { cn } from "@/utils/cn";

import { Icon } from "./icon";
import { Text } from "./text";

/** Groups rows on one surface with hairline dividers between them. */
export function ListGroup({ children, className }: { children: ReactNode; className?: string }) {
  const rows = Children.toArray(children);
  return (
    <View className={cn("overflow-hidden rounded-lg bg-surface", className)}>
      {rows.map((row, index) => (
        <Fragment key={index}>
          {index > 0 ? <View className="ml-14 h-px bg-border" /> : null}
          {row}
        </Fragment>
      ))}
    </View>
  );
}

export type ProfileRowProps = {
  icon: LucideIcon;
  label: string;
  onPress?: () => void;
};

export function ProfileRow({ icon, label, onPress }: ProfileRowProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      className="min-h-14 flex-row items-center gap-4 px-4 py-3 active:bg-field"
    >
      <Icon icon={icon} size="lg" />
      <Text variant="label" className="flex-1">
        {label}
      </Text>
      <Icon icon={ChevronRight} size="md" className="text-ink-muted" />
    </Pressable>
  );
}
