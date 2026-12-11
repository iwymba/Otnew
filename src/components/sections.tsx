import Link from "next/link";
import {
  RefreshCw,
  CalendarDays,
  Inbox,
  TrendingUp,
  Globe,
  ChartColumn,
  Building,
  ShieldCheck,
  Bell,
  CodeXml,
  Palette,
  Server,
  Wrench,
  Headphones,
  Layers,
  Check,
  ChevronDown,
  Star,
  ArrowRight,
  Sparkles,
  Users,
  Zap,
} from "lucide-react";
import { Container, SectionHeading, ChannelChip, Button } from "./ui";
import { Reveal } from "./Reveal";
import { PhoneMockup } from "./PhoneMockup";
import { SyncDiagram } from "./SyncDiagram";
import { AppStoreButtons } from "./AppStoreButtons";
import { ChannelLogo } from "./BrandIcon";
import { channels, stats, testimonials, faqs, customPlan } from "@/lib/site";

/* ------------------------------------------------------------------ */
/* Channel marquee                                                     */
/* ------------------------------------------------------------------ */

export function ChannelMarquee() {
  const row = [...channels, ...channels];
  return (
    <section className="border-y border-slate-100 bg-slate-50/60 py-10">
      <Container>
        <p className="text-center text-sm font-semibold text-slate-500">
          Two-way connections with the channels your guests already book on
        </p>
      </Container>
      <div className="marquee-mask mt-6 overflow-hidden">
        <div className="flex w-max animate-marquee gap-3 hover:[animation-play-state:paused]">
          {row.map((c, i) => (
            <ChannelChip key={`${c.name}-${i}`} name={c.name} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Stats                                                               */
/* ------------------------------------------------------------------ */

export function StatsBar() {
  return (
    <section className="py-20">
      <Container>
        <div className="grid gap-px overflow-hidden rounded-3xl bg-slate-200 ring-1 ring-slate-200 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 80} className="bg-white p-8">
              <p className="text-4xl font-extrabold tracking-tight text-slate-900">
                <span className="text-gradient">{s.value}</span>
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Features                                                            */
/* ------------------------------------------------------------------ */

export const featureList = [
  {
    Icon: RefreshCw,
    title: "Real-time two-way sync",
    text: "Rates, availability and restrictions update on every channel in under a second. Bookings flow back instantly.",
  },
  {
    Icon: CalendarDays,
    title: "Rates & inventory calendar",
    text: "One drag-and-drop calendar for every room type and rate plan. Bulk-edit months of pricing in a few clicks.",
  },
  {
    Icon: Inbox,
    title: "Unified reservations",
    text: "Every booking from every OTA in a single inbox — with guest details, payments and special requests.",
  },
  {
    Icon: TrendingUp,
    title: "Smart rate rules",
    text: "Derived rates, channel mark-ups, min-stay and seasonal rules that apply themselves automatically.",
  },
  {
    Icon: Globe,
    title: "Commission-free booking engine",
    text: "A fast, mobile-friendly booking engine for your own website so you win more direct revenue.",
  },
  {
    Icon: ChartColumn,
    title: "Revenue analytics",
    text: "Occupancy, ADR, RevPAR and channel performance reports that show exactly where your revenue comes from.",
  },
  {
    Icon: Building,
    title: "Multi-property control",
    text: "Manage a whole portfolio from one login, with portfolio-level reports and property-level permissions.",
  },
  {
    Icon: ShieldCheck,
    title: "Secure & compliant",
    text: "Encrypted data, PCI-compliant card handling, role-based access and full audit logs of every change.",
  },
];

export function FeatureGrid({ limit }: { limit?: number }) {
  const items = limit ? featureList.slice(0, limit) : featureList;
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {items.map(({ Icon, title, text }, i) => (
        <Reveal key={title} delay={(i % 4) * 70}>
          <div className="group h-full rounded-2xl bg-white p-6 ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-900/5 hover:ring-brand-200">
            <span className="flex size-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600 ring-1 ring-brand-100 transition group-hover:bg-brand-600 group-hover:text-white">
              <Icon className="size-5" />
            </span>
            <h3 className="mt-5 text-base font-bold text-slate-900">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{text}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

export function FeaturesSection() {
  return (
    <section className="py-24" id="features">
      <Container>
        <SectionHeading
          eyebrow="Everything in one place"
          title={
            <>
              Stop juggling extranets. <span className="text-gradient">Run every channel from one screen.</span>
            </>
          }
          description="Everything a modern hotel needs to distribute rooms, protect rates and grow revenue — without logging in to five different websites."
        />
        <div className="mt-14">
          <FeatureGrid />
        </div>
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Hub / How it works                                                  */
/* ------------------------------------------------------------------ */

const steps = [
  {
    n: "01",
    title: "Connect your channels",
    text: "Link Booking.com, Agoda, Expedia and any other OTA. Our team maps your rooms and rate plans for you.",
  },
  {
    n: "02",
    title: "Set rates once",
    text: "Update prices and availability in one calendar, or let rate rules do it automatically.",
  },
  {
    n: "03",
    title: "Sell everywhere, safely",
    text: "Every booking instantly reduces inventory on all channels — so you never sell the same room twice.",
  },
];

export function HowItWorks() {
  return (
    <section className="relative overflow-hidden bg-slate-950 py-24 text-white">
      <div className="bg-grid-dark pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute top-1/2 left-1/4 h-96 w-96 -translate-y-1/2 rounded-full bg-brand-600/30 blur-3xl" />
      <Container className="relative">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <div>
            <SectionHeading
              dark
              align="left"
              eyebrow="How it works"
              title="One hub. Every channel. Always in sync."
              description="Your platform becomes the single source of truth for rates and inventory. Change it once — it's live everywhere."
            />
            <ol className="mt-10 space-y-6">
              {steps.map((s, i) => (
                <Reveal key={s.n} delay={i * 100}>
                  <li className="flex gap-5">
                    <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-white/5 font-mono text-sm font-bold text-brand-300 ring-1 ring-white/10">
                      {s.n}
                    </span>
                    <div>
                      <h3 className="text-lg font-bold">{s.title}</h3>
                      <p className="mt-1 text-slate-400">{s.text}</p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
          <Reveal>
            <SyncDiagram />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Mobile app                                                          */
/* ------------------------------------------------------------------ */

export const appFeatures = [
  { Icon: Bell, title: "Instant booking alerts", text: "Push notifications the moment a reservation, change or cancellation arrives." },
  { Icon: CalendarDays, title: "Edit rates on the go", text: "Change prices, close rooms or set restrictions in seconds — synced to every OTA." },
  { Icon: Inbox, title: "Reservations in your pocket", text: "Search bookings, view guest details and check arrivals from anywhere." },
  { Icon: ChartColumn, title: "Live performance", text: "Occupancy, revenue and pickup reports that update in real time." },
];

export function MobileAppSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-950 via-brand-900 to-[#2a1f7a] py-24 text-white">
      <div className="bg-grid-dark pointer-events-none absolute inset-0" />
      <Container className="relative">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <div>
            <SectionHeading
              dark
              align="left"
              eyebrow="iOS & Android apps"
              title="Your whole hotel, right in your pocket."
              description="Native mobile apps give owners and managers full control of rates, inventory and reservations — wherever they are."
            />
            <ul className="mt-10 grid gap-6 sm:grid-cols-2">
              {appFeatures.map(({ Icon, title, text }) => (
                <li key={title}>
                  <span className="flex size-10 items-center justify-center rounded-xl bg-white/10 text-brand-200 ring-1 ring-white/15">
                    <Icon className="size-5" />
                  </span>
                  <h3 className="mt-3 font-bold">{title}</h3>
                  <p className="mt-1 text-sm text-slate-300">{text}</p>
                </li>
              ))}
            </ul>
            <div className="mt-10">
              <AppStoreButtons dark />
            </div>
          </div>

          <div className="relative flex justify-center">
            <div className="pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-400/30 blur-3xl" />
            <div className="relative flex items-center">
              <PhoneMockup screen="bookings" className="hidden translate-x-10 -rotate-6 scale-90 opacity-90 sm:block" />
              <PhoneMockup screen="home" className="z-10 animate-float" />
              <PhoneMockup screen="rates" className="hidden -translate-x-10 rotate-6 scale-90 opacity-90 sm:block" />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Custom / white-label                                                */
/* ------------------------------------------------------------------ */

const customPoints = [
  { Icon: Layers, title: "Full software access", text: "Every module unlocked — channel manager, booking engine, reports, API." },
  { Icon: Palette, title: "White-label branding", text: "Your logo, colours, domain and branded mobile apps." },
  { Icon: Wrench, title: "Custom editing", text: "We build the screens, workflows and features your team needs." },
  { Icon: Server, title: "Flexible deployment", text: "Our cloud, your private cloud, or on-premise servers." },
  { Icon: CodeXml, title: "Open API & webhooks", text: "Connect your PMS, ERP, accounting or revenue tools." },
  { Icon: Headphones, title: "Dedicated team", text: "A named engineer and account manager with priority SLA." },
];

export function CustomSection() {
  return (
    <section className="py-24" id="custom">
      <Container>
        <div className="overflow-hidden rounded-[32px] bg-gradient-to-br from-slate-50 to-brand-50/60 ring-1 ring-slate-200">
          <div className="grid gap-12 p-8 sm:p-12 lg:grid-cols-[1.1fr_1fr] lg:p-16">
            <div>
              <SectionHeading
                align="left"
                eyebrow="Custom & white-label"
                title={
                  <>
                    Make it <span className="text-gradient">your own software.</span>
                  </>
                }
                description={customPlan.description}
              />
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="/contact?type=custom" size="lg">
                  Request a custom quote <ArrowRight className="size-4" />
                </Button>
                <Button href="/pricing#custom" size="lg" variant="secondary">
                  Compare plans
                </Button>
              </div>
            </div>
            <ul className="grid gap-4 sm:grid-cols-2">
              {customPoints.map(({ Icon, title, text }, i) => (
                <Reveal key={title} delay={i * 60}>
                  <li className="h-full rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
                    <Icon className="size-5 text-brand-600" />
                    <h3 className="mt-3 text-sm font-bold text-slate-900">{title}</h3>
                    <p className="mt-1 text-sm text-slate-600">{text}</p>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Why us (comparison)                                                 */
/* ------------------------------------------------------------------ */

export function BeforeAfter() {
  const before = [
    "Logging in to 5+ extranets every day",
    "Copy-pasting rates by hand",
    "Overbookings and angry guests",
    "No clear view of which channel performs",
  ];
  const after = [
    "One dashboard for every channel",
    "Change once, synced everywhere in < 1s",
    "Inventory protected automatically",
    "Live revenue reports by channel",
  ];
  return (
    <section className="pb-24">
      <Container>
        <div className="grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-3xl bg-slate-50 p-8 ring-1 ring-slate-200 sm:p-10">
              <p className="text-sm font-semibold text-slate-500 uppercase">Without a channel manager</p>
              <ul className="mt-6 space-y-4">
                {before.map((b) => (
                  <li key={b} className="flex items-start gap-3 text-slate-600">
                    <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-slate-200 text-xs font-bold text-slate-500">
                      ✕
                    </span>
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="h-full rounded-3xl bg-brand-600 p-8 text-white shadow-2xl shadow-brand-600/30 sm:p-10">
              <p className="flex items-center gap-2 text-sm font-semibold text-brand-100 uppercase">
                <Sparkles className="size-4" /> With our platform
              </p>
              <ul className="mt-6 space-y-4">
                {after.map((a) => (
                  <li key={a} className="flex items-start gap-3 font-medium">
                    <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-white text-brand-600">
                      <Check className="size-3" strokeWidth={3} />
                    </span>
                    {a}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Testimonials                                                        */
/* ------------------------------------------------------------------ */

export function Testimonials() {
  return (
    <section className="bg-slate-50 py-24">
      <Container>
        <SectionHeading
          eyebrow="Loved by hoteliers"
          title="Less admin. More bookings."
          description="What hotel teams say after switching to one platform."
        />
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={i} delay={i * 100}>
              <figure className="flex h-full flex-col rounded-3xl bg-white p-8 ring-1 ring-slate-200">
                <div className="flex gap-0.5 text-amber-400">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} className="size-4" fill="currentColor" />
                  ))}
                </div>
                <blockquote className="mt-5 flex-1 leading-relaxed text-slate-700">“{t.quote}”</blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-6">
                  <span className="flex size-10 items-center justify-center rounded-full bg-brand-100 text-sm font-bold text-brand-700">
                    {t.name
                      .split(" ")
                      .map((p) => p[0])
                      .join("")}
                  </span>
                  <div>
                    <p className="text-sm font-bold text-slate-900">{t.name}</p>
                    <p className="text-xs text-slate-500">{t.role}</p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* FAQ                                                                 */
/* ------------------------------------------------------------------ */

export function FAQ() {
  return (
    <section className="py-24" id="faq">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <SectionHeading
            align="left"
            eyebrow="FAQ"
            title="Questions, answered."
            description={
              <>
                Can&apos;t find what you need?{" "}
                <Link href="/contact" className="font-semibold text-brand-700 underline-offset-4 hover:underline">
                  Talk to our team
                </Link>
                .
              </>
            }
          />
          <div className="divide-y divide-slate-200 border-y border-slate-200">
            {faqs.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-left text-base font-semibold text-slate-900">
                  {f.q}
                  <ChevronDown className="size-5 shrink-0 text-slate-400 transition group-open:rotate-180" />
                </summary>
                <p className="mt-3 pr-10 leading-relaxed text-slate-600">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Final CTA                                                           */
/* ------------------------------------------------------------------ */

export function CTA() {
  return (
    <section className="pb-24">
      <Container>
        <div className="relative overflow-hidden rounded-[32px] bg-slate-950 px-8 py-16 text-center sm:px-16 sm:py-20">
          <div className="bg-grid-dark pointer-events-none absolute inset-0" />
          <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[40rem] -translate-x-1/2 rounded-full bg-brand-500/40 blur-3xl" />
          <div className="relative">
            <h2 className="mx-auto max-w-3xl text-3xl font-extrabold tracking-tight text-balance text-white sm:text-5xl">
              Ready to fill more rooms with less work?
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg text-slate-300">
              Start your 14-day free trial today. Our team sets up your channels for you — no credit card required.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Button href="/contact?type=trial" size="lg" variant="white">
                Start free trial <ArrowRight className="size-4" />
              </Button>
              <Button href="/contact?type=demo" size="lg" variant="ghost">
                Book a live demo
              </Button>
            </div>
            <div className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-slate-400">
              <span className="flex items-center gap-1.5">
                <Zap className="size-4 text-brand-300" /> Live in 24 hours
              </span>
              <span className="flex items-center gap-1.5">
                <Users className="size-4 text-brand-300" /> Free onboarding
              </span>
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="size-4 text-brand-300" /> Cancel anytime
              </span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Integrations grid                                                   */
/* ------------------------------------------------------------------ */

export function IntegrationsGrid() {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {channels.map((c, i) => (
        <Reveal key={c.name} delay={(i % 4) * 50}>
          <div className="flex items-center gap-4 rounded-2xl bg-white p-4 ring-1 ring-slate-200 transition hover:shadow-lg hover:ring-brand-200">
            <ChannelLogo name={c.name} size="lg" />
            <div>
              <p className="font-bold text-slate-900">{c.name}</p>
              <p className="text-xs text-slate-500">{c.category} · Two-way sync</p>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
