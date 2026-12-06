import { Switch, type SwitchProps } from "react-native";

export type ToggleProps = Omit<SwitchProps, "trackColor" | "thumbColor" | "ios_backgroundColor" | "style"> & {
  /** Required: a switch needs a name for screen readers. */
  accessibilityLabel: string;
};

/** Native switch in Roam colors. Native styling stays; only the colors are themed. */
export function Toggle(props: ToggleProps) {
  return <Switch className="track-on-primary track-off-border thumb-white" {...props} />;
}
