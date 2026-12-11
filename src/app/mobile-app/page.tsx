import type { Metadata } from "next";
import { Bell, CalendarDays, Inbox, ChartColumn, Moon, Wifi, Lock, Users } from "lucide-react";
import { Container, PageHero, SectionHeading } from "@/components/ui";
import { PhoneMockup } from "@/components/PhoneMockup";
import { AppStoreButtons } from "@/components/AppStoreButtons";
import { Reveal } from "@/components/Reveal";
import { CTA } from "@/components/sections";

export const metadata: Metadata = {
  title: "Mobile App for iOS & Android",
  description: "Manage rates, availability and reservations from your phone with native iOS and Android apps.",
};

const showcase = [
  {
    screen: "home" as const,
    Icon: Bell,
    title: "Know the moment you get booked",
    text: "Real-time push notifications for new bookings, modifications and cancellations from every channel, plus a live overview of today's arrivals, departures and revenue.",
  },
  {
    screen: "rates" as const,
    Icon: CalendarDays,
    title: "Update rates in seconds",
    text: "Adjust prices, close out rooms or add restrictions with a tap. Changes sync to Booking.com, Agoda, Expedia and every other channel instantly.",
  },
  {
    screen: "bookings" as const,
    Icon: Inbox,
    title: "All reservations, anywhere",
    text: "Search and filter every reservation, view guest details and special requests, and keep your front desk informed while you're away.",
  },
];

const extras = [
  { Icon: ChartColumn, title: "Live reports", text: "Occupancy, ADR and pickup at a glance." },
  { Icon: Users, title: "Team access", text: "Invite staff with role-based permissions." },
  { Icon: Lock, title: "Secure login", text: "Face ID, fingerprint and 2-factor auth." },
  { Icon: Moon, title: "Dark mode", text: "Easy on the eyes for night audits." },
  { Icon: Wifi, title: "Works offline", text: "Changes queue and sync when you reconnect." },
  { Icon: Bell, title: "Smart alerts", text: "Low inventory and rate parity warnings." },
];

export default function MobileAppPage() {
  return (
    <>
      <PageHero
        eyebrow="iOS & Android"
        title={
          <>
            Run your hotel <span className="text-gradient">from your pocket</span>
          </>
        }
        description="The full power of the channel manager in a fast, native mobile app. Included free with every plan."
      >
        <div className="mt-8 flex justify-center">
          <AppStoreButtons />
        </div>
        <div className="relative mt-16 flex justify-center gap-4">
          <div className="pointer-events-none absolute top-1/2 left-1/2 h-80 w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-300/40 blur-3xl" />
          <PhoneMockup screen="rates" className="mt-16 hidden md:block" />
          <PhoneMockup screen="home" className="relative" />
          <PhoneMockup screen="bookings" className="mt-16 hidden md:block" />
        </div>
      </PageHero>

      <section className="py-24">
        <Container className="space-y-28">
          {showcase.map((s, i) => (
            <div key={s.title} className="grid items-center gap-14 lg:grid-cols-2">
              <Reveal className={`flex justify-center ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                <div className="relative">
                  <div className="pointer-events-none absolute inset-0 -m-10 rounded-full bg-brand-100 blur-2xl" />
                  <PhoneMockup screen={s.screen} className="relative" />
                </div>
              </Reveal>
              <Reveal delay={100}>
                <span className="flex size-12 items-center justify-center rounded-2xl bg-brand-600 text-white shadow-lg shadow-brand-600/30">
                  <s.Icon className="size-6" />
                </span>
                <h2 className="mt-6 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">{s.title}</h2>
                <p className="mt-4 text-lg leading-relaxed text-slate-600">{s.text}</p>
              </Reveal>
            </div>
          ))}
        </Container>
      </section>

      <section className="bg-slate-50 py-24">
        <Container>
          <SectionHeading eyebrow="Built for hoteliers" title="Everything you need on the move" />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {extras.map(({ Icon, title, text }, i) => (
              <Reveal key={title} delay={(i % 3) * 80}>
                <div className="flex gap-4 rounded-2xl bg-white p-6 ring-1 ring-slate-200">
                  <Icon className="size-6 shrink-0 text-brand-600" />
                  <div>
                    <h3 className="font-bold text-slate-900">{title}</h3>
                    <p className="mt-1 text-sm text-slate-600">{text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <div className="h-24" />
      <CTA />
    </>
  );
}
