/**
 * Sample case studies. Every client name, metric and quote below is PLACEHOLDER
 * content for layout and SEO testing. Replace it with approved client material
 * before launch. The "sample" flag is shown on each page until that happens.
 */
export type CaseStudy = {
  slug: string;
  title: string;
  client: string;
  industrySlug: string;
  serviceSlugs: string[];
  summary: string;
  challenge: string;
  solution: string[];
  results: { value: string; label: string }[];
  quote: { text: string; author: string };
  sample: true;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "ai-invoice-automation",
    title: "AI invoice automation cuts processing time by 70%",
    client: "Sample manufacturing client",
    industrySlug: "manufacturing",
    serviceSlugs: ["ai-automation", "rpa"],
    summary: "An AI agent reads supplier invoices, validates them against purchase orders and posts approved entries to the ERP.",
    challenge: "Accounts payable staff keyed in thousands of invoices a month, and errors delayed supplier payments.",
    solution: [
      "Document AI extracts line items and totals from PDF and scanned invoices.",
      "Rules match each invoice to its purchase order and flag mismatches for review.",
      "Approved invoices post to the ERP with an audit trail.",
    ],
    results: [
      { value: "70%", label: "less time spent on invoice processing" },
      { value: "98%", label: "extraction accuracy on sampled invoices" },
      { value: "3 weeks", label: "from kickoff to pilot in production" },
    ],
    quote: { text: "Our finance team now reviews exceptions instead of typing invoices.", author: "Finance Director (placeholder)" },
    sample: true,
  },
  {
    slug: "healthcare-knowledge-assistant",
    title: "Private AI assistant answers clinical policy questions in seconds",
    client: "Sample multi-site healthcare provider",
    industrySlug: "healthcare",
    serviceSlugs: ["generative-ai-llm", "computer-vision-ocr", "cybersecurity-qa"],
    summary: "A retrieval-based assistant answers staff questions from approved guidelines, with citations and access controls.",
    challenge: "Staff spent significant time searching policy documents across several systems.",
    solution: [
      "Approved documents are indexed with role-based access.",
      "Answers cite the exact section of the source document.",
      "Security testing and audit logging were completed before launch.",
    ],
    results: [
      { value: "5 min to 10 sec", label: "average time to find a policy answer" },
      { value: "0", label: "data incidents in the first year (sample)" },
      { value: "12", label: "clinics onboarded in phase one" },
    ],
    quote: { text: "Staff trust the answers because they can see where each one comes from.", author: "Operations Lead (placeholder)" },
    sample: true,
  },
  {
    slug: "fintech-crm-pipeline",
    title: "A custom CRM gives a fintech lender one view of every deal",
    client: "Sample fintech lender",
    industrySlug: "fintech-banking",
    serviceSlugs: ["crm", "mobile-apps", "ui-ux-design"],
    summary: "A custom pipeline connects marketing, sales and onboarding, with a mobile app for field agents.",
    challenge: "Leads were lost between marketing campaigns and sales follow-up, and reporting was manual.",
    solution: [
      "A custom pipeline replaced three spreadsheets and two legacy tools.",
      "Lead scoring routes high-intent prospects to agents first.",
      "A mobile app lets field agents update deals offline.",
    ],
    results: [
      { value: "+32%", label: "lead-to-application conversion (sample)" },
      { value: "2 days to 15 min", label: "time to produce the monthly pipeline report" },
      { value: "4", label: "countries using one system" },
    ],
    quote: { text: "We finally see the whole funnel without asking three teams for numbers.", author: "Head of Sales (placeholder)" },
    sample: true,
  },
  {
    slug: "retail-erp-rollout",
    title: "Odoo rollout unifies inventory across 14 stores",
    client: "Sample retail chain",
    industrySlug: "retail-ecommerce",
    serviceSlugs: ["erp", "ecommerce", "maintenance-support"],
    summary: "A configured Odoo ERP with e-commerce sync, one inventory view and a managed support plan.",
    challenge: "Stock counts differed between stores and the online shop, causing overselling.",
    solution: [
      "Inventory and orders synchronised between stores and the online shop.",
      "Purchasing and finance connected to one ledger.",
      "A monthly SLA covers updates, monitoring and enhancements.",
    ],
    results: [
      { value: "-60%", label: "overselling incidents (sample)" },
      { value: "1", label: "inventory view across all channels" },
      { value: "5 months", label: "from discovery to full go-live" },
    ],
    quote: { text: "Our stock numbers match across the shop, the stores and the warehouse.", author: "COO (placeholder)" },
    sample: true,
  },
  {
    slug: "saas-multi-tenant-platform",
    title: "Multi-tenant SaaS launches to 200 customers in its first year",
    client: "Sample B2B software startup",
    industrySlug: "education",
    serviceSlugs: ["saas", "web-applications", "staff-augmentation"],
    summary: "An MVP that grew into a multi-tenant platform with subscription billing and tenant-level controls.",
    challenge: "The MVP could not isolate customer data or bill customers automatically.",
    solution: [
      "Tenant isolation and per-tenant configuration were added to the core.",
      "Stripe subscriptions, trials and usage metering were built in.",
      "A dedicated team of four engineers extended the roadmap.",
    ],
    results: [
      { value: "200", label: "paying customers in year one (sample)" },
      { value: "99.9%", label: "uptime over the first year (sample)" },
      { value: "8 weeks", label: "from MVP scope to beta" },
    ],
    quote: { text: "We could onboard a new customer in minutes instead of days.", author: "Founder (placeholder)" },
    sample: true,
  },
  {
    slug: "logistics-data-warehouse",
    title: "Central data warehouse gives a logistics firm live shipment KPIs",
    client: "Sample 3PL logistics provider",
    industrySlug: "logistics",
    serviceSlugs: ["data-engineering-bi", "cloud-devops", "api-integration"],
    summary: "Carrier and warehouse data flows into a governed warehouse with Power BI dashboards.",
    challenge: "Leadership could not see on-time performance until the end of each month.",
    solution: [
      "API and file connectors pull carrier and warehouse data every hour.",
      "Modelled metrics are tested before they reach dashboards.",
      "Infrastructure runs as code with automated deployments.",
    ],
    results: [
      { value: "Hourly", label: "refresh of shipment KPIs (sample)" },
      { value: "-18%", label: "cloud spend after right-sizing (sample)" },
      { value: "1", label: "agreed definition for on-time delivery" },
    ],
    quote: { text: "The numbers finally agree with each other, and we trust them.", author: "Operations Director (placeholder)" },
    sample: true,
  },
  {
    slug: "retail-demand-forecasting",
    title: "Demand forecasting reduces stock-outs by 35% for a regional retailer",
    client: "Sample regional retailer",
    industrySlug: "retail-ecommerce",
    serviceSlugs: ["machine-learning", "data-engineering-bi"],
    summary: "Store-level forecasts guide purchase orders, with weekly retraining and a monitoring dashboard.",
    challenge: "Buyers ordered stock using last year's sales, causing stock-outs during promotions.",
    solution: [
      "Forecasts combine sales history, promotions and seasonality.",
      "Models retrain weekly and report accuracy by store.",
      "Buyers review forecasts inside their existing BI dashboards.",
    ],
    results: [
      { value: "-35%", label: "stock-out rate (sample)" },
      { value: "-12%", label: "excess inventory (sample)" },
      { value: "Weekly", label: "model retraining" },
    ],
    quote: { text: "Buyers now plan around the forecast instead of gut feel.", author: "Head of Buying (placeholder)" },
    sample: true,
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((study) => study.slug === slug);
}
