import { Bell, CalendarDays, Home, Inbox, ChartColumn, TrendingUp, Check } from "lucide-react";
import { ChannelLogo } from "./BrandIcon";

type Screen = "home" | "bookings" | "rates";

function StatusBar() {
  return (
    <div className="flex items-center justify-between px-5 pt-3 pb-1 text-[10px] font-semibold text-slate-900">
      <span>9:41</span>
      <span className="h-5 w-20 rounded-full bg-slate-950" />
      <span className="flex items-center gap-1">
        <span className="h-2 w-3 rounded-[2px] border border-slate-900" />
      </span>
    </div>
  );
}

function TabBar({ active }: { active: Screen }) {
  const tabs = [
    { id: "home", Icon: Home },
    { id: "rates", Icon: CalendarDays },
    { id: "bookings", Icon: Inbox },
    { id: "reports", Icon: ChartColumn },
  ];
  return (
    <div className="absolute inset-x-0 bottom-0 flex justify-around border-t border-slate-100 bg-white/95 px-4 pt-2 pb-4">
      {tabs.map(({ id, Icon }) => (
        <span
          key={id}
          className={`flex size-8 items-center justify-center rounded-lg ${
            id === active ? "bg-brand-50 text-brand-600" : "text-slate-400"
          }`}
        >
          <Icon className="size-4" />
        </span>
      ))}
    </div>
  );
}

