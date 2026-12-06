import { Link } from "expo-router";
import { View } from "react-native";

import { Button, Text, Wordmark } from "@/components/ui";

export default function Index() {
  return (
    <View className="flex-1 justify-center gap-6 bg-canvas px-5">
      <Wordmark />
      <Text variant="body" tone="muted">
        Find unforgettable stays for every kind of trip.
      </Text>
      <Link href="/design-system" asChild>
        <Button title="Open design system" />
      </Link>
    </View>
  );
}
