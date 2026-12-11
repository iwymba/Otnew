import type { Metadata } from "next";
import { Suspense } from "react";
import { Mail, Phone, CalendarCheck, Headphones, Rocket } from "lucide-react";
import { Container, Eyebrow } from "@/components/ui";
import { ContactForm } from "@/components/ContactForm";
import { brand } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact & Demo",
  description: "Book a live demo, start a free trial or request a custom white-label quote.",
};

const perks = [
  { Icon: CalendarCheck, title: "30-minute live demo", text: "See the platform with your own rooms and channels." },
  { Icon: Rocket, title: "Live in 24 hours", text: "We map your channels and rate plans for you." },
  { Icon: Headphones, title: "Real humans, 24/7", text: "Support from hospitality experts, not bots." },
];

export default function ContactPage() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-brand-50/70 to-white pt-32 pb-24 sm:pt-40">
      <div className="bg-grid pointer-events-none absolute inset-0" />
      <Container className="relative">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.15fr]">
          <div>
            <Eyebrow>Contact sales</Eyebrow>
            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-balance text-slate-900 sm:text-5xl">
              Let&apos;s grow your <span className="text-gradient">direct & OTA revenue</span>
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-slate-600">
              Tell us about your property and we&apos;ll show you exactly how {brand.name} can save your team hours
              every day — or build a custom, white-label version for your business.
            </p>

            <ul className="mt-10 space-y-6">
              {perks.map(({ Icon, title, text }) => (
                <li key={title} className="flex gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white text-brand-600 shadow-sm ring-1 ring-slate-200">
                    <Icon className="size-5" />
                  </span>
                  <div>
                    <h2 className="font-bold text-slate-900">{title}</h2>
                    <p className="text-sm text-slate-600">{text}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-col gap-3 border-t border-slate-200 pt-8 text-sm text-slate-700">
              <a href={`mailto:${brand.email}`} className="flex items-center gap-2 hover:text-brand-700">
                <Mail className="size-4 text-brand-600" /> {brand.email}
              </a>
              <a href={`tel:${brand.phone.replace(/[^+\d]/g, "")}`} className="flex items-center gap-2 hover:text-brand-700">
                <Phone className="size-4 text-brand-600" /> {brand.phone}
              </a>
            </div>
          </div>

          <Suspense fallback={<div className="h-[560px] rounded-3xl bg-white ring-1 ring-slate-200" />}>
            <ContactForm />
          </Suspense>
        </div>
      </Container>
    </section>
  );
}
