import {
  LayoutDashboard,
  CalendarDays,
  Inbox,
  ChartColumn,
  Settings2,
  Plug,
  Bell,
  Search,
  RefreshCw,
  TrendingUp,
} from "lucide-react";
import { ChannelLogo } from "./BrandIcon";

const days = ["Mon 14", "Tue 15", "Wed 16", "Thu 17", "Fri 18", "Sat 19", "Sun 20"];

const rooms = [
  { name: "Deluxe King", rates: [129, 129, 139, 149, 189, 209, 159], left: [6, 4, 5, 2, 1, 0, 3] },
  { name: "Superior Twin", rates: [109, 109, 115, 119, 159, 175, 129], left: [8, 7, 6, 5, 3, 2, 6] },
  { name: "Junior Suite", rates: [219, 219, 229, 239, 289, 319, 249], left: [3, 3, 2, 2, 1, 1, 2] },
  { name: "Family Room", rates: [179, 179, 179, 189, 229, 249, 199], left: [4, 4, 3, 3, 2, 1, 3] },
];

const bookings = [
  { guest: "M. Laurent", channel: "Booking.com", color: "#003580", amount: "$418", nights: "2 nights" },
  { guest: "K. Tanaka", channel: "Agoda", color: "#5b2c8f", amount: "$657", nights: "3 nights" },
  { guest: "S. Patel", channel: "Expedia", color: "#f5b800", amount: "$289", nights: "1 night" },
  { guest: "A. Rossi", channel: "Direct", color: "#1170ec", amount: "$912", nights: "4 nights" },
];

const byChannel = [
  { name: "Booking.com", pct: 42, color: "#003580" },
  { name: "Expedia", pct: 24, color: "#f5b800" },
  { name: "Agoda", pct: 18, color: "#5b2c8f" },
  { name: "Direct", pct: 16, color: "#1170ec" },
];

const sideNav = [
  { Icon: LayoutDashboard, label: "Dashboard", active: false },
  { Icon: CalendarDays, label: "Rates & Inventory", active: true },
  { Icon: Inbox, label: "Reservations", active: false },
  { Icon: Plug, label: "Channels", active: false },
  { Icon: ChartColumn, label: "Reports", active: false },
  { Icon: Settings2, label: "Settings", active: false },
];

function cellTone(left: number) {
  if (left === 0) return "bg-rose-50 text-rose-600";
  if (left <= 2) return "bg-amber-50 text-amber-700";
  return "bg-emerald-50/70 text-emerald-700";
}

