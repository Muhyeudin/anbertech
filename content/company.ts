import type { FaqItem, Step } from "@/content/types";

/* Copy shared across the home, about, process and pricing pages. */

export const whyAnberTech = [
  {
    title: "One partner for the whole stack",
    description: "AI, ERP, CRM, web, mobile and cloud from one team, so you don't coordinate five vendors.",
  },
  {
    title: "Outcomes written into the plan",
    description: "Every engagement starts with the metric we will move, such as hours saved or revenue recovered.",
  },
  {
    title: "Senior engineers only",
    description: "The people who scope your project are the people who build it. No hand-offs to juniors.",
  },
  {
    title: "Secure by default",
    description: "Access control, audit logs, tested backups and documented data handling on every build.",
  },
];

export const processSteps: Step[] = [
  {
    title: "Discover",
    description: "We study your workflows, data and goals, and agree the one metric that defines success.",
  },
  {
    title: "Design",
    description: "We produce the architecture, prototype and delivery plan, and you sign off before we build.",
  },
  {
    title: "Build",
    description: "Two-week sprints deliver working software you can test. Progress is visible every week.",
  },
  {
    title: "Launch",
    description: "Staged rollout, training and monitoring. We stay on call through the first weeks of use.",
  },
  {
    title: "Grow",
    description: "We measure results against the agreed metric and plan the next improvements together.",
  },
];

export const testimonials = [
  {
    quote: "AnberTech replaced three spreadsheets and two legacy tools with one system our whole team uses.",
    author: "Operations Director",
    company: "Sample client, logistics",
  },
  {
    quote: "They understood the compliance constraints on day one and designed around them.",
    author: "CTO",
    company: "Sample client, fintech",
  },
  {
    quote: "Our AI assistant answers policy questions correctly, with citations staff can verify.",
    author: "Clinical Operations Lead",
    company: "Sample client, healthcare",
  },
];

export const techStackGroups = [
  { title: "AI & Data", items: ["OpenAI", "Claude", "LangChain", "PyTorch", "scikit-learn", "Power BI", "dbt", "Snowflake"] },
  { title: "Frontend", items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Flutter", "React Native"] },
  { title: "Backend", items: ["Node.js", "NestJS", "Python", "FastAPI", "PostgreSQL", "Redis", "Kafka"] },
  { title: "Enterprise", items: ["Odoo", "ERPNext", "Salesforce", "HubSpot", "Shopify", "Stripe"] },
  { title: "Cloud & DevOps", items: ["AWS", "Azure", "Google Cloud", "Kubernetes", "Terraform", "GitHub Actions"] },
];

export const trustedTech = [
  "Next.js", "React", "TypeScript", "Python", "OpenAI", "Claude", "LangChain", "PostgreSQL",
  "AWS", "Azure", "Google Cloud", "Kubernetes", "Odoo", "ERPNext", "Salesforce", "HubSpot",
  "Shopify", "Stripe", "Flutter", "Power BI",
];

export const engagementModels = [
  {
    name: "Fixed Price",
    best: "Well-defined projects with a clear scope",
    description: "One agreed scope, one price, and milestone payments tied to working software.",
    points: ["Scope and price agreed upfront", "Milestone-based payments", "Warranty period after launch", "Best for MVPs and defined automations"],
  },
  {
    name: "Dedicated Team",
    best: "Ongoing products and long roadmaps",
    description: "A stable team of engineers, designers and a delivery lead working as an extension of yours.",
    points: ["Monthly capacity commitment", "Scale the team up or down", "Full visibility into sprints", "Best for SaaS and continuous delivery"],
  },
  {
    name: "Time & Material",
    best: "Discovery, evolving scope and support work",
    description: "You pay for the hours our team delivers, with weekly reports and a cap you control.",
    points: ["Flexible scope changes", "Weekly invoices and timesheets", "Optional budget cap", "Best for discovery and maintenance"],
  },
];

export const homeFaqs: FaqItem[] = [
  {
    question: "What does AnberTech build?",
    answer: "We build AI automation and agents, generative AI assistants, machine learning models, ERP and CRM systems, SaaS products, custom software, web and mobile apps, e-commerce stores, cloud infrastructure and data platforms.",
  },
  {
    question: "How do you price projects?",
    answer: "We offer fixed-price, dedicated-team and time-and-material engagements. Most clients start with a short discovery phase, then choose the model that fits the work.",
  },
  {
    question: "How quickly can we start?",
    answer: "Discovery usually begins within a week of your first call. Delivery starts once the plan and budget are agreed.",
  },
  {
    question: "Do we own the code and data?",
    answer: "Yes. You own the source code, data and documentation from day one.",
  },
  {
    question: "Do you work with clients outside Pakistan?",
    answer: "Yes. We work with clients across several countries, in English, with overlapping hours and clear reporting.",
  },
  {
    question: "Can you support a system after launch?",
    answer: "Yes. Our maintenance plans include monitoring, security updates and an SLA for response times.",
  },
];
