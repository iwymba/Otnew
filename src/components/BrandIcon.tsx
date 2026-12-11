import {
  siApple,
  siGoogleplay,
  siBookingdotcom,
  siAirbnb,
  siExpedia,
  siHotelsdotcom,
  siTripdotcom,
  siTripadvisor,
  siGoogle,
  siTrivago,
  type SimpleIcon,
} from "simple-icons";
import { Server } from "lucide-react";
import { LogoMark } from "./Logo";
import { channels } from "@/lib/site";

/**
 * Brand logos come from the open-source `simple-icons` package.
 * Channels without an icon there (e.g. Agoda, Vrbo) fall back to a
 * brand-coloured tile with initials. To use an official logo file instead,
 * drop an SVG in /public/logos and render it with <img> in `ChannelLogo`.
 *
 * Note: OTA names and logos are trademarks of their owners. Check each
 * partner's brand guidelines (and your partnership status) before launch.
 */
const icons: Record<string, SimpleIcon> = {
  "Booking.com": siBookingdotcom,
  Airbnb: siAirbnb,
  Expedia: siExpedia,
  "Hotels.com": siHotelsdotcom,
  "Trip.com": siTripdotcom,
  Tripadvisor: siTripadvisor,
  "Google Hotel Ads": siGoogle,
  "Google Hotels": siGoogle,
  Trivago: siTrivago,
};

export const storeIcons = { apple: siApple, googlePlay: siGoogleplay };

/** Renders a simple-icons glyph as an inline SVG. */
export function SimpleSvg({ icon, className = "size-5", color }: { icon: SimpleIcon; className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill={color ?? "currentColor"} role="img" aria-label={icon.title}>
      <path d={icon.path} />
    </svg>
  );
}

function brandColor(name: string) {
  const icon = icons[name];
  if (icon) return `#${icon.hex}`;
  return channels.find((c) => c.name === name)?.color ?? "#64748b";
}

/** True when white text would be hard to read on this background. */
function isLight(hex: string) {
  const h = hex.replace("#", "");
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.6;
}

function initials(name: string) {
  return name
    .replace(/\.com$/i, "")
    .split(/[\s.]+/)
    .filter(Boolean)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

const tileSizes = {
  xs: { box: "size-5", radius: "rounded-md", glyph: "size-3", text: "text-[8px]" },
  sm: { box: "size-7", radius: "rounded-lg", glyph: "size-4", text: "text-[10px]" },
  md: { box: "size-10", radius: "rounded-xl", glyph: "size-5", text: "text-xs" },
  lg: { box: "size-12", radius: "rounded-2xl", glyph: "size-6", text: "text-sm" },
};

/**
 * Logo for a booking channel.
 * - variant "tile": brand-coloured square with a white logo (cards, lists)
 * - variant "mark": the logo alone in its brand colour (chips, inline text)
 */
export function ChannelLogo({
  name,
  variant = "tile",
  size = "md",
  round = false,
  className = "",
}: {
  name: string;
  variant?: "tile" | "mark";
  size?: keyof typeof tileSizes;
  round?: boolean;
  className?: string;
}) {
  const icon = icons[name];
  const color = brandColor(name);
  const s = tileSizes[size];
  const radius = round ? "rounded-full" : s.radius;

  if (name === "Direct") {
    return <LogoMark className={`${variant === "mark" ? s.glyph : s.box} shrink-0 ${className}`} />;
  }

  if (variant === "mark") {
    if (icon) return <SimpleSvg icon={icon} color={color} className={`${s.glyph} shrink-0 ${className}`} />;
    return (
      <span
        className={`inline-flex ${s.glyph} shrink-0 items-center justify-center rounded-[4px] font-extrabold text-white ${s.text} ${className}`}
        style={{ backgroundColor: color }}
        aria-hidden="true"
      >
        {initials(name)[0]}
      </span>
    );
  }

  const fg = isLight(color) ? "#0f172a" : "#ffffff";
  return (
    <span
      className={`inline-flex ${s.box} ${radius} shrink-0 items-center justify-center font-extrabold ${s.text} ${className}`}
      style={{ backgroundColor: color, color: fg }}
      title={name}
    >
      {name === "Your PMS" ? (
        <Server className={s.glyph} />
      ) : icon ? (
        <SimpleSvg icon={icon} className={s.glyph} />
      ) : (
        initials(name)
      )}
    </span>
  );
}
