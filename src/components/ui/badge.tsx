import type { LucideIcon } from "lucide-react-native";
import { View } from "react-native";

import { cn } from "@/utils/cn";

import { Icon } from "./icon";
import { Text } from "./text";

const tones = {
  warning: { container: "bg-warning-soft", text: "ink", icon: "text-ink fill-primary" },
  success: { container: "bg-success-soft", text: "success", icon: "text-success" },
  danger: { container: "bg-danger-soft", text: "danger", icon: "text-danger" },
  info: { container: "bg-info-soft", text: "info", icon: "text-info" },
} as const;

export type BadgeProps = {
  label: string;
  tone?: keyof typeof tones;
  icon?: LucideIcon;
  /** Layout only. */
  className?: string;
};

export function Badge({ label, tone = "info", icon, className }: BadgeProps) {
  const t = tones[tone];
  return (
    <View className={cn("h-10 flex-row items-center gap-2 self-start rounded-full px-4", t.container, className)}>
      {icon ? <Icon icon={icon} size="md" className={t.icon} /> : null}
      <Text variant="label" tone={t.text}>
        {label}
      </Text>
    </View>
  );
}
