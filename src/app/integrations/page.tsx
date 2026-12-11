import type { Metadata } from "next";
import { ArrowRight, CreditCard, Database, Receipt, Workflow } from "lucide-react";
import { Container, PageHero, SectionHeading, Button } from "@/components/ui";
import { IntegrationsGrid, HowItWorks, CTA } from "@/components/sections";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Integrations",
  description: "Two-way connections to Booking.com, Agoda, Expedia, Airbnb and 400+ OTAs, PMS, payment and revenue tools.",
};

const otherIntegrations = [
  { Icon: Database, title: "Property management systems", text: "Sync reservations and room status with leading PMS platforms." },
  { Icon: CreditCard, title: "Payment gateways", text: "Secure, PCI-compliant card processing and virtual card handling." },
  { Icon: Receipt, title: "Accounting & invoicing", text: "Export revenue and invoices to your accounting software." },
  { Icon: Workflow, title: "Open API & webhooks", text: "Build your own integrations with a fully documented REST API." },
];

export default function IntegrationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Integrations"
        title={
          <>
            Connected to <span className="text-gradient">400+ channels</span> and tools
          </>
        }
        description="Certified two-way connections with the world's biggest OTAs, plus the PMS, payment and revenue tools you already use."
      />

      <section className="py-24">
        <Container>
          <SectionHeading eyebrow="Booking channels" title="OTAs, metasearch & vacation rentals" />
          <div className="mt-12">
            <IntegrationsGrid />
          </div>
          <p className="mt-8 text-center text-sm text-slate-500">
            …and hundreds more regional OTAs, GDS and wholesalers. Don&apos;t see yours? We&apos;ll connect it.
          </p>
        </Container>
      </section>

      <section className="bg-slate-50 py-24">
        <Container>
          <SectionHeading eyebrow="Beyond OTAs" title="Works with the rest of your stack" />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {otherIntegrations.map(({ Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 70}>
                <div className="h-full rounded-2xl bg-white p-6 ring-1 ring-slate-200">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600 ring-1 ring-brand-100">
                    <Icon className="size-5" />
                  </span>
                  <h3 className="mt-5 font-bold text-slate-900">{title}</h3>
                  <p className="mt-2 text-sm text-slate-600">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-12 flex justify-center">
            <Button href="/contact?type=custom" size="lg">
              Request a custom integration <ArrowRight className="size-4" />
            </Button>
          </div>
        </Container>
      </section>

      <HowItWorks />
      <div className="h-24" />
      <CTA />
    </>
  );
}
