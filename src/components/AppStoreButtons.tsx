import { SimpleSvg, storeIcons } from "./BrandIcon";

/**
 * App Store / Google Play buttons with the Apple and Google Play logos.
 * Replace the hrefs with your real store links.
 * (Apple and Google also publish official badge artwork you can swap in.)
 */
const stores = [
  { label: "App Store", sub: "Download on the", href: "#", icon: storeIcons.apple },
  { label: "Google Play", sub: "Get it on", href: "#", icon: storeIcons.googlePlay },
];

export function AppStoreButtons({ size = "md", dark = false }: { size?: "sm" | "md"; dark?: boolean }) {
  const base = dark
    ? "bg-white text-slate-900 hover:bg-slate-100"
    : "bg-slate-900 text-white hover:bg-slate-800";
  const pad = size === "sm" ? "h-11 px-3.5" : "h-14 px-5";
  return (
    <div className="flex flex-wrap gap-3">
      {stores.map(({ label, sub, href, icon }) => (
        <a
          key={label}
          href={href}
          className={`inline-flex items-center gap-3 rounded-xl ring-1 ring-black/5 transition ${pad} ${base}`}
        >
          <SimpleSvg icon={icon} className={size === "sm" ? "size-5" : "size-7"} />
          <span className="text-left leading-tight">
            <span className={`block opacity-70 ${size === "sm" ? "text-[10px]" : "text-[11px]"}`}>{sub}</span>
            <span className={`block font-semibold ${size === "sm" ? "text-sm" : "text-lg"}`}>{label}</span>
          </span>
        </a>
      ))}
    </div>
  );
}
