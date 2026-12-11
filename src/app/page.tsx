import Link from "next/link";
import { ArrowRight, Check, RefreshCw, Sparkles } from "lucide-react";
import { ChannelLogo } from "@/components/BrandIcon";
import { Container, Button, SectionHeading } from "@/components/ui";
import { DashboardMockup } from "@/components/DashboardMockup";
import { Pricing } from "@/components/Pricing";
import {
  ChannelMarquee,
  StatsBar,
  FeaturesSection,
  BeforeAfter,
  HowItWorks,
  MobileAppSection,
  CustomSection,
  Testimonials,
  FAQ,
  CTA,
} from "@/components/sections";

function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-brand-50/80 via-white to-white pt-32 sm:pt-40">
      <div className="bg-grid pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -top-48 left-1/2 h-[28rem] w-[64rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-brand-300/40 via-[#a59bff]/30 to-sky-300/40 blur-3xl" />

      <Container className="relative text-center">
        <Link
          href="/mobile-app"
          className="inline-flex items-center gap-2 rounded-full bg-white py-1 pr-3 pl-1 text-sm font-medium text-slate-700 shadow-sm ring-1 ring-slate-200 transition hover:ring-brand-300"
        >
          <span className="inline-flex items-center gap-1 rounded-full bg-brand-600 px-2.5 py-0.5 text-xs font-bold text-white">
            <Sparkles className="size-3" /> New
          </span>
          Now available on iOS & Android
          <ArrowRight className="size-3.5 text-slate-400" />
        </Link>

        <h1 className="mx-auto mt-7 max-w-5xl text-[2.6rem] leading-[1.05] font-extrabold tracking-tight text-balance text-slate-900 sm:text-6xl lg:text-7xl">
          Every booking channel. <span className="text-gradient">One powerful platform.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-pretty text-slate-600 sm:text-xl">
          Sync rates, availability and reservations across Booking.com, Agoda, Expedia and 400+ channels in real
          time. No double entry. No overbookings. More revenue.
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Button href="/contact?type=trial" size="lg">
            Start 14-day free trial <ArrowRight className="size-4" />
          </Button>
          <Button href="/contact?type=demo" size="lg" variant="secondary">
            Book a live demo
          </Button>
        </div>
        <ul className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-slate-500">
          {["No credit card required", "Setup in 24 hours", "Cancel anytime"].map((t) => (
            <li key={t} className="flex items-center gap-1.5">
              <Check className="size-4 text-emerald-500" strokeWidth={3} /> {t}
            </li>
          ))}
        </ul>

        {/* Product visual */}
        <div className="relative mx-auto mt-16 max-w-6xl sm:mt-20">
          <DashboardMockup />

          <div className="absolute top-24 -left-6 hidden animate-float rounded-2xl bg-white p-3.5 text-left shadow-2xl ring-1 ring-slate-900/5 lg:block">
            <div className="flex items-center gap-3">
              <ChannelLogo name="Booking.com" size="md" />
              <div>
                <p className="text-xs text-slate-500">New booking · Booking.com</p>
                <p className="text-sm font-bold text-slate-900">Deluxe King · +$418</p>
              </div>
            </div>
          </div>

          <div className="absolute -right-6 bottom-20 hidden animate-float-slow rounded-2xl bg-white p-3.5 text-left shadow-2xl ring-1 ring-slate-900/5 [animation-delay:1.5s] lg:block">
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-xl bg-emerald-500 text-white">
                <RefreshCw className="size-5" />
              </span>
              <div>
                <p className="text-xs text-slate-500">Availability updated</p>
                <p className="text-sm font-bold text-slate-900">12 channels · 0.8s</p>
              </div>
            </div>
          </div>
        </div>
      </Container>
      <div className="h-20 sm:h-24" />
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <ChannelMarquee />
      <StatsBar />
      <FeaturesSection />
      <BeforeAfter />
      <HowItWorks />
      <CustomSection />
      <MobileAppSection />
      <section className="py-24" id="pricing">
        <Container>
          <SectionHeading
            eyebrow="Simple, transparent pricing"
            title="Plans that grow with your property"
            description="Subscribe monthly or save 20% yearly. Need full software access under your own brand? Go custom."
          />
          <div className="mt-12">
            <Pricing />
          </div>
        </Container>
      </section>
      <Testimonials />
      <FAQ />
      <CTA />
    </>
  );
}
