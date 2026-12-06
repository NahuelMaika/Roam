import { Stack } from "expo-router";
import {
  ArrowRight,
  Bath,
  Bookmark,
  Building2,
  CalendarDays,
  CreditCard,
  FileText,
  Heart,
  House,
  List,
  Lock,
  Luggage,
  Map,
  MapPin,
  MessageSquareMore,
  PawPrint,
  Search,
  Settings,
  Share,
  SlidersHorizontal,
  Star,
  TentTree,
  Palmtree,
  User,
  Waves,
} from "lucide-react-native";
import { type ReactNode, useState } from "react";
import { ScrollView, View } from "react-native";

import {
  Alert,
  Badge,
  Button,
  Chip,
  GlassTabBar,
  Icon,
  IconButton,
  ListGroup,
  ListingCard,
  PolicyCard,
  ProfileRow,
  SearchField,
  SegmentedControl,
  Stepper,
  Text,
  TextField,
  Toggle,
  Wordmark,
} from "@/components/ui";

// Temporary dev screen: visual reference for every design-system component.
// Sample photo is a remote placeholder.
const SAMPLE_PHOTO = "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=480";

const SWATCHES = [
  ["Primary", "bg-primary"],
  ["Secondary", "bg-secondary"],
  ["Ink", "bg-ink"],
  ["Ink muted", "bg-ink-muted"],
  ["Surface", "bg-surface"],
  ["Canvas", "bg-canvas"],
  ["Border", "bg-border"],
  ["Glass", "bg-glass"],
] as const;

function Section({ number, title, children }: { number: string; title: string; children: ReactNode }) {
  return (
    <View className="gap-4 rounded-2xl bg-surface p-5">
      <Text variant="title">{`${number}. ${title}`}</Text>
      {children}
    </View>
  );
}

