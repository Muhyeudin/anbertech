import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, ChevronRight } from "lucide-react";
import { caseStudies } from "@/content/case-studies";
import { whyAnberTech, processSteps, engagementModels } from "@/content/company";
import { getIndustry, industries } from "@/content/industries";
import { getService, serviceCategoryLabels, services } from "@/content/services";
import { siteConfig } from "@/config/site.config";
import { Button } from "@/components/ui/button";
import { FaqList } from "@/components/ui/faq-list";
import { SectionHeading } from "@/components/ui/section-heading";
import { ContactForm } from "@/components/pages/contact-form";

type PageSection = {
  title: string;
  description: string;
  items?: string[];
};

type MarketingPage = {
  title: string;
  description: string;
  sections: PageSection[];
};

const marketingPages: Record<string, MarketingPage> = {
  about: {
    title: "A software partner built around your outcomes",
    description:
      "AnberTech brings product thinking, engineering and delivery together to solve the operational problems that slow growing businesses down.",
    sections: [
      {
        title: "Make the work better, not just more digital",
        description:
          "We start by understanding the people, systems and constraints behind a problem. Then we choose the simplest technology that can move a business measure in the right direction.",
      },
      {
        title: "One team from discovery to support",
        description:
          "The people who scope your work stay involved through design, build, launch and improvement. That keeps decisions close to the problem and knowledge with your team.",
      },
    ],
  },
  process: {
    title: "A clear path from first conversation to measurable results",
    description:
      "Each phase ends with a decision you control, a useful deliverable and a shared view of what happens next.",
    sections: processSteps.map((step) => ({
      title: step.title,
      description: step.description,
    })),
  },
  careers: {
    title: "Do thoughtful work with a team that cares about the details",
    description:
      "We value clear communication, practical engineering and software that makes a real difference to the people using it.",
    sections: [
      {
        title: "Interested in working with AnberTech?",
        description:
          "Tell us what you do, the kind of problems you like solving and how you could contribute. We will keep your details for this conversation and reply by email.",
      },
    ],
  },
  "ai-solutions": {
    title: "AI that fits your workflows, data and risk profile",
    description:
      "From a focused automation pilot to a private knowledge assistant, we help teams apply AI where it can create measurable value—with clear controls and human oversight.",
    sections: [
      {
        title: "Automate repetitive work",
        description:
          "Connect business systems, process documents and route exceptions so people spend less time on repeatable tasks.",
      },
      {
        title: "Make business knowledge easier to use",
        description:
          "Build assistants that search approved information, cite their sources and respect access rules.",
      },
      {
        title: "Put predictions into decisions",
        description:
          "Use forecasting, classification and anomaly detection to help teams act earlier and with better context.",
      },
    ],
  },
  pricing: {
    title: "Straightforward ways to fund the work",
    description:
      "The right commercial model depends on how clearly the work is defined and how quickly priorities may change. We agree scope, assumptions and a budget before delivery begins.",
    sections: engagementModels.map((model) => ({
      title: model.name,
      description: model.description,
      items: [model.best, ...model.points],
    })),
  },
  blog: {
    title: "Ideas for building better software",
    description:
      "Practical notes on AI, business systems and product delivery, written to help you make better decisions before a project starts.",
    sections: [],
  },
  contact: {
    title: "Talk through the problem you need to solve",
    description:
      "Share a little context and we will help you identify a sensible next step. You can also reach us directly by email or phone.",
    sections: [],
  },
  "get-a-quote": {
    title: "Get a clear first estimate",
    description:
      "Tell us what you are trying to achieve, what you have already tried and any timing or budget constraints. We will reply with a recommendation and the information needed to scope the work.",
    sections: [],
  },
  "privacy-policy": {
    title: "Privacy policy",
    description: `How AnberTech handles information when you visit ${siteConfig.url} or contact us.`,
    sections: [
      {
        title: "Information you choose to share",
        description:
          "The contact form on this site prepares an email in your own email application; it does not submit your message to an AnberTech server. If you email or call us directly, we use the information you provide to respond and discuss your enquiry.",
      },
      {
        title: "Website operation",
        description:
          "The site may be hosted by a third-party provider that processes basic technical request data to deliver and protect the service. Contact your hosting provider for the specific log retention and processing details that apply to this deployment.",
      },
      {
        title: "Your choices",
        description:
          "You can contact us at the address below to ask about information you have shared with us or to request its correction or deletion, subject to any obligations that apply to our records.",
      },
    ],
  },
  terms: {
    title: "Terms of service",
    description: `Terms for using the ${siteConfig.name} website.`,
    sections: [
      {
        title: "Website information",
        description:
          "This website provides general information about our services. It is not a proposal, statement of work or guarantee of a particular business result. Project scope, delivery dates, fees, ownership and support obligations are agreed separately in a written contract.",
      },
      {
        title: "Acceptable use",
        description:
          "You may use this site for lawful purposes and must not attempt to disrupt its operation, access systems without permission or misuse its content.",
      },
      {
        title: "Contact",
        description:
          "Questions about these terms can be sent to the contact address below. Applicable terms for a software engagement are set out in that engagement's signed agreement.",
      },
    ],
  },
  "cookie-policy": {
    title: "Cookie and local storage policy",
    description: "A short explanation of the browser storage used by this site.",
    sections: [
      {
        title: "Theme preference",
        description:
          'The theme switcher stores your selected light or dark theme in your browser\'s local storage under the key "anbertech-theme". This remembers your display preference between visits. It is not a cookie and is not used for advertising.',
      },
      {
        title: "Managing your preference",
        description:
          "You can clear this preference by removing this site's local storage in your browser settings. The site will use its default theme when no saved preference is available.",
      },
    ],
  },
};

