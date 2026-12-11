import type { Metadata } from "next";
import { ArrowRight, Check } from "lucide-react";
import { Container, Button, PageHero, SectionHeading } from "@/components/ui";
import { DashboardMockup } from "@/components/DashboardMockup";
import { Reveal } from "@/components/Reveal";
import { FeatureGrid, HowItWorks, CustomSection, CTA } from "@/components/sections";

export const metadata: Metadata = {
  title: "Features",
  description:
    "Real-time channel sync, rates & inventory calendar, unified reservations, booking engine, analytics and multi-property management.",
};

const deepDives = [
  {
    eyebrow: "Channel manager",
    title: "Change a rate once. It's live on every channel.",
    text: "Our two-way XML connections push rates, availability and restrictions to Booking.com, Agoda, Expedia and hundreds more in under a second — and pull every reservation back automatically.",
    points: ["Two-way certified connections", "Min/max stay, CTA/CTD & stop-sell", "Per-channel mark-ups and rate plans", "Automatic inventory protection"],
  },
  {
    eyebrow: "Revenue tools",
    title: "Price smarter with rules that work while you sleep.",
    text: "Build derived rate plans, seasonal pricing and occupancy-based rules so your rates react to demand without manual updates.",
    points: ["Derived & linked rate plans", "Occupancy-based price adjustments", "Bulk updates across date ranges", "Rate parity monitoring"],
  },
  {
    eyebrow: "Reservations & reports",
    title: "Every booking, every number — in one place.",
    text: "See reservations from every source in one inbox, then understand performance with clear reports on occupancy, ADR, RevPAR and channel mix.",
    points: ["Unified booking inbox", "Guest profiles & notes", "Channel performance reports", "Export to Excel / PDF"],
  },
];

export default function FeaturesPage() {
  return (
    <>
      <PageHero
        eyebrow="Features"
        title={
          <>
            All the tools to <span className="text-gradient">sell more rooms</span>, in one platform
          </>
        }
        description="From real-time channel sync to a commission-free booking engine, everything works together — on desktop and on your phone."
      >
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button href="/contact?type=trial" size="lg">
            Start free trial <ArrowRight className="size-4" />
          </Button>
          <Button href="/contact?type=demo" size="lg" variant="secondary">
            Book a demo
          </Button>
        </div>
      </PageHero>

      <section className="py-24">
        <Container>
          <FeatureGrid />
        </Container>
      </section>

      <section className="pb-12">
        <Container className="space-y-24">
          {deepDives.map((d, i) => (
            <div key={d.title} className="grid items-center gap-12 lg:grid-cols-2">
              <Reveal className={i % 2 === 1 ? "lg:order-2" : ""}>
                <SectionHeading align="left" eyebrow={d.eyebrow} title={d.title} description={d.text} />
                <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                  {d.points.map((p) => (
                    <li key={p} className="flex items-start gap-3 text-slate-700">
                      <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-700">
                        <Check className="size-3" strokeWidth={3} />
                      </span>
                      {p}
                    </li>
                  ))}
                </ul>
              </Reveal>
              <Reveal delay={120}>
                <div className="rounded-3xl bg-gradient-to-br from-brand-50 to-slate-50 p-4 ring-1 ring-slate-200 sm:p-6">
                  <DashboardMockup />
                </div>
              </Reveal>
            </div>
          ))}
        </Container>
      </section>

      <div className="h-12" />
      <HowItWorks />
      <CustomSection />
      <CTA />
    </>
  );
}
