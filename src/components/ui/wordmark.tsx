import { Text } from "./text";

/** PLACEHOLDER: text rendering of the "roam" logo until the real asset is in assets/. */
export function Wordmark({ className }: { className?: string }) {
  return (
    <Text variant="display-lg" accessibilityRole="header" className={className}>
      roam
    </Text>
  );
}
