import type { Metadata } from "next";
import { siteConfig } from "@/config/site.config";
import { Hero } from "@/components/sections/hero/hero";
import { TrustBar } from "@/components/sections/home/trust-bar";
import { ServicesGrid } from "@/components/sections/home/services-grid";
import { AiShowcase } from "@/components/sections/home/ai-showcase";
import { WhyAnberTech } from "@/components/sections/home/why-anbertech";
import { IndustriesStrip } from "@/components/sections/home/industries-strip";
import { ProcessTimeline } from "@/components/sections/home/process-timeline";
import { Stats } from "@/components/sections/home/stats";
import { CaseStudyPreview } from "@/components/sections/home/case-study-preview";
import { TechStack } from "@/components/sections/home/tech-stack";
import { Testimonials } from "@/components/sections/home/testimonials";
import { EngagementModels } from "@/components/sections/home/engagement-models";
import { HomeFaq } from "@/components/sections/home/faq";
import { FinalCta } from "@/components/sections/home/final-cta";

export const metadata: Metadata = {
  title: `${siteConfig.name} | AI Automation, ERP, CRM & SaaS Development`,
  description: siteConfig.description,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <ServicesGrid />
      <AiShowcase />
      <WhyAnberTech />
      <IndustriesStrip />
      <ProcessTimeline />
      <Stats />
      <CaseStudyPreview />
      <TechStack />
      <Testimonials />
      <EngagementModels />
      <HomeFaq />
      <FinalCta />
    </>
  );
}
