import type { LucideIcon, LucideProps } from "lucide-react-native";
import { styled } from "nativewind";

function IconBase({ as: Glyph, fill, ...props }: LucideProps & { as: LucideIcon }) {
  // Lucide icons are outlines: an unset fill must stay "none", not SVG's default black.
  return <Glyph fill={fill ?? "none"} {...props} />;
}

// Maps `text-*` to the stroke color and `fill-*` to the fill, so icons follow theme tokens.
const StyledIcon = styled(IconBase, {
  className: { target: false, nativeStyleMapping: { color: "color", fill: "fill" } },
});

const sizes = { sm: 16, md: 20, lg: 24 } as const;

export type IconSize = keyof typeof sizes;

export type IconProps = {
  icon: LucideIcon;
  size?: IconSize;
  /** Color via `text-*` (stroke) and optional `fill-*`. Defaults to ink. */
  className?: string;
};

export function Icon({ icon, size = "md", className = "text-ink" }: IconProps) {
  return <StyledIcon as={icon} size={sizes[size]} strokeWidth={1.75} className={className} />;
}
