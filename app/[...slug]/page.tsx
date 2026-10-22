import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getSitePageMetadata,
  isKnownSitePage,
  SitePage,
} from "@/components/pages/content-pages";
import { caseStudies } from "@/content/case-studies";
import { getIndustry, industries } from "@/content/industries";
import { getService, services } from "@/content/services";

const staticPages = [
  "about",
  "process",
  "careers",
  "ai-solutions",
  "pricing",
  "blog",
  "contact",
  "get-a-quote",
  "privacy-policy",
  "terms",
  "cookie-policy",
];

const blogSlugs = [
  "choosing-your-first-ai-automation",
  "erp-or-custom-software",
  "planning-a-saas-mvp",
];

export function generateStaticParams() {
  return [
    ...staticPages.map((slug) => ({ slug: [slug] })),
    { slug: ["services"] },
    ...services.map((service) => ({ slug: ["services", service.slug] })),
    { slug: ["industries"] },
    ...industries.map((industry) => ({ slug: ["industries", industry.slug] })),
    { slug: ["case-studies"] },
    ...caseStudies.map((study) => ({ slug: ["case-studies", study.slug] })),
    ...blogSlugs.map((slug) => ({ slug: ["blog", slug] })),
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = getSitePageMetadata(slug);
  return page ? { title: page.title, description: page.description } : {};
}

export default async function RoutedPage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  if (!isKnownSitePage(slug)) notFound();

  if (
    (slug[0] === "services" && slug.length === 2 && !getService(slug[1])) ||
    (slug[0] === "industries" && slug.length === 2 && !getIndustry(slug[1]))
  ) {
    notFound();
  }

  return <SitePage segments={slug} />;
}