const articles = [
  {
    slug: "choosing-your-first-ai-automation",
    title: "How to choose your first AI automation project",
    description:
      "A practical way to find a low-risk workflow where automation can save time without hiding important decisions.",
    sections: [
      {
        title: "Start with a repeatable process",
        paragraphs: [
          "Look for work that happens frequently, follows clear rules and starts with information your team can identify. Invoice checks, document intake and routine data handoffs are common candidates.",
          "Write down the current steps, the exceptions and how much time the process takes. That baseline makes it possible to tell whether a pilot is helping.",
        ],
      },
      {
        title: "Keep people in control of uncertain cases",
        paragraphs: [
          "A good first release does not need to automate every decision. Set confidence thresholds, send exceptions to the right person and keep a record of what the system did.",
          "Begin with a small, representative sample. Check the results with the people who do the work before expanding to more cases.",
        ],
      },
      {
        title: "Measure the outcome, not the novelty",
        paragraphs: [
          "Agree on a measure such as handling time, error rate or time to resolve an exception. Compare the pilot with the baseline and use the findings to decide whether to continue.",
        ],
      },
    ],
  },
  {
    slug: "erp-or-custom-software",
    title: "ERP or custom software: how to decide",
    description:
      "A framework for choosing between a standard business platform, tailored modules and a fully custom system.",
    sections: [
      {
        title: "Use standard software for standard work",
        paragraphs: [
          "If the process is common and the platform supports your reporting, compliance and integration needs, configuring an established ERP is often a strong starting point.",
          "Map the gaps before selecting a product. A short process review can reveal whether a configuration change, integration or custom extension is enough.",
        ],
      },
      {
        title: "Build where the difference matters",
        paragraphs: [
          "Custom software can be a better fit when a workflow is a real competitive advantage or existing tools force costly workarounds. Account for ownership, maintenance and future change—not just initial build cost.",
        ],
      },
      {
        title: "Plan the transition as carefully as the product",
        paragraphs: [
          "Data quality, integrations, user training and staged rollout often determine success. Include them in the plan from the start.",
        ],
      },
    ],
  },
  {
    slug: "planning-a-saas-mvp",
    title: "Planning a SaaS MVP that can grow",
    description:
      "Keep an early product focused while making the foundational decisions that are expensive to change later.",
    sections: [
      {
        title: "Define the smallest useful product",
        paragraphs: [
          "Describe one user, one important job and the simplest end-to-end experience that solves it. Build around evidence from user conversations rather than a long list of speculative features.",
        ],
      },
      {
        title: "Make the foundations explicit",
        paragraphs: [
          "Decide how accounts, permissions, customer data and billing are expected to work. The first version can stay small while keeping these boundaries clear.",
          "Add monitoring, backups and automated checks early enough to make releases safe and repeatable.",
        ],
      },
      {
        title: "Learn before scaling",
        paragraphs: [
          "Release to a small group, track the product's core usage and review support feedback. Use what you learn to choose the next investment.",
        ],
      },
    ],
  },
];

