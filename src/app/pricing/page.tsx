import type { Metadata } from "next";
import { Container, PageHero, SectionHeading } from "@/components/ui";
import { Pricing } from "@/components/Pricing";
import { ComparisonTable } from "@/components/ComparisonTable";
import { FAQ, CTA } from "@/components/sections";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Simple subscription plans for hotels of every size, plus custom white-label plans with full software access.",
};

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title={
          <>
            Simple pricing. <span className="text-gradient">Serious results.</span>
          </>
        }
        description="Choose a subscription plan, or get the full platform customised and branded as your own. Every plan includes free onboarding and the iOS & Android apps."
      />

      <section className="py-20">
        <Container>
          <Pricing />
        </Container>
      </section>

      <section className="pb-24">
        <Container>
          <SectionHeading eyebrow="Compare plans" title="Find the right fit" />
          <div className="mt-12">
            <ComparisonTable />
          </div>
        </Container>
      </section>

      <div className="bg-slate-50">
        <FAQ />
      </div>
      <div className="h-24" />
      <CTA />
    </>
  );
}
