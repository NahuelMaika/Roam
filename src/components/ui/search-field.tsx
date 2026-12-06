import { Search, SlidersHorizontal } from "lucide-react-native";
import { Pressable } from "react-native";

import { Icon } from "./icon";
import { TextField, type TextFieldProps } from "./text-field";

export type SearchFieldProps = Omit<TextFieldProps, "leadingIcon" | "secure" | "trailing"> & {
  onFilterPress?: () => void;
};

export function SearchField({ onFilterPress, ...props }: SearchFieldProps) {
  return (
    <TextField
      leadingIcon={Search}
      returnKeyType="search"
      accessibilityRole="search"
      trailing={
        onFilterPress ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Filters"
            hitSlop={8}
            onPress={onFilterPress}
            className="active:opacity-60"
          >
            <Icon icon={SlidersHorizontal} size="lg" />
          </Pressable>
        ) : null
      }
      {...props}
    />
  );
}
