import { GlassView, isLiquidGlassAvailable } from "expo-glass-effect";
import type { LucideIcon } from "lucide-react-native";
import { styled } from "nativewind";
import { Pressable, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { cn } from "@/utils/cn";

import { Icon } from "./icon";
import { Text } from "./text";

const StyledGlassView = styled(GlassView);

export type GlassTabItem = { key: string; label: string; icon: LucideIcon };

export type GlassTabBarProps = {
  items: GlassTabItem[];
  activeKey: string;
  onSelect: (key: string) => void;
};

/**
 * Presentational floating tab bar. When real tabs exist, a small adapter passed to
 * Expo Router `Tabs` `tabBar` maps route state to `items` / `activeKey` / `onSelect`.
 */
export function GlassTabBar({ items, activeKey, onSelect }: GlassTabBarProps) {
  const insets = useSafeAreaInsets();
  const glass = isLiquidGlassAvailable();
  const bar = "h-20 flex-row items-center justify-between rounded-full px-2 shadow-overlay";

  const content = items.map((item) => {
    const active = item.key === activeKey;
    return (
      <Pressable
        key={item.key}
        accessibilityRole="tab"
        accessibilityLabel={item.label}
        accessibilityState={{ selected: active }}
        onPress={() => onSelect(item.key)}
        className={cn(
          "size-16 items-center justify-center gap-0.5 rounded-full active:opacity-70",
          active && "bg-primary",
        )}
      >
        <Icon icon={item.icon} size="lg" className={active ? "text-on-primary fill-on-primary" : "text-ink"} />
        <Text variant="caption" tone={active ? "on-primary" : "ink"} numberOfLines={1}>
          {item.label}
        </Text>
      </Pressable>
    );
  });

  return (
    // Bottom offset follows the device's safe area, so it cannot be a static token.
    <View className="absolute inset-x-5" style={{ bottom: Math.max(insets.bottom, 12) }}>
      {glass ? (
        <StyledGlassView glassEffectStyle="regular" className={bar}>
          {content}
        </StyledGlassView>
      ) : (
        <View className={cn(bar, "border border-border bg-glass")}>{content}</View>
      )}
    </View>
  );
}
