# 02 · Design system

Status: done

## Goal

Every screen draws from one visual source of truth: Roam's tokens (color, type, spacing, radius, shadow) in `src/global.css`, Plus Jakarta Sans as the app font, and a shared component set covering all 15 sections of the design-system reference (brand, palette, typography, buttons, inputs, chips, listing card, policy card, profile row, glass tab bar, icons, segmented control, toggle/stepper, alerts, badges), in light and dark mode. A dev gallery screen shows every piece for visual comparison.

## Decisions

- **Source of truth:** `@theme` in `src/global.css` (plan 01). No `src/theme/*.ts` token files, no `tailwind.config.js`. The only JS token file allowed is the fallback in step 1 (icon colors), and only if `styled()` icon mapping fails.
- **Font:** Plus Jakarta Sans (user choice), weights 400/500/600/700/800, from `@expo-google-fonts/plus-jakarta-sans`, loaded at runtime with `useFonts` in `src/app/_layout.tsx`, splash screen held until loaded. Chosen over the `expo-font` config plugin because it works in Expo Go, on web, and on Windows without a dev build, and the family name is the same on every platform (`PlusJakartaSans_700Bold`). Switch to the config plugin when the app moves to a development build.
- **Weights are families, not `fontWeight`:** each weight is its own `fontFamily` (runtime-loaded static files), so never use `font-bold` / `fontWeight` on text; use the `font-sans-*` tokens below or the `Text` component.
- **Icons:** `lucide-react-native` + `react-native-svg` (user choice). Stroke width 1.75 (estimated from the image). Icons get color from `className="text-*"` via `styled()` from `nativewind` with `nativeStyleMapping: { color: true }`.
- **Dark mode:** derived now (user choice). Semantic color tokens are CSS variables that switch under `@media (prefers-color-scheme: dark)`; screens never write `dark:`. The dark values are proposed by me (the design has none) and listed below for review. NativeWind docs show `dark:` but not variable switching, so step 1 verifies it first.
- **No default Tailwind palette:** `--color-*: initial;` removes `bg-blue-500` & co. so only Roam colors exist. `white`, `black`, `transparent` are re-added.
- **Spacing:** `--spacing: 4px` so `p-4` = 16px exactly on every platform (Tailwind's default is `0.25rem`, and rem is not 16px on native). Screen edge padding is `px-5` (20px, estimated from the image).
- **Scope:** all 15 sections now (user choice), even before screens use them. Components live in `src/components/ui/`, one file each, exported from `src/components/ui/index.ts`.
- **Component contract:** variants, sizes (`md` default), pressed state (`active:` / `Pressable` style fn), disabled, loading where it applies, accessibility role/label/state, and a `className` prop merged last for layout only (margins, flex, width). Callers never override colors; a missing look means a missing variant.
- **Native controls stay native:** the toggle is React Native `Switch` with token colors, not a custom switch.
- **Glass tab bar:** `GlassView` from `expo-glass-effect` (installed) where `isLiquidGlassAvailable()`, else a `bg-glass` translucent view. Built as a `tabBar` renderer for Expo Router `Tabs` (`BottomTabBarProps`); NativeTabs can't show the yellow active circle. Wiring it into real tabs is out of scope.
- **Wordmark:** "roam" rendered as text in Plus Jakarta Sans ExtraBold, marked as a placeholder until the real logo asset exists.
- **Listing photos:** remote placeholder images via `expo-image` (allowed for sample photos).
- **Gallery:** `src/app/design-system.tsx`, reachable at `roam://design-system`, temporary dev screen. `src/app/index.tsx` gets a link to it and drops its default blue classes.
- **Simulator check:** this machine is Windows, so `xcrun simctl` can't run. Visual comparison uses Expo Go on Android (emulator or device) and web; iOS is checked by the user.

### Tokens (values from the reference; `~` = estimated from the image)

Colors, light → dark (dark values proposed):

| Token (`--color-…`) | Use | Light | Dark |
|---|---|---|---|
| `primary` | Primary actions, active states, rating star | `#FFC629` | `#FFC629` |
| `on-primary` | Text/icons on primary | `#0B0B1A` | `#0B0B1A` |
| `secondary` | Lavender: selected chips, focus ring, highlights | `#C9B4FF` | `#C9B4FF` |
| `secondary-soft` | Policy card bg, lavender icon tile ~ | `#F1ECFF` | `#2A2342` |
| `secondary-strong` | Icons/text on lavender ~ | `#6D4AE0` | `#C9B4FF` |
| `ink` | Headings, primary text | `#0B0B1A` | `#F4F5F7` |
| `ink-muted` | Body, secondary text | `#6B7280` | `#9CA3AF` |
| `ink-subtle` | Placeholders, "/ night" ~ | `#9CA3AF` | `#6B7280` |
| `surface` | Cards, sheets, modals | `#FFFFFF` | `#16162A` |
| `canvas` | App background | `#F4F5F7` | `#0B0B1A` |
| `field` | Input fields, icon buttons | `#F4F5F7` | `#1F1F35` |
| `border` | Dividers, borders | `#E5E7EB` | `#2A2A40` |
| `glass` | Tab bar / glass surfaces | `rgba(255,255,255,0.7)` | `rgba(22,22,42,0.7)` |
| `inverse` | Selected segment bg | `#0B0B1A` | `#F4F5F7` |
| `on-inverse` | Text on inverse | `#FFFFFF` | `#0B0B1A` |
| `success` / `success-soft` | Success alert, "New" badge ~ | `#1E8E4A` / `#E7F6EC` | `#4ADE80` / `#12301F` |
| `danger` / `danger-soft` | Error alert, "20% off" ~ | `#E5484D` / `#FDECEE` | `#FF6B70` / `#3A1519` |
| `info` / `info-soft` | "Superhost" badge ~ | `#3B5BDB` / `#E8EEFF` | `#8DA2FB` / `#1A2240` |
| `warning-soft` | "Guest favorite" badge ~ | `#FFF6DA` | `#3A3115` |

Typography (Tailwind v4 `--text-*` with `--line-height` / `--letter-spacing` companions):

| Token | Size / line height | Family | Notes |
|---|---|---|---|
| `text-display` | 56 / 1.0 | ExtraBold 800 | letter-spacing -0.02em ~; 64 for hero via `text-display-lg` |
| `text-heading` | 30 / 1.2 | Bold 700 | design range 28–32 |
| `text-title` | 18 / 1.3 ~ | Bold 700 | card titles ("Modern Cabin with Hot Tub" in card) |
| `text-body` | 16 / 1.5 | Regular 400 | |
| `text-label` | 15 / 1.3 ~ | Medium 500 | chips, rows, alerts |
| `text-caption` | 14 / 1.4 | Medium 500 | |
| `text-button` | 17 / 1.2 | Semibold 600 ~ | design says Medium 17–18; the image reads heavier |

Families: `--font-sans` (400, default for all text), `--font-sans-medium`, `--font-sans-semibold`, `--font-sans-bold`, `--font-sans-extrabold`.

Radius: `sm 8`, `md 12`, `lg 16` (inputs, policy card, alerts ~), `xl 20`, `2xl 24` (listing card ~), `full` (buttons, chips, badges, icon buttons, toggle). Shadows: `card 0 1px 2px rgba(11,11,26,0.05)`, `raised 0 4px 12px rgba(11,11,26,0.08)`, `overlay 0 8px 24px rgba(11,11,26,0.12)` (all ~). Sizes ~: button height 56 (lg) / 48 (md), input 56, icon button 56, chip 48 (filter) / 44 (category), tab bar 72.

## Components

All in `src/components/ui/`, one file each, exported from `index.ts`. Every interactive one follows the component contract (Decisions). "Ref" is the section number in the design reference. `~` = estimated from the image.

| Component | Ref | Variants / props | Sizes | States | Tokens / look |
|---|---|---|---|---|---|
| `Text` | 03 | `variant`: display, display-lg, heading, title, body, label, caption, button (default body); `tone`: ink, muted, subtle, primary, on-primary, secondary-strong, success, danger, info (default ink) | from variant | — | `text-*` + `font-sans-*`; never exposes `fontSize` |
| `Icon` | 11 | `icon` (lucide component), `className` for color | sm 16, md 20, lg 24 | — | stroke 1.75 ~; color via `text-*` (`styled()`) |
| `Wordmark` | 01 | — | display-lg | — | "roam" in ExtraBold, `ink`; placeholder until the logo asset exists |
| `Button` | 04 | `variant`: primary (yellow, trailing icon e.g. ArrowRight), secondary (surface + border, leading icon e.g. Google mark); `title`, `leadingIcon`, `trailingIcon` | md 48, lg 56 ~ | pressed (opacity), disabled 40%, loading (spinner, label kept as `accessibilityLabel`) | `primary`/`on-primary`, `surface`/`border`/`ink`; radius full; `text-button` |
| `IconButton` | 04 | `icon`, required `accessibilityLabel`, `selected` | md 56 ~ | pressed, disabled, selected (filled icon in `primary`) | `field` bg, radius full, icon md `ink` |
| `TextField` | 05 | `leadingIcon`, `placeholder`, `secure` (eye / eye-off toggle), `error` | 56 ~ | default, focused, error, disabled | `field` bg, radius lg; focused = 2px `secondary` border + `surface` bg; placeholder `ink-subtle` |
| `SearchField` | 05 | TextField + Search icon + trailing filter action (SlidersHorizontal), `onFilterPress` | 56 ~ | as TextField | as TextField |
| `Chip` | 06 | `variant`: filter (label only), category (leading icon: Home, TentTree, Waves, Building2, Palmtree ~); `selected`, `onPress` | filter 48, category 44 ~ | pressed, selected (`accessibilityState.selected`) | filter selected = `secondary` bg; category selected = `primary` bg; unselected = `surface` + `border`; radius full; `text-label` |
| `ListingCard` | 07 | data props: `imageUrl`, `title`, `location`, `rating`, `reviewCount`, `amenities` (max 2: icon + label), `price`, `isFavorite`, `onPress`, `onFavoritePress` | horizontal card | pressed, favorite on/off | `surface` bg, radius 2xl ~, `card` shadow; `expo-image` photo radius xl with favorite IconButton overlay; title `text-title` (2 lines); MapPin + muted location; filled Star `primary` + "4.9" + "(342)" muted; amenity pills outlined with `border`; "$280" bold + "/ night" `ink-subtle` |
| `PolicyCard` | 08 | `icon`, `title`, `description`, `onPress` | — | pressed | `secondary-soft` bg, radius lg; icon tile `secondary` tint with `secondary-strong` icon; ChevronRight `secondary-strong` |
| `ListGroup` + `ProfileRow` | 09 | `ProfileRow`: `icon`, `label`, `onPress`; `ListGroup` wraps rows | row ~52 | pressed | `surface` group, radius lg, hairline `border` dividers between rows, ChevronRight `ink-muted` |
| `GlassTabBar` | 10 | `tabBar` renderer from `BottomTabBarProps` (Home, Search, Trips/Calendar, Profile/User) | 72 ~ | active, inactive, pressed | `GlassView` when `isLiquidGlassAvailable()`, else `bg-glass`; radius full, `overlay` shadow; active = 56 `primary` circle with icon + label; `accessibilityRole="tab"`; respects safe-area bottom inset |
| `SegmentedControl` | 12 | `options: { value, label, icon }[]`, `value`, `onChange` | 48 ~ | selected, pressed | container `field`, radius full; selected segment `inverse` bg + `on-inverse` text (List / Map) |
| `Toggle` | 13 | React Native `Switch`: `value`, `onValueChange` | native | on, off, disabled | track on = `primary`, thumb white |
| `Stepper` | 13 | `value`, `min`, `max`, `onChange` | 48 ~ | − / + disabled at bounds | `surface` + `border`, radius full; `accessibilityRole="adjustable"` |
| `Alert` | 14 | `tone`: success (CircleCheck), danger (CircleAlert); `message`, `onDismiss` (X) | — | dismissible | `success-soft`/`danger-soft` bg, `success`/`danger` text + icon, radius md |
| `Badge` | 15 | `tone`: warning (Star, "Guest favorite"), success ("New"), danger ("20% off"), info ("Superhost"); `label`, `icon` | — | — | `*-soft` bg + matching text (`warning` uses `ink`), radius full, `text-label` |

## Out of scope

- Real screens (search, listing, profile) and wiring the tab bar into navigation.
- Manual light/dark toggle (system only).
- Logo asset (placeholder wordmark).
- Moving fonts to the config plugin / development build.
- Fonts on web beyond what `useFonts` already loads.

## Steps

### 1. Spike: verify the three unproven mechanics

Install deps: `npx expo install @expo-google-fonts/plus-jakarta-sans lucide-react-native react-native-svg`. In a scratch section of `src/app/index.tsx`, check on web and Android (Expo Go): (a) a color token redefined in `@media (prefers-color-scheme: dark) { :root { … } }` inside `global.css` switches when the system theme flips; (b) `styled(LucideIcon, { className: { target: false, nativeStyleMapping: { color: true } } })` colors an icon from `text-primary`; (c) `--color-*: initial;` removes default colors without breaking `nativewind/theme`, and `boxShadow` tokens render. Done when all three are observed. If (a) fails: define `*-dark` tokens and use `dark:` only inside `src/components/ui/`. If (b) fails: add `src/theme/icon-colors.ts` mirroring the color table per scheme, read via `useColorScheme`. Stop and report either fallback before continuing.

### 2. Tokens and font loading

Write the full `@theme` (tables above) plus the dark `@media` block in `src/global.css`, keeping the plan-01 imports first. In `src/app/_layout.tsx`, load the five Plus Jakarta Sans weights with `useFonts`, keep the splash screen (`expo-splash-screen`) until loaded or errored, then render the `Stack` with `contentStyle` on `canvas`. Done when lint and `tsc` pass and text renders in Plus Jakarta Sans.

### 3. Foundations: `Text`, `Icon`, `Wordmark`

Build them as specified in **Components**. Done when `index.tsx` text uses `Text` and an icon takes its color from `className`.

### 4. Actions: `Button`, `IconButton`

Build per **Components**.

### 5. Inputs: `TextField`, `SearchField`

Build per **Components**.

### 6. Selection: `Chip`, `SegmentedControl`

Build per **Components**.

### 7. Feedback and controls: `Badge`, `Alert`, `Toggle`, `Stepper`

Build per **Components**. `Toggle` colors are passed as props, read through the step-1 icon-color mechanism.

### 8. Composites: `ListingCard`, `PolicyCard`, `ListGroup` + `ProfileRow`

Build per **Components**, composing the primitives above; no styles beyond tokens.

### 9. Glass tab bar

Build `GlassTabBar` per **Components** in `src/components/ui/glass-tab-bar.tsx`. Not wired into navigation in this plan.

### 10. Gallery screen

`src/app/design-system.tsx`: scrollable, sections 01–15 in the reference order using only the components above and sample data (placeholder listing photo URL). Link to it from `src/app/index.tsx`. Done when every section renders in light and dark.

## Verification

1. `npx expo lint` and `npx tsc --noEmit` pass.
2. Drift grep: no hex/rgb literals outside `src/global.css` (and `icon-colors.ts` if the fallback was taken); no `fontSize`, `fontWeight`, or `font-bold` in `src/`.
3. Gallery on Android (Expo Go) and web, light then dark: screenshot each, compare with the reference section by section, list every difference, fix, repeat. Report which values were estimated.
4. Interactions: pressed feedback on every pressable, focus ring on TextField, password toggle, chip selection, segmented switch, stepper bounds, toggle, alert dismiss.
5. Accessibility: screen reader labels on icon buttons, tab bar, stepper; text at the largest font scale wraps instead of clipping.
6. iOS: user opens `roam://design-system` in Expo Go on iOS and confirms glass tab bar + fonts.

## AGENTS.md updates

Under **Expo** (replace the plan-01 styling line's token note) add a **Design system** section:
- Tokens live only in `@theme` in `src/global.css`; semantic colors switch for dark mode via CSS variables. Never hardcode colors, sizes, or fonts in components or screens, and never write `dark:` in screens.
- Font is Plus Jakarta Sans loaded with `useFonts`; each weight is its own family (`font-sans-*`), never `font-bold`/`fontWeight`.
- Icons are `lucide-react-native` through `src/components/ui/icon.tsx`.
- Shared UI lives in `src/components/ui/`; screens compose these and pass `className` for layout only. A new look is a new variant, not a caller override.
- `src/app/design-system.tsx` is the visual reference; update it when a component changes.
- Visual checks on this Windows machine use Android/web; iOS is checked by the user.

## Result

Status stays `approved` until the visual check (Verification 3–6) runs on a device.

- Built: tokens + dark palette in `src/global.css`; font loading in `src/app/_layout.tsx`; all 17 components in `src/components/ui/` (barrel `index.ts`); `src/utils/cn.ts`; gallery `src/app/design-system.tsx`; `src/app/index.tsx` links to it. Deps: `@expo-google-fonts/plus-jakarta-sans`, `lucide-react-native`, `react-native-svg`.
- Changes from the plan: font classes are `font-sans-regular|medium|semibold|bold|extrabold` (`--font-sans` is overridden per platform by `nativewind/theme`); `Text` gained a `label-strong` variant (15 semibold, policy card titles); `GlassTabBar` is presentational (`items`, `activeKey`, `onSelect`) because Expo Router 58's `BottomTabBarProps` differs from classic React Navigation, so the adapter belongs with the real tabs; the step-1 fallbacks were not needed: NativeWind supports `:root` dark media variables, and ships `track-on-*`/`thumb-*` (Switch), `placeholder:text-*` (TextInput), ActivityIndicator color mapping.
- Verified: `tsc` and `expo lint` pass; no hex/rgb, `fontSize`, `fontWeight`, `font-bold`, or `dark:` in `src/` outside `global.css`; Android bundle exports with all tokens and components.
- Rendering verified by the user on an iPhone in Expo Go, in dark and light mode (index screen and design system gallery). `expo start --web` still crashes Node on this machine (heap out of memory), so the web preview is unchecked.
- Device fix: line-height tokens were px, which react-native-css multiplies by the font size (24px body became 384pt, hiding display text and button labels). They are now unitless ratios. Added a dark-aware `ThemeProvider` and hid the index header.