function PageShell({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <section className="relative overflow-hidden border-b border-border">
        <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0 opacity-30 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28">
          <SectionHeading
            eyebrow={eyebrow}
            title={title}
            description={description}
            align="left"
            as="h1"
          />
        </div>
      </section>
      {children}
    </>
  );
}

function PageCta() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6">
      <div className="glass rounded-3xl p-8 sm:p-12">
        <div className="flex flex-col gap-7 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold text-foreground sm:text-3xl">
              Have a problem worth solving?
            </h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              Tell us what is getting in the way. We will help you map a practical next step.
            </p>
          </div>
          <Button asChild variant="gradient" size="lg">
            <Link href="/get-a-quote">
              Start a conversation <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

function CardLink({
  href,
  eyebrow,
  title,
  description,
}: {
  href: string;
  eyebrow?: string;
  title: string;
  description: string;
}) {
  return (
    <Link
      href={href}
      className="glass group flex h-full flex-col rounded-2xl p-6 transition-colors hover:border-secondary/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
    >
      {eyebrow && (
        <span className="mb-3 text-xs font-semibold tracking-wider text-accent-text uppercase">
          {eyebrow}
        </span>
      )}
      <h3 className="font-display text-lg font-semibold text-foreground">{title}</h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{description}</p>
      <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-secondary-text">
        Explore <ArrowUpRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </span>
    </Link>
  );
}

function ServicesIndex({ category }: { category?: "ai" }) {
  const listed = category ? services.filter((service) => service.category === category) : services;
  const groups = Object.entries(serviceCategoryLabels)
    .map(([key, label]) => ({
      label,
      items: listed.filter((service) => service.category === key),
    }))
    .filter((group) => group.items.length > 0);

  return (
    <PageShell
      eyebrow={category ? "AI solutions" : "Services"}
      title={category ? marketingPages["ai-solutions"].title : "Software services for the work that matters"}
      description={
        category
          ? marketingPages["ai-solutions"].description
          : "Explore our AI, enterprise, digital product and platform services. Each engagement starts with your goals and the systems you already use."
      }
    >
      <div className="mx-auto max-w-7xl space-y-16 px-4 py-16 sm:px-6 sm:py-20">
        {groups.map((group) => (
          <section key={group.label} aria-labelledby={`group-${group.label}`}>
            <h2 id={`group-${group.label}`} className="font-display text-2xl font-bold text-foreground">
              {group.label}
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {group.items.map((service) => (
                <CardLink
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  eyebrow={group.label}
                  title={service.name}
                  description={service.summary}
                />
              ))}
            </div>
          </section>
        ))}
      </div>
      <PageCta />
    </PageShell>
  );
}

