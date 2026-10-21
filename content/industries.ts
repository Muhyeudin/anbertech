import type { FaqItem } from "@/content/types";

export type Industry = {
  slug: string;
  name: string;
  summary: string;
  challenges: string[];
  solutions: { title: string; description: string; serviceSlug: string }[];
  regulations: string[];
  faqs: FaqItem[];
};

export const industries: Industry[] = [
  {
    slug: "healthcare",
    name: "Healthcare",
    summary:
      "Patient intake, records and billing software that respects privacy rules and reduces paperwork for clinical and administrative staff.",
    challenges: [
      "Intake forms and referrals are re-keyed into several systems.",
      "Billing errors delay payments and frustrate patients.",
      "Staff spend hours searching clinical guidelines and policies.",
    ],
    solutions: [
      { title: "Document capture", description: "OCR pulls data from intake forms and referrals into your records.", serviceSlug: "computer-vision-ocr" },
      { title: "Knowledge assistant", description: "A private assistant answers staff questions from approved guidelines.", serviceSlug: "generative-ai-llm" },
      { title: "Secure custom apps", description: "Patient portals built to access-control and audit standards.", serviceSlug: "custom-software" },
    ],
    regulations: ["HIPAA-aligned data handling", "GDPR where applicable", "Role-based access and audit logs"],
    faqs: [
      { question: "Do you sign a business associate agreement?", answer: "Yes, where a project requires one." },
      { question: "Where is patient data stored?", answer: "In the region and environment you choose, typically your own cloud account." },
    ],
  },
  {
    slug: "fintech-banking",
    name: "Fintech & Banking",
    summary:
      "Secure payment, lending and compliance workflows with the auditability and uptime that financial institutions require.",
    challenges: [
      "Manual KYC and loan document checks slow onboarding.",
      "Reconciliation across ledgers and payment providers is error-prone.",
      "Compliance reporting consumes analyst time every month.",
    ],
    solutions: [
      { title: "Automated KYC", description: "Document extraction and rule-based checks speed up onboarding.", serviceSlug: "rpa" },
      { title: "Fraud and risk models", description: "Machine learning flags anomalous transactions in real time.", serviceSlug: "machine-learning" },
      { title: "Payment integrations", description: "Reliable, idempotent connections to payment providers.", serviceSlug: "api-integration" },
    ],
    regulations: ["PCI DSS scope reduction", "AML and KYC workflow support", "Immutable audit trails"],
    faqs: [
      { question: "Can you work within PCI DSS requirements?", answer: "Yes. We minimise card data scope by using hosted payment fields and tokenisation." },
      { question: "Do you build core banking systems?", answer: "We integrate with core systems and build the layers around them." },
    ],
  },
  {
    slug: "retail-ecommerce",
    name: "Retail & E-commerce",
    summary:
      "Connected stores, inventory and customer data, so every channel shows the same stock and every customer gets the same experience.",
    challenges: [
      "Stock levels differ between the website, stores and warehouse.",
      "Demand swings make ordering stock a guessing game.",
      "Customer data is scattered across channels.",
    ],
    solutions: [
      { title: "Unified commerce", description: "Stores and online sales share one inventory and order system.", serviceSlug: "ecommerce" },
      { title: "Demand forecasting", description: "Forecasts guide purchasing and reduce stock-outs.", serviceSlug: "machine-learning" },
      { title: "Retail ERP", description: "Inventory, purchasing and finance in one system.", serviceSlug: "erp" },
    ],
    regulations: ["PCI DSS for payments", "Consumer data protection rules", "Tax compliance by region"],
    faqs: [
      { question: "Can you connect our POS system?", answer: "Yes. We integrate with common POS platforms through their APIs." },
      { question: "Will forecasts work for seasonal products?", answer: "Yes, when seasonality is in the data. We include it explicitly in the model." },
    ],
  },
  {
    slug: "manufacturing",
    name: "Manufacturing",
    summary:
      "Production, quality and supply chain software that connects the shop floor to the back office in real time.",
    challenges: [
      "Production data is not visible to planners or finance.",
      "Quality defects are found too late.",
      "Supplier orders and deliveries are tracked by email.",
    ],
    solutions: [
      { title: "Manufacturing ERP", description: "Bills of materials, work orders and costing in one system.", serviceSlug: "erp" },
      { title: "Visual quality checks", description: "Cameras detect defects on the line and alert operators.", serviceSlug: "computer-vision-ocr" },
      { title: "Predictive maintenance", description: "Models flag equipment likely to fail before it stops production.", serviceSlug: "machine-learning" },
    ],
    regulations: ["ISO 9001 quality records", "Traceability for regulated products", "Data retention policies"],
    faqs: [
      { question: "Can you connect shop-floor machines?", answer: "Yes, through OPC UA, MQTT or vendor APIs, depending on the equipment." },
      { question: "Do we need new hardware?", answer: "Often not. We start with the sensors and systems you already have." },
    ],
  },
  {
    slug: "education",
    name: "Education (EdTech)",
    summary:
      "Learning platforms, admissions and student management systems that make it easy for learners and staff to succeed.",
    challenges: [
      "Admissions paperwork creates bottlenecks each intake.",
      "Students drop off without early warning signs.",
      "Learning content is hard to find and update.",
    ],
    solutions: [
      { title: "Admissions automation", description: "Applications are checked, scored and routed automatically.", serviceSlug: "ai-automation" },
      { title: "Learning platform", description: "Courses, assessments and progress tracking for learners.", serviceSlug: "saas" },
      { title: "Student success models", description: "Early alerts for students at risk of dropping out.", serviceSlug: "machine-learning" },
    ],
    regulations: ["FERPA and student data privacy", "Accessibility (WCAG 2.1 AA)", "Age-appropriate design standards"],
    faqs: [
      { question: "Can you integrate with our LMS?", answer: "Yes. We connect through LTI, xAPI or the LMS vendor's API." },
      { question: "Is the platform accessible?", answer: "Accessibility is built in from the start and tested before release." },
    ],
  },
  {
    slug: "real-estate",
    name: "Real Estate",
    summary:
      "Property management, listings and CRM tools that help agents close deals and owners see clear performance.",
    challenges: [
      "Leads from portals and ads are not followed up consistently.",
      "Lease and maintenance records live in spreadsheets.",
      "Owners ask for reports that take days to prepare.",
    ],
    solutions: [
      { title: "Real estate CRM", description: "Leads, viewings and deals tracked from first contact to close.", serviceSlug: "crm" },
      { title: "Property management", description: "Leases, maintenance and payments in one system.", serviceSlug: "custom-software" },
      { title: "Owner dashboards", description: "Live occupancy and revenue reporting for owners.", serviceSlug: "data-engineering-bi" },
    ],
    regulations: ["Local tenancy and data rules", "Payment compliance", "Contract record retention"],
    faqs: [
      { question: "Can you integrate with listing portals?", answer: "Yes, through their feeds or APIs where available." },
      { question: "Do you support multiple branches?", answer: "Yes. Multi-branch access control is part of standard builds." },
    ],
  },
  {
    slug: "logistics",
    name: "Logistics & Supply Chain",
    summary:
      "Visibility and automation across warehousing, transport and procurement, so shipments arrive on time and costs stay under control.",
    challenges: [
      "Shipment status is unknown until a customer calls.",
      "Route planning and dispatch are done by hand.",
      "Carrier invoices are checked manually against orders.",
    ],
    solutions: [
      { title: "Shipment tracking", description: "Live status from carriers and warehouses in one dashboard.", serviceSlug: "api-integration" },
      { title: "Invoice automation", description: "Carrier invoices matched to orders automatically.", serviceSlug: "rpa" },
      { title: "Supply chain analytics", description: "Forecasts and warehouse KPIs in a shared BI layer.", serviceSlug: "data-engineering-bi" },
    ],
    regulations: ["Customs documentation standards", "Data residency for shipment records", "Carrier contract terms"],
    faqs: [
      { question: "Can you integrate with our carriers?", answer: "Yes, through carrier APIs, EDI or file exchange." },
      { question: "Can you handle multiple warehouses?", answer: "Yes. Multi-site inventory is a core part of the logistics builds." },
    ],
  },
  {
    slug: "travel-hospitality",
    name: "Travel & Hospitality",
    summary:
      "Booking, revenue and guest experience systems that keep rooms, tours and reservations accurate across every channel.",
    challenges: [
      "Availability is out of sync across booking channels.",
      "Guest requests are handled over email and phone.",
      "Pricing does not respond to demand quickly enough.",
    ],
    solutions: [
      { title: "Channel integration", description: "One inventory feed to every booking channel.", serviceSlug: "api-integration" },
      { title: "Guest AI assistant", description: "Answers common questions and handles simple requests around the clock.", serviceSlug: "generative-ai-llm" },
      { title: "Revenue forecasting", description: "Demand models that inform pricing decisions.", serviceSlug: "machine-learning" },
    ],
    regulations: ["Payment security (PCI DSS)", "Guest data protection", "Local tourism reporting rules"],
    faqs: [
      { question: "Can you connect our property management system?", answer: "Yes, through its API or a certified connector." },
      { question: "Can you build a booking engine?", answer: "Yes, as a custom build or on top of an existing platform." },
    ],
  },
];

export function getIndustry(slug: string) {
  return industries.find((industry) => industry.slug === slug);
}
