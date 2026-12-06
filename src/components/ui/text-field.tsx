import { Eye, EyeOff, type LucideIcon } from "lucide-react-native";
import { type ReactNode, useState } from "react";
import { Pressable, TextInput, type TextInputProps, View } from "react-native";

import { cn } from "@/utils/cn";

import { Icon } from "./icon";
import { Text } from "./text";

export type TextFieldProps = Omit<TextInputProps, "style" | "secureTextEntry"> & {
  leadingIcon?: LucideIcon;
  /** Hidden input with a show/hide toggle. */
  secure?: boolean;
  /** Element at the trailing edge, e.g. a filter action. Ignored when `secure`. */
  trailing?: ReactNode;
  error?: string;
  /** Layout only. */
  className?: string;
};

export function TextField({
  leadingIcon,
  secure = false,
  trailing,
  error,
  editable = true,
  className,
  onFocus,
  onBlur,
  ...props
}: TextFieldProps) {
  const [focused, setFocused] = useState(false);
  const [hidden, setHidden] = useState(true);

  return (
    <View className={cn("gap-1.5", className)}>
      <View
        className={cn(
          "h-14 flex-row items-center gap-3 rounded-lg border-2 px-4",
          error ? "border-danger bg-surface" : focused ? "border-secondary bg-surface" : "border-transparent bg-field",
          !editable && "opacity-40",
        )}
      >
        {leadingIcon ? <Icon icon={leadingIcon} size="lg" /> : null}
        <TextInput
          className="h-full flex-1 font-sans-regular text-body text-ink placeholder:text-ink-subtle"
          secureTextEntry={secure && hidden}
          editable={editable}
          accessibilityState={{ disabled: !editable }}
          onFocus={(e) => {
            setFocused(true);
            onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            onBlur?.(e);
          }}
          {...props}
        />
        {secure ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={hidden ? "Show password" : "Hide password"}
            hitSlop={8}
            onPress={() => setHidden((h) => !h)}
            className="active:opacity-60"
          >
            <Icon icon={hidden ? EyeOff : Eye} size="lg" />
          </Pressable>
        ) : (
          trailing
        )}
      </View>
      {error ? (
        <Text variant="caption" tone="danger" className="px-1">
          {error}
        </Text>
      ) : null}
    </View>
  );
}
