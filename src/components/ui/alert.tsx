import { CircleAlert, CircleCheck, X } from "lucide-react-native";
import { Pressable, View } from "react-native";

import { cn } from "@/utils/cn";

import { Icon } from "./icon";
import { Text } from "./text";

const tones = {
  success: { container: "bg-success-soft", text: "success", icon: CircleCheck, iconClass: "text-white fill-success", close: "text-success" },
  danger: { container: "bg-danger-soft", text: "danger", icon: CircleAlert, iconClass: "text-white fill-danger", close: "text-danger" },
} as const;

export type AlertProps = {
  message: string;
  tone?: keyof typeof tones;
  onDismiss?: () => void;
  /** Layout only. */
  className?: string;
};

export function Alert({ message, tone = "success", onDismiss, className }: AlertProps) {
  const t = tones[tone];
  return (
    <View
      accessibilityRole="alert"
      accessibilityLiveRegion="polite"
      className={cn("min-h-12 flex-row items-center gap-3 rounded-md px-4 py-3", t.container, className)}
    >
      <Icon icon={t.icon} size="lg" className={t.iconClass} />
      <Text variant="label" tone={t.text} className="flex-1">
        {message}
      </Text>
      {onDismiss ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Dismiss"
          hitSlop={8}
          onPress={onDismiss}
          className="active:opacity-60"
        >
          <Icon icon={X} size="md" className={t.close} />
        </Pressable>
      ) : null}
    </View>
  );
}