function HomeScreen() {
  return (
    <div className="px-4">
      <div className="flex items-center justify-between pt-2">
        <div>
          <p className="text-[10px] text-slate-500">Good morning</p>
          <p className="text-sm font-bold text-slate-900">Seaview Grand</p>
        </div>
        <span className="relative flex size-8 items-center justify-center rounded-full bg-slate-100">
          <Bell className="size-3.5 text-slate-600" />
          <span className="absolute top-1 right-1 size-1.5 rounded-full bg-rose-500" />
        </span>
      </div>

      <div className="mt-3 rounded-2xl bg-gradient-to-br from-brand-600 to-[#6d5dfc] p-3.5 text-white">
        <p className="text-[10px] opacity-80">Revenue this month</p>
        <p className="text-xl font-extrabold">$48,240</p>
        <p className="mt-0.5 flex items-center gap-1 text-[10px] font-semibold text-emerald-200">
          <TrendingUp className="size-3" /> 18% vs last month
        </p>
        <div className="mt-3 flex h-10 items-end gap-1">
          {[40, 55, 35, 60, 72, 50, 80, 66, 90, 74, 95, 85].map((h, i) => (
            <span key={i} className="flex-1 rounded-sm bg-white/35" style={{ height: `${h}%` }} />
          ))}
        </div>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2">
        {[
          { k: "Arrivals", v: "14" },
          { k: "Departures", v: "9" },
          { k: "Occupancy", v: "86%" },
        ].map((s) => (
          <div key={s.k} className="rounded-xl bg-slate-50 p-2 text-center">
            <p className="text-sm font-bold text-slate-900">{s.v}</p>
            <p className="text-[9px] text-slate-500">{s.k}</p>
          </div>
        ))}
      </div>

      <p className="mt-3 text-[11px] font-bold text-slate-900">Live activity</p>
      <ul className="mt-1.5 space-y-1.5">
        {[
          { t: "New booking · Booking.com", s: "Deluxe King · 2 nights", ch: "Booking.com" },
          { t: "New booking · Airbnb", s: "Junior Suite · 3 nights", ch: "Airbnb" },
          { t: "Rates synced", s: "12 channels · 0.8s", ch: "Direct" },
        ].map((a) => (
          <li key={a.t} className="flex items-center gap-2 rounded-xl bg-white p-2 ring-1 ring-slate-100">
            <ChannelLogo name={a.ch} size="sm" />
            <div>
              <p className="text-[10px] font-semibold text-slate-800">{a.t}</p>
              <p className="text-[9px] text-slate-500">{a.s}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function BookingsScreen() {
  const items = [
    { g: "Maria Laurent", ch: "Booking.com", c: "#003580", d: "Dec 14 – 16", a: "$418" },
    { g: "Kenji Tanaka", ch: "Agoda", c: "#5b2c8f", d: "Dec 15 – 18", a: "$657" },
    { g: "Sara Patel", ch: "Expedia", c: "#f5b800", d: "Dec 15 – 16", a: "$289" },
    { g: "Alex Rossi", ch: "Direct", c: "#1170ec", d: "Dec 16 – 20", a: "$912" },
    { g: "Lena Fischer", ch: "Airbnb", c: "#ff5a5f", d: "Dec 18 – 21", a: "$540" },
  ];
  return (
    <div className="px-4">
      <p className="pt-2 text-sm font-bold text-slate-900">Reservations</p>
      <div className="mt-2 flex gap-1.5 text-[10px] font-semibold">
        <span className="rounded-full bg-slate-900 px-2.5 py-1 text-white">All</span>
        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-slate-600">Arrivals</span>
        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-slate-600">Cancelled</span>
      </div>
      <ul className="mt-3 space-y-2">
        {items.map((b) => (
          <li key={b.g} className="rounded-xl p-2.5 ring-1 ring-slate-100">
            <div className="flex items-center justify-between">
              <p className="text-[11px] font-bold text-slate-900">{b.g}</p>
              <p className="text-[11px] font-bold text-slate-900">{b.a}</p>
            </div>
            <div className="mt-1 flex items-center justify-between text-[9px] text-slate-500">
              <span className="flex items-center gap-1">
                <ChannelLogo name={b.ch} variant="mark" size="xs" />
                {b.ch}
              </span>
              <span>{b.d}</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function RatesScreen() {
  const days = ["14", "15", "16", "17", "18", "19", "20"];
  const rates = [129, 129, 139, 149, 189, 209, 159];
  return (
    <div className="px-4">
      <p className="pt-2 text-sm font-bold text-slate-900">Deluxe King</p>
      <p className="text-[10px] text-slate-500">Tap a day to edit rate & availability</p>
      <div className="mt-3 grid grid-cols-7 gap-1">
        {days.map((d, i) => (
          <div
            key={d}
            className={`rounded-lg py-1.5 text-center ${i === 4 ? "bg-brand-600 text-white" : "bg-slate-50 text-slate-700"}`}
          >
            <p className="text-[8px] opacity-70">Dec</p>
            <p className="text-[11px] font-bold">{d}</p>
          </div>
        ))}
      </div>
      <div className="mt-3 rounded-2xl p-3 ring-1 ring-slate-100">
        <p className="text-[10px] text-slate-500">Rate for Fri, Dec 18</p>
        <div className="mt-1 flex items-center justify-between">
          <p className="text-2xl font-extrabold text-slate-900">$189</p>
          <div className="flex gap-1">
            <span className="flex size-7 items-center justify-center rounded-lg bg-slate-100 text-sm font-bold">−</span>
            <span className="flex size-7 items-center justify-center rounded-lg bg-slate-100 text-sm font-bold">+</span>
          </div>
        </div>
        <div className="mt-2 flex items-end gap-1">
          {rates.map((r, i) => (
            <span
              key={i}
              className={`flex-1 rounded-sm ${i === 4 ? "bg-brand-500" : "bg-brand-100"}`}
              style={{ height: `${(r / 220) * 48}px` }}
            />
          ))}
        </div>
      </div>
      <p className="mt-3 text-[11px] font-bold text-slate-900">Push to channels</p>
      <ul className="mt-1.5 space-y-1">
        {["Booking.com", "Agoda", "Expedia", "Airbnb"].map((c) => (
          <li key={c} className="flex items-center justify-between rounded-lg bg-slate-50 px-2 py-1.5 text-[10px] font-medium text-slate-700">
            <span className="flex items-center gap-1.5">
              <ChannelLogo name={c} size="xs" />
              {c}
            </span>
            <span className="flex size-4 items-center justify-center rounded-full bg-emerald-500 text-white">
              <Check className="size-2.5" strokeWidth={3} />
            </span>
          </li>
        ))}
      </ul>
      <div className="mt-2.5 rounded-xl bg-brand-600 py-2 text-center text-[11px] font-bold text-white">Save & sync</div>
    </div>
  );
}

export function PhoneMockup({ screen = "home", className = "" }: { screen?: Screen; className?: string }) {
  return (
    <div
      className={`relative h-[560px] w-[272px] shrink-0 rounded-[44px] bg-slate-950 p-2.5 shadow-[0_40px_80px_-20px_rgb(0_0_0/0.55)] ring-1 ring-white/10 ${className}`}
    >
      <div className="relative h-full overflow-hidden rounded-[36px] bg-white">
        <StatusBar />
        {screen === "home" && <HomeScreen />}
        {screen === "bookings" && <BookingsScreen />}
        {screen === "rates" && <RatesScreen />}
        <TabBar active={screen} />
      </div>
    </div>
  );
}
