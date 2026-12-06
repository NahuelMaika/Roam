import { Image } from "expo-image";
import { Heart, type LucideIcon, MapPin, Star } from "lucide-react-native";
import { styled } from "nativewind";
import { Pressable, View } from "react-native";

import { cn } from "@/utils/cn";

import { Icon } from "./icon";
import { IconButton } from "./icon-button";
import { Text } from "./text";

const StyledImage = styled(Image);

export type ListingAmenity = { label: string; icon: LucideIcon };

export type ListingCardProps = {
  imageUrl: string;
  title: string;
  location: string;
  rating: number;
  reviewCount: number;
  /** Only the first two are shown. */
  amenities?: ListingAmenity[];
  /** Nightly price in whole dollars. */
  price: number;
  isFavorite?: boolean;
  onPress?: () => void;
  onFavoritePress?: () => void;
  /** Layout only. */
  className?: string;
};

export function ListingCard({
  imageUrl,
  title,
  location,
  rating,
  reviewCount,
  amenities = [],
  price,
  isFavorite = false,
  onPress,
  onFavoritePress,
  className,
}: ListingCardProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${title}, ${location}, rated ${rating.toFixed(1)}, $${price} per night`}
      onPress={onPress}
      className={cn("flex-row gap-4 rounded-2xl bg-surface p-2 shadow-card active:opacity-90", className)}
    >
      <View>
        <StyledImage
          source={{ uri: imageUrl }}
          contentFit="cover"
          transition={200}
          accessibilityIgnoresInvertColors
          className="h-40 w-40 rounded-xl"
        />
        {onFavoritePress ? (
          <IconButton
            icon={Heart}
            size="sm"
            variant="surface"
            selected={isFavorite}
            accessibilityLabel={isFavorite ? "Remove from saved" : "Save stay"}
            onPress={onFavoritePress}
            className="absolute right-2 top-2"
          />
        ) : null}
      </View>

      <View className="flex-1 justify-between py-1 pr-2">
        <View className="gap-1">
          <Text variant="title" numberOfLines={2}>
            {title}
          </Text>
          <View className="flex-row items-center gap-1">
            <Icon icon={MapPin} size="sm" className="text-ink-subtle" />
            <Text variant="caption" tone="muted" numberOfLines={1} className="flex-1">
              {location}
            </Text>
          </View>
          <View className="flex-row items-center gap-1">
            <Icon icon={Star} size="sm" className="text-primary fill-primary" />
            <Text variant="caption">{rating.toFixed(1)}</Text>
            <Text variant="caption" tone="muted">
              ({reviewCount})
            </Text>
          </View>
        </View>

        {amenities.length > 0 ? (
          <View className="flex-row flex-wrap gap-2">
            {amenities.slice(0, 2).map((amenity) => (
              <View
                key={amenity.label}
                className="h-8 flex-row items-center gap-1.5 rounded-full border border-border px-3"
              >
                <Icon icon={amenity.icon} size="sm" />
                <Text variant="caption">{amenity.label}</Text>
              </View>
            ))}
          </View>
        ) : null}

        <View className="flex-row items-baseline gap-1">
          <Text variant="title">{`$${price}`}</Text>
          <Text variant="caption" tone="subtle">
            / night
          </Text>
        </View>
      </View>
    </Pressable>
  );
}