export default function DesignSystemScreen() {
  const [filters, setFilters] = useState<string[]>(["Cabins"]);
  const [category, setCategory] = useState("All Stays");
  const [view, setView] = useState<"list" | "map">("list");
  const [notifications, setNotifications] = useState(true);
  const [guests, setGuests] = useState(1);
  const [favorite, setFavorite] = useState(false);
  const [showSuccess, setShowSuccess] = useState(true);
  const [showError, setShowError] = useState(true);
  const [tab, setTab] = useState("home");

  const toggleFilter = (label: string) =>
    setFilters((current) => (current.includes(label) ? current.filter((f) => f !== label) : [...current, label]));

  return (
    <View className="flex-1 bg-canvas">
      <Stack.Screen options={{ title: "Design system" }} />
      <ScrollView contentContainerClassName="gap-4 px-5 pb-36 pt-4">
        <Section number="01" title="Brand">
          <Wordmark />
          <Text variant="heading" tone="muted">
            Find unforgettable stays for every kind of trip.
          </Text>
        </Section>

        <Section number="02" title="Color palette">
          <View className="flex-row flex-wrap gap-3">
            {SWATCHES.map(([name, swatch]) => (
              <View key={name} className="w-20 gap-1">
                <View className={`h-14 rounded-md border border-border ${swatch}`} />
                <Text variant="caption">{name}</Text>
              </View>
            ))}
          </View>
        </Section>

        <Section number="03" title="Typography">
          <Text variant="display">Find your next stay</Text>
          <Text variant="heading">Modern Cabin with Hot Tub</Text>
          <Text variant="body" tone="muted">
            From mountain cabins to oceanfront villas, roam helps you find unforgettable stays for every kind of trip.
          </Text>
          <Text variant="caption">Lake Arrowhead, CA</Text>
        </Section>

        <Section number="04" title="Buttons">
          <Button title="Book this stay" trailing={<Icon icon={ArrowRight} size="lg" className="text-on-primary" />} />
          {/* PLACEHOLDER: Google "G" mark asset is not in assets/ yet. */}
          <Button title="Continue with Google" variant="secondary" />
          <Button title="Loading" loading />
          <Button title="Disabled" disabled />
          <View className="flex-row gap-3">
            <IconButton icon={Heart} accessibilityLabel="Save" />
            <IconButton icon={Share} accessibilityLabel="Share" />
            <IconButton icon={Search} accessibilityLabel="Search" />
            <IconButton icon={Bookmark} accessibilityLabel="Bookmark" />
          </View>
        </Section>

        <Section number="05" title="Input fields">
          <SearchField placeholder="Cabins in California" onFilterPress={() => {}} />
          <TextField leadingIcon={User} placeholder="Enter your name" />
          <TextField leadingIcon={User} defaultValue="Joanna Smith" />
          <TextField leadingIcon={Lock} secure defaultValue="password1" />
          <TextField leadingIcon={User} placeholder="Email" error="Enter a valid email." />
        </Section>

        <Section number="06" title="Filter chips">
          <View className="flex-row flex-wrap gap-2">
            {["Cabins", "Under $300", "Pet Friendly", "Quiet"].map((label) => (
              <Chip key={label} label={label} selected={filters.includes(label)} onPress={() => toggleFilter(label)} />
            ))}
          </View>
          <View className="flex-row flex-wrap gap-2">
            {(
              [
                ["All Stays", House],
                ["Cabins", TentTree],
                ["Beach", Waves],
                ["City", Building2],
                ["Villas", Palmtree],
              ] as const
            ).map(([label, icon]) => (
              <Chip
                key={label}
                variant="category"
                label={label}
                icon={icon}
                selected={category === label}
                onPress={() => setCategory(label)}
              />
            ))}
          </View>
        </Section>

        <Section number="07" title="Listing card">
          <ListingCard
            imageUrl={SAMPLE_PHOTO}
            title="Modern Cabin with Hot Tub"
            location="Lake Arrowhead, CA"
            rating={4.9}
            reviewCount={342}
            amenities={[
              { label: "Hot Tub", icon: Bath },
              { label: "Pet Friendly", icon: PawPrint },
            ]}
            price={280}
            isFavorite={favorite}
            onFavoritePress={() => setFavorite((f) => !f)}
          />
        </Section>

        <Section number="08" title="Policy card">
          <PolicyCard
            icon={MessageSquareMore}
            title="Ask about policies"
            description="Cancellation, house rules, pets, check-in and more."
          />
          <PolicyCard
            icon={FileText}
            title="Free cancellation"
            description="Full refund up to 7 days before check-in."
          />
        </Section>

        <Section number="09" title="Profile row">
          <ListGroup className="border border-border">
            <ProfileRow icon={User} label="Personal info" />
            <ProfileRow icon={CreditCard} label="Payment methods" />
            <ProfileRow icon={Luggage} label="Trips" />
          </ListGroup>
        </Section>

        <Section number="10" title="Bottom navigation">
          <Text variant="caption" tone="muted">
            Shown floating at the bottom of this screen.
          </Text>
        </Section>

        <Section number="11" title="Iconography">
          <View className="flex-row flex-wrap gap-3">
            {[House, Search, Heart, CalendarDays, User, Settings, MapPin, SlidersHorizontal].map((glyph, index) => (
              <View key={index} className="size-12 items-center justify-center rounded-full border border-border">
                <Icon icon={glyph} size="lg" />
              </View>
            ))}
          </View>
        </Section>

        <Section number="12" title="Segmented control">
          <SegmentedControl
            options={[
              { value: "list", label: "List", icon: List },
              { value: "map", label: "Map", icon: Map },
            ]}
            value={view}
            onChange={setView}
          />
        </Section>

        <Section number="13" title="Toggles / Steppers">
          <View className="flex-row items-center gap-6">
            <Toggle accessibilityLabel="Notifications" value={notifications} onValueChange={setNotifications} />
            <Stepper accessibilityLabel="Guests" value={guests} onChange={setGuests} min={1} max={16} />
          </View>
        </Section>

        <Section number="14" title="Status / Alerts">
          {showSuccess ? (
            <Alert message="Account created successfully" onDismiss={() => setShowSuccess(false)} />
          ) : null}
          {showError ? (
            <Alert tone="danger" message="Something went wrong. Please try again." onDismiss={() => setShowError(false)} />
          ) : null}
        </Section>

        <Section number="15" title="Tags / Badges">
          <View className="flex-row flex-wrap gap-2">
            <Badge tone="warning" icon={Star} label="Guest favorite" />
            <Badge tone="success" label="New" />
            <Badge tone="danger" label="20% off" />
            <Badge tone="info" label="Superhost" />
          </View>
        </Section>
      </ScrollView>

      <GlassTabBar
        items={[
          { key: "home", label: "Home", icon: House },
          { key: "search", label: "Search", icon: Search },
          { key: "trips", label: "Trips", icon: CalendarDays },
          { key: "profile", label: "Profile", icon: User },
        ]}
        activeKey={tab}
        onSelect={setTab}
      />
    </View>
  );
}
