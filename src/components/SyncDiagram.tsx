import { LogoMark } from "./Logo";
import { ChannelLogo } from "./BrandIcon";

const nodes = [
  { name: "Booking.com", x: 14, y: 18 },
  { name: "Agoda", x: 50, y: 6 },
  { name: "Expedia", x: 86, y: 18 },
  { name: "Airbnb", x: 92, y: 56 },
  { name: "Google Hotels", x: 74, y: 90 },
  { name: "Trip.com", x: 26, y: 90 },
  { name: "Your PMS", x: 8, y: 56 },
];

/** Hub-and-spoke illustration: every channel connected to one central platform. */
export function SyncDiagram() {
  return (
    <div className="relative mx-auto aspect-[4/3] w-full max-w-xl">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
        {nodes.map((n) => (
          <line
            key={n.name}
            x1="50"
            y1="50"
            x2={n.x}
            y2={n.y}
            stroke="rgb(125 184 255 / 0.55)"
            strokeWidth="0.35"
            strokeDasharray="1.5 1.5"
            vectorEffect="non-scaling-stroke"
            className="animate-dash"
            style={{ strokeWidth: 1.5 }}
          />
        ))}
      </svg>

      {/* Hub */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <span className="absolute inset-0 animate-pulse-ring rounded-3xl bg-brand-400/40" />
        <span className="absolute inset-0 animate-pulse-ring rounded-3xl bg-brand-400/30 [animation-delay:1.2s]" />
        <div className="relative flex size-24 items-center justify-center rounded-3xl bg-white shadow-2xl ring-1 ring-white/30 sm:size-28">
          <LogoMark className="size-14 sm:size-16" />
        </div>
      </div>

      {nodes.map((n) => (
        <div
          key={n.name}
          className="absolute -translate-x-1/2 -translate-y-1/2"
          style={{ left: `${n.x}%`, top: `${n.y}%` }}
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-white py-1.5 pr-3.5 pl-1.5 text-xs font-semibold whitespace-nowrap text-slate-800 shadow-lg ring-1 ring-slate-900/5 sm:text-sm">
            <ChannelLogo name={n.name} size="sm" round />
            {n.name}
          </span>
        </div>
      ))}
    </div>
  );
}