function ServiceDetail({ slug }: { slug: string }) {
  const service = getService(slug);
  if (!service) return null;

  return (
    <PageShell eyebrow={serviceCategoryLabels[service.category]} title={service.name} description={service.tagline}>
      <div className="mx-auto max-w-7xl space-y-20 px-4 py-16 sm:px-6 sm:py-20">
        <p className="max-w-3xl text-lg leading-relaxed text-muted-foreground">{service.summary}</p>
        <section>
          <SectionHeading
            eyebrow="The opportunity"
            title="Start with the problem, not the tool"
            description="We shape the solution around the real bottlenecks in your workflow."
            align="left"
          />
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {service.problems.map((problem) => (
              <li key={problem} className="glass rounded-2xl p-6 leading-relaxed text-muted-foreground">
                {problem}
              </li>
            ))}
          </ul>
        </section>
        <section>
          <SectionHeading eyebrow="What we deliver" title="A solution designed for your team" align="left" />
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {service.features.map((feature) => (
              <article key={feature.title} className="glass rounded-2xl p-6">
                <h3 className="font-display text-lg font-semibold text-foreground">{feature.title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{feature.description}</p>
              </article>
            ))}
          </div>
        </section>
        <section>
          <SectionHeading eyebrow="How we work" title="A delivery plan with clear checkpoints" align="left" />
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {service.process.map((step, index) => (
              <li key={step.title} className="glass rounded-2xl p-6">
                <span className="gradient-text font-display text-3xl font-bold">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="mt-4 font-display text-lg font-semibold text-foreground">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.description}</p>
              </li>
            ))}
          </ol>
        </section>
        <section className="grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Included" title="What you can expect" align="left" />
            <ul className="mt-6 space-y-3">
              {service.deliverables.map((deliverable) => (
                <li key={deliverable} className="flex gap-3 text-muted-foreground">
                  <Check className="mt-1 size-4 shrink-0 text-secondary-text" aria-hidden="true" />
                  {deliverable}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-display text-2xl font-bold text-foreground">Tools selected for the job</h2>
            <ul className="mt-6 flex flex-wrap gap-2">
              {service.techStack.map((technology) => (
                <li key={technology} className="rounded-full border border-border px-4 py-2 text-sm text-muted-foreground">
                  {technology}
                </li>
              ))}
            </ul>
          </div>
        </section>
        <section className="mx-auto max-w-4xl">
          <SectionHeading eyebrow="FAQ" title="Questions about this service" />
          <div className="mt-8">
            <FaqList items={service.faqs} />
          </div>
        </section>
      </div>
      <PageCta />
    </PageShell>
  );
}

function IndustriesIndex() {
  return (
    <PageShell
      eyebrow="Industries"
      title="Technology shaped around the way your industry works"
      description="Explore how connected software, automation and data can address the specific workflows and constraints in your sector."
    >
      <div className="mx-auto grid max-w-7xl gap-4 px-4 py-16 sm:grid-cols-2 sm:px-6 lg:grid-cols-3">
        {industries.map((industry) => (
          <CardLink
            key={industry.slug}
            href={`/industries/${industry.slug}`}
            title={industry.name}
            description={industry.summary}
          />
        ))}
      </div>
      <PageCta />
    </PageShell>
  );
}

function IndustryDetail({ slug }: { slug: string }) {
  const industry = getIndustry(slug);
  if (!industry) return null;
  const relevantStudies = caseStudies.filter((study) => study.industrySlug === industry.slug);

  return (
    <PageShell eyebrow="Industries" title={`${industry.name} software solutions`} description={industry.summary}>
      <div className="mx-auto max-w-7xl space-y-16 px-4 py-16 sm:px-6 sm:py-20">
        <section>
          <SectionHeading eyebrow="Challenges" title="Designed around real operating pressures" align="left" />
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {industry.challenges.map((challenge) => (
              <li key={challenge} className="glass rounded-2xl p-6 leading-relaxed text-muted-foreground">
                {challenge}
              </li>
            ))}
          </ul>
        </section>
        <section>
          <SectionHeading eyebrow="Solutions" title="Build a more connected operation" align="left" />
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {industry.solutions.map((solution) => {
              return (
                <CardLink
                  key={solution.title}
                  href={`/services/${solution.serviceSlug}`}
                  title={solution.title}
                  description={solution.description}
                />
              );
            })}
          </div>
        </section>
        <section className="grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Considerations" title="Built with your obligations in view" align="left" />
            <ul className="mt-6 space-y-3">
              {industry.regulations.map((item) => (
                <li key={item} className="flex gap-3 text-muted-foreground">
                  <Check className="mt-1 size-4 shrink-0 text-secondary-text" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              Requirements vary by organisation and jurisdiction; final compliance scope is agreed with your advisers.
            </p>
          </div>
          <div>
            <h2 className="font-display text-2xl font-bold text-foreground">Relevant experience</h2>
            <div className="mt-5 space-y-3">
              {relevantStudies.length > 0 ? (
                relevantStudies.map((study) => (
                  <CardLink
                    key={study.slug}
                    href={`/case-studies/${study.slug}`}
                    title={study.title}
                    description="View this illustrative case study."
                  />
                ))
              ) : (
                <p className="rounded-2xl border border-border p-6 leading-relaxed text-muted-foreground">
                  We do not have a published example for this industry yet. Contact us to discuss your use case.
                </p>
              )}
            </div>
          </div>
        </section>
        <section className="mx-auto max-w-4xl">
          <SectionHeading eyebrow="FAQ" title={`${industry.name} FAQ`} />
          <div className="mt-8">
            <FaqList items={industry.faqs} />
          </div>
        </section>
      </div>
      <PageCta />
    </PageShell>
  );
}

function CaseStudiesIndex() {
  return (
    <PageShell
      eyebrow="Case studies"
      title="Examples of the problems we help solve"
      description="These sample scenarios illustrate how we approach common business challenges. Figures, client details and quotes are placeholders, not verified client results."
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="mb-8 rounded-2xl border border-accent/30 bg-accent/5 p-5 text-sm leading-relaxed text-muted-foreground">
          The examples on this page are illustrative only and must not be treated as verified performance claims.
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {caseStudies.map((study) => (
            <CardLink
              key={study.slug}
              href={`/case-studies/${study.slug}`}
              eyebrow="Illustrative example"
              title={study.title}
              description={study.summary}
            />
          ))}
        </div>
      </div>
      <PageCta />
    </PageShell>
  );
}

function CaseStudyDetail({ slug }: { slug: string }) {
  const study = caseStudies.find((entry) => entry.slug === slug);
  if (!study) return null;

  return (
    <PageShell eyebrow="Illustrative case study" title={study.title} description={study.summary}>
      <div className="mx-auto max-w-7xl space-y-12 px-4 py-16 sm:px-6">
        <aside className="rounded-2xl border border-accent/30 bg-accent/5 p-5 text-sm leading-relaxed text-muted-foreground">
          Sample content for layout review. Client name, metrics and quote are placeholders and are not verified results.
        </aside>
        <dl className="grid gap-4 sm:grid-cols-3">
          {study.results.map((result) => (
            <div key={result.label} className="glass rounded-2xl p-6">
              <dt className="text-sm text-muted-foreground">{result.label}</dt>
              <dd className="gradient-text mt-2 font-display text-3xl font-bold">{result.value}</dd>
            </div>
          ))}
        </dl>
        <div className="grid gap-8 md:grid-cols-2">
          <section className="glass rounded-2xl p-7">
            <h2 className="font-display text-xl font-bold text-foreground">The challenge</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">{study.challenge}</p>
          </section>
          <section className="glass rounded-2xl p-7">
            <h2 className="font-display text-xl font-bold text-foreground">The approach</h2>
            <ul className="mt-4 space-y-3">
              {study.solution.map((item) => (
                <li key={item} className="flex gap-3 leading-relaxed text-muted-foreground">
                  <Check className="mt-1 size-4 shrink-0 text-secondary-text" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </section>
        </div>
        <blockquote className="glass rounded-2xl p-7">
          <p className="text-lg leading-relaxed text-foreground">“{study.quote.text}”</p>
          <footer className="mt-4 text-sm text-muted-foreground">{study.quote.author} · placeholder</footer>
        </blockquote>
        <div className="flex flex-wrap gap-3">
          {study.serviceSlugs.map((serviceSlug) => {
            const service = getService(serviceSlug);
            return service ? (
              <Link key={serviceSlug} href={`/services/${serviceSlug}`} className="rounded-full border border-border px-4 py-2 text-sm text-secondary-text hover:bg-elevated">
                {service.name}
              </Link>
            ) : null;
          })}
        </div>
      </div>
      <PageCta />
    </PageShell>
  );
}

function MarketingContent({ slug }: { slug: string }) {
  const page = marketingPages[slug];
  if (!page) return null;

  if (slug === "contact" || slug === "get-a-quote") {
    return (
      <PageShell eyebrow={slug === "contact" ? "Contact" : "Project enquiry"} title={page.title} description={page.description}>
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.2fr_0.8fr]">
          <ContactForm />
          <aside className="glass h-fit rounded-2xl p-7">
            <h2 className="font-display text-xl font-bold text-foreground">Contact details</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              The form opens a message in your email application so you can review it before sending.
            </p>
            <ul className="mt-6 space-y-4 text-sm">
              <li>
                <span className="block text-muted-foreground">Email</span>
                <a className="mt-1 inline-block text-secondary-text hover:underline" href={`mailto:${siteConfig.contact.email}`}>
                  {siteConfig.contact.email}
                </a>
              </li>
              <li>
                <span className="block text-muted-foreground">Phone</span>
                <a className="mt-1 inline-block text-secondary-text hover:underline" href={`tel:${siteConfig.contact.phoneHref}`}>
                  {siteConfig.contact.phone}
                </a>
              </li>
              <li>
                <span className="block text-muted-foreground">Based in</span>
                <span className="mt-1 inline-block text-foreground">
                  {siteConfig.contact.address.locality}, {siteConfig.contact.address.region}
                </span>
              </li>
            </ul>
          </aside>
        </div>
      </PageShell>
    );
  }

  if (slug === "blog") {
    return (
      <PageShell eyebrow="Insights" title={page.title} description={page.description}>
        <div className="mx-auto grid max-w-7xl gap-5 px-4 py-16 sm:grid-cols-2 sm:px-6 lg:grid-cols-3">
          {articles.map((article) => (
            <CardLink
              key={article.slug}
              href={`/blog/${article.slug}`}
              eyebrow="Guide"
              title={article.title}
              description={article.description}
            />
          ))}
        </div>
      </PageShell>
    );
  }

  return (
    <PageShell eyebrow={slug === "ai-solutions" ? "AI & intelligence" : slug === "pricing" ? "Pricing" : "Company"} title={page.title} description={page.description}>
      <div className="mx-auto max-w-7xl space-y-12 px-4 py-16 sm:px-6">
        {slug === "about" && (
          <section>
            <SectionHeading eyebrow="Why AnberTech" title="A partner accountable for the whole outcome" align="left" />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {whyAnberTech.map((reason) => (
                <article key={reason.title} className="glass rounded-2xl p-6">
                  <h2 className="font-display text-lg font-semibold text-foreground">{reason.title}</h2>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{reason.description}</p>
                </article>
              ))}
            </div>
          </section>
        )}
        <div className={slug === "process" ? "grid gap-4 sm:grid-cols-2 lg:grid-cols-3" : "grid gap-4 md:grid-cols-2"}>
          {page.sections.map((section, index) => (
            <section key={section.title} className="glass rounded-2xl p-7">
              {slug === "process" && (
                <span className="gradient-text font-display text-3xl font-bold">{String(index + 1).padStart(2, "0")}</span>
              )}
              <h2 className="mt-2 font-display text-xl font-semibold text-foreground">{section.title}</h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">{section.description}</p>
              {section.items && (
                <ul className="mt-5 space-y-3">
                  {section.items.map((item) => (
                    <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                      <Check className="mt-0.5 size-4 shrink-0 text-secondary-text" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
        {slug === "pricing" && (
          <p className="text-sm leading-relaxed text-muted-foreground">
            We do not publish one-size-fits-all rates: the estimate depends on scope, integrations, delivery risk and team shape. A first conversation is free and does not commit you to a project.
          </p>
        )}
        {slug === "careers" && (
          <p className="text-muted-foreground">
            Write to <a className="text-secondary-text hover:underline" href={`mailto:${siteConfig.contact.email}?subject=${encodeURIComponent("Working with AnberTech")}`}>{siteConfig.contact.email}</a> to start a conversation.
          </p>
        )}
        {(slug === "ai-solutions" || slug === "about") && (
          <div className="flex flex-wrap gap-3">
            {(slug === "ai-solutions" ? services.filter((service) => service.category === "ai") : services.slice(0, 6)).map((service) => (
              <Link key={service.slug} href={`/services/${service.slug}`} className="rounded-full border border-border px-4 py-2 text-sm text-secondary-text hover:bg-elevated">
                {service.name}
              </Link>
            ))}
          </div>
        )}
        {slug.startsWith("privacy") || slug === "terms" || slug === "cookie-policy" ? (
          <p className="border-t border-border pt-6 text-sm text-muted-foreground">
            For questions about this page, contact{" "}
            <a className="text-secondary-text hover:underline" href={`mailto:${siteConfig.contact.email}`}>
              {siteConfig.contact.email}
            </a>
            .
          </p>
        ) : null}
      </div>
      {slug !== "privacy-policy" && slug !== "terms" && slug !== "cookie-policy" && <PageCta />}
    </PageShell>
  );
}

function BlogArticle({ slug }: { slug: string }) {
  const article = articles.find((entry) => entry.slug === slug);
  if (!article) return null;

  return (
    <PageShell eyebrow="Insights" title={article.title} description={article.description}>
      <article className="mx-auto max-w-3xl space-y-10 px-4 py-16 sm:px-6">
        {article.sections.map((section) => (
          <section key={section.title}>
            <h2 className="font-display text-2xl font-bold text-foreground">{section.title}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mt-4 leading-relaxed text-muted-foreground">{paragraph}</p>
            ))}
          </section>
        ))}
        <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-semibold text-secondary-text hover:underline">
          <ChevronRight aria-hidden="true" className="size-4 rotate-180" />
          Back to insights
        </Link>
      </article>
      <PageCta />
    </PageShell>
  );
}

export function isKnownSitePage(segments: string[]) {
  const [section, slug, extra] = segments;
  if (segments.length === 1 && section in marketingPages) return true;
  if (section === "services") {
    return segments.length === 1 || (segments.length === 2 && Boolean(getService(slug)));
  }
  if (section === "industries") {
    return segments.length === 1 || (segments.length === 2 && Boolean(getIndustry(slug)));
  }
  if (section === "case-studies") {
    return segments.length === 1 || (segments.length === 2 && caseStudies.some((study) => study.slug === slug));
  }
  return section === "blog" && (segments.length === 1 || (segments.length === 2 && articles.some((article) => article.slug === slug))) && !extra;
}

export function getSitePageMetadata(segments: string[]) {
  const [section, slug] = segments;
  if (section === "services" && slug) {
    const service = getService(slug);
    return service ? { title: service.name, description: service.summary } : null;
  }
  if (section === "industries" && slug) {
    const industry = getIndustry(slug);
    return industry ? { title: `${industry.name} Solutions`, description: industry.summary } : null;
  }
  if (section === "case-studies" && slug) {
    const study = caseStudies.find((entry) => entry.slug === slug);
    return study ? { title: study.title, description: study.summary } : null;
  }
  if (section === "blog" && slug) {
    const article = articles.find((entry) => entry.slug === slug);
    return article ? { title: article.title, description: article.description } : null;
  }
  if (segments.length === 1 && marketingPages[section]) {
    const page = marketingPages[section];
    return { title: page.title, description: page.description };
  }
  if (section === "services") return { title: "Services", description: "Explore AnberTech's AI, enterprise, digital product and platform services." };
  if (section === "industries") return { title: "Industries", description: "Software solutions tailored to the industries AnberTech serves." };
  if (section === "case-studies") return { title: "Case Studies", description: "Illustrative examples of business challenges AnberTech helps solve." };
  return { title: "Insights", description: "Practical notes on AI, business systems and product delivery." };
}

export function SitePage({ segments }: { segments: string[] }) {
  const [section, slug] = segments;
  if (section === "services") return segments.length === 1 ? <ServicesIndex /> : <ServiceDetail slug={slug} />;
  if (section === "industries") return segments.length === 1 ? <IndustriesIndex /> : <IndustryDetail slug={slug} />;
  if (section === "case-studies") return segments.length === 1 ? <CaseStudiesIndex /> : <CaseStudyDetail slug={slug} />;
  if (section === "blog") return segments.length === 1 ? <MarketingContent slug="blog" /> : <BlogArticle slug={slug} />;
  if (section === "ai-solutions") return <ServicesIndex category="ai" />;
  return <MarketingContent slug={section} />;
}