export function DashboardMockup() {
  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-[0_40px_100px_-30px_rgb(8_33_74/0.45)] ring-1 ring-slate-900/10">
      {/* Browser chrome */}
      <div className="flex items-center gap-3 border-b border-slate-100 bg-slate-50 px-4 py-2.5">
        <div className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-rose-400" />
          <span className="size-2.5 rounded-full bg-amber-400" />
          <span className="size-2.5 rounded-full bg-emerald-400" />
        </div>
        <div className="mx-auto flex h-6 w-full max-w-xs items-center justify-center rounded-md bg-white text-[11px] text-slate-400 ring-1 ring-slate-200">
          app.staysync.example/rates
        </div>
      </div>

      <div className="flex text-left">
        {/* Sidebar */}
        <aside className="hidden w-48 shrink-0 border-r border-slate-100 bg-slate-50/60 p-3 md:block">
          <div className="mb-4 rounded-lg bg-white p-2.5 ring-1 ring-slate-200">
            <p className="text-[10px] font-medium text-slate-400 uppercase">Property</p>
            <p className="text-xs font-semibold text-slate-800">Seaview Grand Hotel</p>
          </div>
          <ul className="space-y-0.5">
            {sideNav.map(({ Icon, label, active }) => (
              <li
                key={label}
                className={`flex items-center gap-2 rounded-md px-2.5 py-2 text-xs font-medium ${
                  active ? "bg-brand-600 text-white" : "text-slate-600"
                }`}
              >
                <Icon className="size-3.5" /> {label}
              </li>
            ))}
          </ul>
        </aside>

        <div className="min-w-0 flex-1 p-4 sm:p-5">
          {/* Top bar */}
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-bold text-slate-900">Rates & Inventory</p>
              <p className="text-[11px] text-slate-500">December 14 – 20 · 4 room types</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="hidden h-7 items-center gap-1.5 rounded-md bg-slate-50 px-2 text-[11px] text-slate-400 ring-1 ring-slate-200 sm:flex">
                <Search className="size-3" /> Search
              </div>
              <span className="relative inline-flex size-7 items-center justify-center rounded-md ring-1 ring-slate-200">
                <Bell className="size-3.5 text-slate-500" />
                <span className="absolute -top-0.5 -right-0.5 size-2 rounded-full bg-rose-500" />
              </span>
              <span className="inline-flex h-7 items-center gap-1.5 rounded-md bg-emerald-50 px-2 text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-200">
                <RefreshCw className="size-3" /> All synced
              </span>
            </div>
          </div>

          {/* KPIs */}
          <div className="mt-4 grid grid-cols-2 gap-2.5 lg:grid-cols-4">
            {[
              { k: "Occupancy", v: "86%", d: "+6.2%" },
              { k: "ADR", v: "$164", d: "+$12" },
              { k: "Revenue (MTD)", v: "$48.2k", d: "+18%" },
              { k: "Bookings today", v: "37", d: "+9" },
            ].map((kpi) => (
              <div key={kpi.k} className="rounded-lg p-2.5 ring-1 ring-slate-200">
                <p className="text-[10px] font-medium text-slate-500">{kpi.k}</p>
                <div className="mt-0.5 flex items-baseline gap-1.5">
                  <p className="text-base font-bold text-slate-900">{kpi.v}</p>
                  <span className="inline-flex items-center gap-0.5 text-[10px] font-semibold text-emerald-600">
                    <TrendingUp className="size-2.5" />
                    {kpi.d}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 grid gap-4 xl:grid-cols-[1fr_200px]">
            {/* Rate grid */}
            <div className="overflow-hidden rounded-lg ring-1 ring-slate-200">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[520px] text-[11px]">
                  <thead>
                    <tr className="bg-slate-50 text-slate-500">
                      <th className="px-2.5 py-2 text-left font-medium">Room type</th>
                      {days.map((d, i) => (
                        <th key={d} className={`px-1 py-2 font-medium ${i >= 4 && i <= 5 ? "text-brand-700" : ""}`}>
                          {d}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {rooms.map((room) => (
                      <tr key={room.name} className="border-t border-slate-100">
                        <td className="px-2.5 py-2 font-semibold whitespace-nowrap text-slate-700">{room.name}</td>
                        {room.rates.map((rate, i) => (
                          <td key={i} className="p-1">
                            <div className={`rounded-md px-1 py-1 text-center ${cellTone(room.left[i])}`}>
                              <p className="font-bold">${rate}</p>
                              <p className="text-[9px] opacity-80">{room.left[i] === 0 ? "Sold out" : `${room.left[i]} left`}</p>
                            </div>
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50/60 px-2.5 py-1.5 text-[10px] text-slate-500">
                <span className="flex items-center gap-2">
                  <span className="flex -space-x-1">
                    {["Booking.com", "Agoda", "Expedia", "Airbnb", "Trip.com", "Google Hotel Ads"].map((n) => (
                      <ChannelLogo key={n} name={n} size="xs" round className="ring-2 ring-white" />
                    ))}
                  </span>
                  Pushed to 12 channels
                </span>
                <span className="font-semibold text-emerald-600">Last sync 0.8s ago</span>
              </div>
            </div>

            {/* Right column */}
            <div className="hidden space-y-3 xl:block">
              <div className="rounded-lg p-2.5 ring-1 ring-slate-200">
                <p className="text-[11px] font-bold text-slate-800">Latest bookings</p>
                <ul className="mt-2 space-y-2">
                  {bookings.map((b) => (
                    <li key={b.guest} className="flex items-center justify-between gap-2">
                      <div className="flex min-w-0 items-center gap-1.5">
                        <ChannelLogo name={b.channel} size="xs" />
                        <div className="min-w-0">
                          <p className="truncate text-[11px] font-semibold text-slate-700">{b.guest}</p>
                          <p className="truncate text-[9px] text-slate-400">
                            {b.channel} · {b.nights}
                          </p>
                        </div>
                      </div>
                      <span className="text-[11px] font-bold text-slate-800">{b.amount}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-lg p-2.5 ring-1 ring-slate-200">
                <p className="text-[11px] font-bold text-slate-800">Revenue by channel</p>
                <ul className="mt-2 space-y-1.5">
                  {byChannel.map((c) => (
                    <li key={c.name}>
                      <div className="flex justify-between text-[9px] text-slate-500">
                        <span className="flex items-center gap-1">
                          <ChannelLogo name={c.name} variant="mark" size="xs" />
                          {c.name}
                        </span>
                        <span>{c.pct}%</span>
                      </div>
                      <div className="mt-0.5 h-1.5 rounded-full bg-slate-100">
                        <div className="h-1.5 rounded-full" style={{ width: `${c.pct * 2}%`, backgroundColor: c.color }} />
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
