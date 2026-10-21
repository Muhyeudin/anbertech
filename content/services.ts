import type { Feature, FaqItem, Step } from "@/content/types";

export type ServiceIcon =
  | "bot"
  | "sparkles"
  | "gauge"
  | "eye"
  | "workflow"
  | "building"
  | "users"
  | "cloud"
  | "smartphone"
  | "shopping"
  | "palette"
  | "plug"
  | "shield"
  | "database"
  | "code"
  | "globe"
  | "cpu"
  | "wrench"
  | "network";

export type ServiceCategory = "ai" | "enterprise" | "digital" | "platform";

export type Service = {
  slug: string;
  name: string;
  category: ServiceCategory;
  icon: ServiceIcon;
  tagline: string;
  summary: string;
  problems: string[];
  features: Feature[];
  techStack: string[];
  process: Step[];
  deliverables: string[];
  faqs: FaqItem[];
  caseStudySlug: string;
};

export const serviceCategoryLabels: Record<ServiceCategory, string> = {
  ai: "AI & Intelligence",
  enterprise: "Enterprise Systems",
  digital: "Digital Products",
  platform: "Platform & Delivery",
};

export const services: Service[] = [
  {
    slug: "ai-automation",
    name: "AI Automation & AI Agents",
    category: "ai",
    icon: "bot",
    tagline: "Cut manual work by up to 70% with AI agents that run your processes.",
    summary:
      "We design autonomous agents and workflow automations that read documents, make routine decisions, and hand off exceptions to your team, with a full audit trail.",
    problems: [
      "Teams re-key the same data between email, spreadsheets and business systems.",
      "Approval chains stall because someone has to read every document by hand.",
      "Growth means hiring for repetitive work instead of higher-value work.",
    ],
    features: [
      { title: "Workflow automation", description: "Connect your apps and trigger multi-step processes without manual handoffs." },
      { title: "Autonomous agents", description: "Agents that plan, call tools and act within rules you set, with human approval gates." },
      { title: "Document processing", description: "Extract, validate and route invoices, contracts and forms automatically." },
      { title: "Monitoring and audit", description: "Every action is logged, measurable and easy to review." },
    ],
    techStack: ["Python", "LangChain", "OpenAI API", "Temporal", "Zapier / n8n", "PostgreSQL"],
    process: [
      { title: "Process audit", description: "We map current workflows and quantify the hours each one costs." },
      { title: "Pilot build", description: "We automate the highest-value workflow first and measure results." },
      { title: "Hardening", description: "Error handling, guardrails and approval rules go live with your team." },
      { title: "Scale and optimise", description: "We add workflows and tune accuracy from production data." },
    ],
    deliverables: ["Process map and ROI model", "Deployed agents or workflows", "Admin dashboard and audit log", "Team training and runbook"],
    faqs: [
      { question: "How long does an AI automation project take?", answer: "A focused pilot usually takes 4 to 6 weeks. Larger rollouts are scoped in phases, each with measurable results." },
      { question: "Will the AI make mistakes?", answer: "Yes, so we design for it. Confidence thresholds route uncertain cases to people, and every decision is logged." },
      { question: "Can it work with our existing software?", answer: "We integrate through APIs, webhooks or, where needed, controlled UI automation." },
    ],
    caseStudySlug: "ai-invoice-automation",
  },
  {
    slug: "generative-ai-llm",
    name: "Generative AI & LLM Integration",
    category: "ai",
    icon: "sparkles",
    tagline: "Private, accurate AI assistants trained on your own knowledge.",
    summary:
      "We build chatbots, retrieval-augmented knowledge bases, AI copilots and fine-tuned models that answer from your documents, data and policies.",
    problems: [
      "Staff spend hours searching wikis, manuals and old tickets for answers.",
      "Generic chatbots hallucinate because they don't know your business.",
      "Sensitive data can't be sent to tools without proper controls.",
    ],
    features: [
      { title: "Custom chatbots", description: "Customer and internal assistants with your brand voice and escalation to humans." },
      { title: "RAG knowledge bases", description: "Answers grounded in your sources, with citations back to the original document." },
      { title: "AI copilots", description: "In-app assistants that draft, summarise and act inside your own product." },
      { title: "Fine-tuning and evaluation", description: "Task-specific models plus automated tests that track accuracy over time." },
    ],
    techStack: ["Claude", "OpenAI", "LlamaIndex", "pgvector", "Pinecone", "FastAPI"],
    process: [
      { title: "Use-case scoping", description: "We pick the questions and tasks that deliver value fastest." },
      { title: "Data preparation", description: "We ingest, clean and index your documents with access controls." },
      { title: "Build and evaluate", description: "We measure answer quality against a test set before launch." },
      { title: "Deploy and monitor", description: "Usage analytics and feedback loops keep answers improving." },
    ],
    deliverables: ["Deployed assistant or copilot", "Indexed knowledge base", "Evaluation report", "Security and data-handling documentation"],
    faqs: [
      { question: "Is our data used to train public models?", answer: "No. We use providers with no-training terms or self-hosted models, and we document where data lives." },
      { question: "What is RAG and do we need it?", answer: "Retrieval-augmented generation lets the model answer from your documents. It is the right choice for most knowledge use cases." },
      { question: "Can you fine-tune a model?", answer: "Yes, when prompting and retrieval are not enough. We start with evaluation to confirm the gain is worth the cost." },
    ],
    caseStudySlug: "healthcare-knowledge-assistant",
  },
  {
    slug: "machine-learning",
    name: "Machine Learning & Predictive Analytics",
    category: "ai",
    icon: "gauge",
    tagline: "Forecast demand, churn and risk before they cost you money.",
    summary:
      "We build and deploy machine learning models for forecasting, classification, recommendation and anomaly detection, wired into the systems where decisions are made.",
    problems: [
      "Inventory is over-stocked in some places and empty in others.",
      "Customer churn is noticed only after the customer has left.",
      "Fraud and anomalies are caught days later, if at all.",
    ],
    features: [
      { title: "Demand forecasting", description: "Accurate short- and long-term forecasts by product, store or region." },
      { title: "Churn and propensity models", description: "Know who is at risk and what action is likely to help." },
      { title: "Anomaly detection", description: "Spot fraud, outages and process drift as they happen." },
      { title: "MLOps", description: "Versioned models, automated retraining and drift monitoring." },
    ],
    techStack: ["Python", "scikit-learn", "XGBoost", "PyTorch", "MLflow", "Airflow"],
    process: [
      { title: "Data assessment", description: "We check data quality and define the decision the model should improve." },
      { title: "Model development", description: "We compare approaches against a clear business metric." },
      { title: "Deployment", description: "Models ship behind APIs or inside your existing dashboards." },
      { title: "Monitoring", description: "Performance is tracked and models are retrained as conditions change." },
    ],
    deliverables: ["Trained and validated models", "Prediction API or dashboard", "Model documentation", "Monitoring and retraining pipeline"],
    faqs: [
      { question: "How much data do we need?", answer: "It depends on the problem. We run a data assessment first and tell you honestly whether the data is enough." },
      { question: "How do you measure success?", answer: "We agree on one business metric before modelling, such as forecast error or churn reduction." },
    ],
    caseStudySlug: "retail-demand-forecasting",
  },
  {
    slug: "computer-vision-ocr",
    name: "Computer Vision & OCR",
    category: "ai",
    icon: "eye",
    tagline: "Turn images, scans and video into structured, usable data.",
    summary:
      "We build vision systems for document capture, quality inspection, object detection and identity checks, with accuracy measured on your real-world samples.",
    problems: [
      "Paper forms and scanned documents are retyped by hand.",
      "Visual quality checks depend on people who tire over a shift.",
      "Video and photo archives are impossible to search.",
    ],
    features: [
      { title: "OCR and document AI", description: "Extract text, tables and key fields from scans, photos and handwriting." },
      { title: "Object detection", description: "Detect products, defects, people or equipment in images and video streams." },
      { title: "Quality inspection", description: "Automated visual checks on production lines with alerts and reports." },
      { title: "Searchable media", description: "Index images and video by content so teams can find what they need." },
    ],
    techStack: ["OpenCV", "PyTorch", "YOLO", "Tesseract", "AWS Textract", "ONNX"],
    process: [
      { title: "Sample review", description: "We test on your actual images to set accuracy targets." },
      { title: "Model training", description: "We train or adapt models on labelled samples from your environment." },
      { title: "Integration", description: "The system connects to your edge devices, cameras or back-office software." },
      { title: "Calibration", description: "We tune thresholds in production and track error rates." },
    ],
    deliverables: ["Vision model and pipeline", "Integration with your systems", "Accuracy report", "Operator guide"],
    faqs: [
      { question: "Does it work on low-quality scans?", answer: "Accuracy depends on source quality. We preprocess images and report accuracy on your samples before you commit." },
      { question: "Can it run on-premise?", answer: "Yes. We deploy to edge devices or your own servers when data must stay local." },
    ],
    caseStudySlug: "healthcare-knowledge-assistant",
  },
  {
    slug: "rpa",
    name: "Robotic Process Automation (RPA)",
    category: "ai",
    icon: "cpu",
    tagline: "Software bots that do the clicking, copying and checking for you.",
    summary:
      "We automate repetitive desktop and web tasks with robots that run around the clock, and we add intelligent document handling where the process needs judgement.",
    problems: [
      "Legacy systems have no APIs, so data moves by manual copy and paste.",
      "Month-end reconciliations take days of repetitive work.",
      "Errors creep in whenever the same task is repeated by hand.",
    ],
    features: [
      { title: "Bot development", description: "Attended and unattended bots for desktop and web applications." },
      { title: "Process orchestration", description: "Schedule, monitor and recover bots from one control room." },
      { title: "Reconciliation", description: "Automated matching of records across systems with exception queues." },
      { title: "Intelligent document processing", description: "Combine RPA with AI to handle unstructured inputs." },
    ],
    techStack: ["UiPath", "Power Automate", "Python", "Selenium", "Azure Document Intelligence"],
    process: [
      { title: "Process discovery", description: "We record and document the steps, exceptions and volumes." },
      { title: "Bot build", description: "Robots are built with error handling and logging from day one." },
      { title: "Testing", description: "We run bots in parallel with humans until output matches." },
      { title: "Operate", description: "Monitoring, versioning and support keep bots reliable." },
    ],
    deliverables: ["Documented process design", "Tested bots", "Orchestration dashboard", "Support runbook"],
    faqs: [
      { question: "Will RPA break when a screen changes?", answer: "It can. We design selectors and checks to be resilient, and we monitor bots so breaks are caught quickly." },
      { question: "RPA or an API integration?", answer: "Use an API when one exists. RPA is the fast option when it does not." },
    ],
    caseStudySlug: "ai-invoice-automation",
  },
  {
    slug: "erp",
    name: "ERP Development & Implementation",
    category: "enterprise",
    icon: "building",
    tagline: "One system of record for inventory, finance, HR and operations.",
    summary:
      "We build custom ERP modules and implement or customise Odoo and ERPNext, so finance, inventory, payroll, manufacturing and supply chain run from one source of truth.",
    problems: [
      "Spreadsheets and disconnected tools give leadership conflicting numbers.",
      "Stock counts, orders and invoices drift apart across departments.",
      "Off-the-shelf software forces the business to change how it works.",
    ],
    features: [
      { title: "Inventory and warehousing", description: "Real-time stock, batch tracking and automated reordering." },
      { title: "Finance and accounting", description: "General ledger, invoicing, tax and multi-currency reporting." },
      { title: "HR and payroll", description: "Employee records, attendance, leave and payroll runs with compliance rules." },
      { title: "Manufacturing and supply chain", description: "Bills of materials, work orders, procurement and supplier management." },
    ],
    techStack: ["Odoo", "ERPNext", "Python", "PostgreSQL", "React", "Docker"],
    process: [
      { title: "Discovery", description: "We map processes, data and reporting needs with department leads." },
      { title: "Design and configuration", description: "We configure the platform or design custom modules around your workflow." },
      { title: "Data migration and testing", description: "Historical data is cleaned, migrated and reconciled." },
      { title: "Go-live and support", description: "Staged rollout, training and ongoing support." },
    ],
    deliverables: ["Configured or custom ERP", "Data migration report", "User training", "Support plan"],
    faqs: [
      { question: "Odoo, ERPNext or a custom build?", answer: "Odoo and ERPNext suit most mid-size businesses. We build custom modules when your process is a competitive advantage." },
      { question: "How long does an ERP implementation take?", answer: "A single-site mid-size rollout usually takes 3 to 6 months, depending on integrations and data quality." },
    ],
    caseStudySlug: "retail-erp-rollout",
  },
  {
    slug: "crm",
    name: "CRM Solutions",
    category: "enterprise",
    icon: "users",
    tagline: "Pipelines your sales team actually uses, connected to marketing and billing.",
    summary:
      "We build custom CRM systems, sales pipelines and marketing automation, and integrate with Salesforce or HubSpot when that is where your team already works.",
    problems: [
      "Sales data lives in personal notes instead of the company system.",
      "Leads are lost between marketing, sales and onboarding.",
      "Reporting takes days and is out of date by the time it arrives.",
    ],
    features: [
      { title: "Custom CRM", description: "Contacts, deals, activities and workflows shaped around your sales process." },
      { title: "Pipeline management", description: "Stages, forecasting and automated follow-up reminders." },
      { title: "Marketing automation", description: "Lead scoring, nurture sequences and campaign attribution." },
      { title: "Salesforce and HubSpot integration", description: "Two-way sync with the tools your team already uses." },
    ],
    techStack: ["Salesforce", "HubSpot", "Node.js", "PostgreSQL", "Next.js", "Zapier"],
    process: [
      { title: "Sales process review", description: "We map stages, roles and reporting needs." },
      { title: "Build and integrate", description: "We configure or build the CRM and connect your data sources." },
      { title: "Adoption", description: "Training and workflow design make the system part of daily work." },
      { title: "Optimise", description: "We review pipeline data and refine automations." },
    ],
    deliverables: ["CRM system or configuration", "Integrations", "Reports and dashboards", "Training materials"],
    faqs: [
      { question: "Should we build or buy a CRM?", answer: "Buy when a standard CRM fits. Build when your sales process is unusual or the licence cost is high at scale." },
      { question: "Can you migrate our existing data?", answer: "Yes. We clean and de-duplicate contacts and deals before migration." },
    ],
    caseStudySlug: "fintech-crm-pipeline",
  },
  {
    slug: "saas",
    name: "SaaS Product Development",
    category: "enterprise",
    icon: "cloud",
    tagline: "From MVP to a multi-tenant product that scales with your customers.",
    summary:
      "We help founders and product teams build SaaS platforms, with multi-tenant architecture, subscription billing, role-based access and the operational basics that investors and customers expect.",
    problems: [
      "The MVP was built fast and now cannot support new customers.",
      "Billing, roles and onboarding are built by hand for each client.",
      "Scaling requires a re-write that the team cannot afford.",
    ],
    features: [
      { title: "MVP to scale", description: "A lean first release with an architecture ready for growth." },
      { title: "Multi-tenant architecture", description: "Isolated data, per-tenant configuration and efficient infrastructure." },
      { title: "Subscriptions and billing", description: "Plans, trials, usage metering and invoicing through Stripe." },
      { title: "Admin and analytics", description: "Tenant management, feature flags and product usage insight." },
    ],
    techStack: ["Next.js", "TypeScript", "PostgreSQL", "Stripe", "AWS", "Terraform"],
    process: [
      { title: "Product discovery", description: "We define the core loop, users and success metrics." },
      { title: "MVP build", description: "Two- to three-week sprints deliver working software to real users." },
      { title: "Platform hardening", description: "Security, multi-tenancy, observability and billing go live." },
      { title: "Growth", description: "We ship features and scale infrastructure with usage." },
    ],
    deliverables: ["Production SaaS platform", "Architecture documentation", "CI/CD pipeline", "Analytics and billing setup"],
    faqs: [
      { question: "How quickly can we launch an MVP?", answer: "Most MVPs reach beta in 8 to 12 weeks, depending on scope." },
      { question: "Do you take equity?", answer: "No. We work on fixed-price, dedicated-team or time-and-material terms." },
    ],
    caseStudySlug: "saas-multi-tenant-platform",
  },
  {
    slug: "custom-software",
    name: "Custom Software Development",
    category: "enterprise",
    icon: "code",
    tagline: "Software built around how your business actually works.",
    summary:
      "We design, build and support custom internal tools, portals and line-of-business systems that replace spreadsheets and fit your processes exactly.",
    problems: [
      "Off-the-shelf tools force awkward workarounds.",
      "Critical processes depend on spreadsheets nobody else understands.",
      "Integrations between tools are fragile and manual.",
    ],
    features: [
      { title: "Internal tools", description: "Operations, approvals and reporting tools built for your team." },
      { title: "Customer portals", description: "Secure self-service areas for clients and partners." },
      { title: "Legacy modernisation", description: "Replace old systems in stages without disrupting operations." },
      { title: "Long-term support", description: "Documented code, automated tests and a maintenance plan." },
    ],
    techStack: ["TypeScript", "Node.js", "Python", "PostgreSQL", "React", "AWS"],
    process: [
      { title: "Requirements", description: "We document workflows, users and constraints." },
      { title: "Prototype", description: "Clickable prototypes validate the design before build." },
      { title: "Build", description: "Agile delivery with working software every sprint." },
      { title: "Launch and support", description: "Deployment, training and ongoing improvements." },
    ],
    deliverables: ["Working software", "Source code and documentation", "Automated tests", "Support agreement"],
    faqs: [
      { question: "Who owns the code?", answer: "You do. You receive the full source code and documentation." },
      { question: "Can you work with our in-house team?", answer: "Yes. We integrate with your developers or fill gaps they cannot cover." },
    ],
    caseStudySlug: "logistics-data-warehouse",
  },
  {
    slug: "api-integration",
    name: "API Development & System Integration",
    category: "enterprise",
    icon: "plug",
    tagline: "Every system talking to every other system, reliably.",
    summary:
      "We design secure REST and GraphQL APIs, and build the integrations that connect your ERP, CRM, payment, logistics and data systems.",
    problems: [
      "Systems exchange data through brittle, undocumented scripts.",
      "Orders or customers are duplicated across platforms.",
      "Partners cannot connect to your business without custom work each time.",
    ],
    features: [
      { title: "API design", description: "Documented, versioned REST and GraphQL APIs with authentication." },
      { title: "System integration", description: "Reliable two-way sync between ERP, CRM, e-commerce and payments." },
      { title: "Event-driven flows", description: "Queues and webhooks that retry safely and keep data consistent." },
      { title: "Partner portals", description: "API keys, usage limits and developer documentation." },
    ],
    techStack: ["Node.js", "NestJS", "GraphQL", "Kafka", "Redis", "OpenAPI"],
    process: [
      { title: "Integration map", description: "We document every system, data flow and failure mode." },
      { title: "API build", description: "Contracts are agreed first, then implemented and tested." },
      { title: "Integration testing", description: "Staging environments validate every flow end to end." },
      { title: "Monitoring", description: "Alerts and dashboards show sync health in real time." },
    ],
    deliverables: ["API documentation", "Integration code", "Monitoring dashboards", "Runbook"],
    faqs: [
      { question: "What happens when a system is down?", answer: "Messages are queued and retried, and failures alert the team with a clear reprocessing path." },
      { question: "Do you support legacy systems?", answer: "Yes, through database connectors, file exchange or an adapter layer." },
    ],
    caseStudySlug: "logistics-data-warehouse",
  },
  {
    slug: "web-applications",
    name: "Web Application Development",
    category: "digital",
    icon: "globe",
    tagline: "Fast, accessible web apps that feel like native software.",
    summary:
      "We build responsive single-page and server-rendered web applications with modern frameworks, strong performance and accessibility built in.",
    problems: [
      "The current web app is slow and hard to maintain.",
      "Users drop off because the experience is confusing on mobile.",
      "Every feature takes too long to ship.",
    ],
    features: [
      { title: "Custom web apps", description: "Dashboards, portals and workflow tools built with React and Next.js." },
      { title: "Performance", description: "Fast load times and smooth interaction on modest devices." },
      { title: "Accessibility", description: "WCAG 2.1 AA compliance tested with automated and manual checks." },
      { title: "Modernisation", description: "Incremental rewrites that keep the business running." },
    ],
    techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "PostgreSQL", "Vercel"],
    process: [
      { title: "UX and scope", description: "We align on users, journeys and the first release." },
      { title: "Build", description: "Feature-by-feature delivery with preview environments." },
      { title: "QA", description: "Automated and manual testing across browsers and devices." },
      { title: "Launch", description: "Monitoring and iterative improvements after release." },
    ],
    deliverables: ["Production web application", "Design system", "Test suite", "Deployment setup"],
    faqs: [
      { question: "Do you build PWAs?", answer: "Yes, where offline use or installation is valuable." },
      { question: "Which frameworks do you use?", answer: "We default to Next.js and React, and choose others when a project needs them." },
    ],
    caseStudySlug: "saas-multi-tenant-platform",
  },
  {
    slug: "mobile-apps",
    name: "Mobile App Development",
    category: "digital",
    icon: "smartphone",
    tagline: "iOS and Android apps from one codebase or two, depending on what fits.",
    summary:
      "We build native and cross-platform mobile apps with Flutter and React Native, with offline support, push notifications and secure backend integration.",
    problems: [
      "Customers want an app, but budgets only allow one codebase.",
      "Existing apps crash or lag on newer devices.",
      "Field teams cannot work without a connection.",
    ],
    features: [
      { title: "Cross-platform apps", description: "One codebase for iOS and Android with Flutter or React Native." },
      { title: "Native apps", description: "Swift or Kotlin when platform features demand it." },
      { title: "Offline-first", description: "Local storage and sync for unreliable networks." },
      { title: "Push and analytics", description: "Notifications, deep links and in-app analytics." },
    ],
    techStack: ["Flutter", "React Native", "Swift", "Kotlin", "Firebase", "Node.js"],
    process: [
      { title: "Strategy", description: "We choose the platform approach based on features and budget." },
      { title: "Design and build", description: "Prototypes first, then iterative development." },
      { title: "Beta testing", description: "TestFlight and Play beta groups test on real devices." },
      { title: "Store release", description: "Store submission, release management and updates." },
    ],
    deliverables: ["App store-ready builds", "Backend API", "Analytics setup", "Release process"],
    faqs: [
      { question: "Flutter or React Native?", answer: "Flutter for highly custom UI, React Native if your team already uses React. We recommend one after discovery." },
      { question: "Do you publish to the stores?", answer: "Yes, including developer account setup and submission." },
    ],
    caseStudySlug: "fintech-crm-pipeline",
  },
  {
    slug: "ecommerce",
    name: "E-commerce Solutions",
    category: "digital",
    icon: "shopping",
    tagline: "Storefronts that sell, from Shopify and WooCommerce to headless commerce.",
    summary:
      "We build and optimise online stores on Shopify and WooCommerce, and design headless commerce architectures for brands that need full control of the experience.",
    problems: [
      "Checkout abandonment is high, especially on mobile.",
      "Inventory and orders are not synced with the back office.",
      "The store cannot handle seasonal traffic spikes.",
    ],
    features: [
      { title: "Shopify and WooCommerce", description: "Store builds, themes, apps and conversion-focused checkout." },
      { title: "Headless commerce", description: "Custom front ends on top of commerce APIs for full design freedom." },
      { title: "Back-office sync", description: "Inventory, orders and invoices flow to your ERP automatically." },
      { title: "Growth tooling", description: "Analytics, A/B testing and marketing integrations." },
    ],
    techStack: ["Shopify", "WooCommerce", "Next.js", "Stripe", "Klaviyo", "Algolia"],
    process: [
      { title: "Commerce audit", description: "We find the largest drop-off points and quick wins." },
      { title: "Build", description: "Store or headless build with performance budgets." },
      { title: "Integration", description: "Payments, shipping, ERP and marketing connected." },
      { title: "Optimise", description: "Continuous testing of pages, checkout and offers." },
    ],
    deliverables: ["Live store", "Integrations", "Analytics dashboard", "Optimisation roadmap"],
    faqs: [
      { question: "Shopify or headless?", answer: "Shopify is faster to launch and sufficient for most brands. Headless suits brands with complex content or unusual experiences." },
      { question: "Can you migrate from another platform?", answer: "Yes. We migrate products, customers, orders and SEO redirects." },
    ],
    caseStudySlug: "retail-erp-rollout",
  },
  {
    slug: "ui-ux-design",
    name: "UI/UX Design & Product Design",
    category: "digital",
    icon: "palette",
    tagline: "Interfaces people understand in seconds and keep using.",
    summary:
      "We research users, design journeys and build interactive prototypes and design systems that developers can implement without guesswork.",
    problems: [
      "Users cannot find the features they pay for.",
      "Designs look good but developers struggle to build them.",
      "Each new screen is designed from scratch.",
    ],
    features: [
      { title: "User research", description: "Interviews, analytics review and usability testing." },
      { title: "Product design", description: "Journeys, wireframes and high-fidelity interfaces." },
      { title: "Prototyping", description: "Interactive prototypes to test before development." },
      { title: "Design systems", description: "Tokens, components and documentation that scale." },
    ],
    techStack: ["Figma", "FigJam", "Storybook", "Design tokens", "Maze"],
    process: [
      { title: "Research", description: "We learn who the users are and where they struggle." },
      { title: "Design", description: "Concepts and flows are tested with real people." },
      { title: "Prototype", description: "Interactive prototypes are validated before build." },
      { title: "Handoff", description: "Specs, tokens and components reach developers in a usable form." },
    ],
    deliverables: ["Research findings", "Interactive prototype", "Design system", "Developer handoff"],
    faqs: [
      { question: "Do you design only, or also build?", answer: "Both. We can design for your team or hand the work to our engineers." },
      { question: "How do you measure design success?", answer: "We track task completion, time on task and conversion before and after release." },
    ],
    caseStudySlug: "fintech-crm-pipeline",
  },
  {
    slug: "cloud-devops",
    name: "Cloud & DevOps",
    category: "platform",
    icon: "cloud",
    tagline: "Reliable infrastructure that deploys safely and scales on demand.",
    summary:
      "We design, migrate and operate cloud infrastructure on AWS, Azure and Google Cloud, with CI/CD pipelines, containers, Kubernetes and infrastructure as code.",
    problems: [
      "Deployments are risky and happen rarely.",
      "Cloud bills grow faster than the business.",
      "Outages are discovered by customers first.",
    ],
    features: [
      { title: "Cloud architecture", description: "Secure, well-architected environments on AWS, Azure or GCP." },
      { title: "CI/CD pipelines", description: "Automated builds, tests and deployments with rollback." },
      { title: "Containers and Kubernetes", description: "Scalable container platforms with autoscaling." },
      { title: "Cost and observability", description: "Usage monitoring, cost controls and alerting." },
    ],
    techStack: ["AWS", "Azure", "GCP", "Kubernetes", "Terraform", "GitHub Actions"],
    process: [
      { title: "Assessment", description: "We review architecture, costs and risks." },
      { title: "Migration or build", description: "Infrastructure is built as code and migrated in stages." },
      { title: "Pipeline setup", description: "Automated delivery with tests and approvals." },
      { title: "Operate", description: "Monitoring, on-call support and cost reviews." },
    ],
    deliverables: ["Infrastructure as code", "CI/CD pipelines", "Monitoring and alerting", "Runbooks"],
    faqs: [
      { question: "Can you reduce our cloud costs?", answer: "In most audits we find savings. We report them with the work needed to capture them." },
      { question: "Do you migrate from on-premise?", answer: "Yes, using a staged migration that keeps systems running." },
    ],
    caseStudySlug: "logistics-data-warehouse",
  },
  {
    slug: "data-engineering-bi",
    name: "Data Engineering & Business Intelligence",
    category: "platform",
    icon: "database",
    tagline: "One trusted source of numbers, with dashboards leaders read every day.",
    summary:
      "We build data pipelines, warehouses and BI dashboards in Power BI and other tools, so decisions rely on consistent, current data.",
    problems: [
      "Each department reports different numbers for the same metric.",
      "Dashboards are built manually and go stale.",
      "Data is locked in systems that cannot be combined.",
    ],
    features: [
      { title: "Data pipelines", description: "Reliable ingestion from your systems into a central warehouse." },
      { title: "Data warehouse", description: "Modelled, tested data designed for analysis." },
      { title: "BI dashboards", description: "Power BI and other dashboards with governed metrics." },
      { title: "Data quality", description: "Automated tests that catch problems before reports break." },
    ],
    techStack: ["Power BI", "dbt", "Snowflake", "BigQuery", "Airflow", "Python"],
    process: [
      { title: "Metrics workshop", description: "We agree on definitions for the numbers that matter." },
      { title: "Pipeline build", description: "Data is ingested, modelled and tested." },
      { title: "Dashboards", description: "Dashboards are designed for the decisions they support." },
      { title: "Governance", description: "Ownership, refresh schedules and quality alerts." },
    ],
    deliverables: ["Data pipelines", "Warehouse models", "Dashboards", "Metric dictionary"],
    faqs: [
      { question: "Which warehouse should we choose?", answer: "It depends on your volume, tools and team. We recommend one after a short assessment." },
      { question: "Can you connect our ERP and CRM?", answer: "Yes. Connecting operational systems is a core part of the work." },
    ],
    caseStudySlug: "logistics-data-warehouse",
  },
  {
    slug: "cybersecurity-qa",
    name: "Cybersecurity & QA/Testing",
    category: "platform",
    icon: "shield",
    tagline: "Secure, tested software that holds up before customers find the gaps.",
    summary:
      "We run security reviews, penetration tests and automated quality assurance, so releases are safer and bugs are caught before users see them.",
    problems: [
      "Security questionnaires from customers cannot be answered confidently.",
      "Releases break existing features.",
      "Manual testing cannot keep up with release speed.",
    ],
    features: [
      { title: "Security assessments", description: "Code review, dependency audits and threat modelling." },
      { title: "Penetration testing", description: "Authorised testing of web, API and mobile applications." },
      { title: "Test automation", description: "Unit, integration and end-to-end suites in your pipeline." },
      { title: "Performance testing", description: "Load tests that show where your system breaks." },
    ],
    techStack: ["Playwright", "Cypress", "OWASP ZAP", "k6", "SonarQube", "Burp Suite"],
    process: [
      { title: "Risk review", description: "We prioritise what matters most for your business." },
      { title: "Testing", description: "Security and quality testing with clear findings." },
      { title: "Remediation support", description: "Engineers help fix the issues we found." },
      { title: "Continuous checks", description: "Tests run on every release." },
    ],
    deliverables: ["Security report", "Test suites", "Remediation plan", "Quality dashboard"],
    faqs: [
      { question: "Do you test only, or fix too?", answer: "Both. We test, report and can implement the fixes." },
      { question: "Is penetration testing authorised?", answer: "Only with written authorisation from your organisation, within an agreed scope." },
    ],
    caseStudySlug: "healthcare-knowledge-assistant",
  },
  {
    slug: "staff-augmentation",
    name: "IT Staff Augmentation & Dedicated Teams",
    category: "platform",
    icon: "users",
    tagline: "Senior engineers who plug into your team and ship from week one.",
    summary:
      "We provide vetted developers, designers, QA engineers and dedicated delivery teams that work in your tools and processes, with flexible terms.",
    problems: [
      "Hiring takes months and the roles stay open.",
      "A project needs skills the team does not have.",
      "Scaling up and down with headcount is slow and expensive.",
    ],
    features: [
      { title: "Vetted engineers", description: "Technical and communication assessments before every placement." },
      { title: "Dedicated teams", description: "A complete, stable team with a delivery lead." },
      { title: "Flexible terms", description: "Scale up or down with a month's notice." },
      { title: "Your tools, your process", description: "Our engineers work inside your repositories and rituals." },
    ],
    techStack: ["Any stack, matched to your project"],
    process: [
      { title: "Brief", description: "We define the skills, seniority and working hours you need." },
      { title: "Shortlist", description: "You meet candidates within days." },
      { title: "Onboarding", description: "Engineers join your channels, repos and processes." },
      { title: "Delivery", description: "Regular reviews keep the team aligned with your goals." },
    ],
    deliverables: ["Placed or dedicated engineers", "Weekly progress reports", "Knowledge handover"],
    faqs: [
      { question: "How fast can someone start?", answer: "Usually within two weeks of your brief." },
      { question: "Can I hire them directly later?", answer: "Yes. Conversion terms are included in the agreement." },
    ],
    caseStudySlug: "saas-multi-tenant-platform",
  },
  {
    slug: "maintenance-support",
    name: "Maintenance & Support (SLA-based)",
    category: "platform",
    icon: "wrench",
    tagline: "Your software stays fast, secure and updated under a clear SLA.",
    summary:
      "We keep your systems running with monitored uptime, bug fixes, security patches, minor enhancements and response times written into the contract.",
    problems: [
      "Nobody owns the software after launch.",
      "Small fixes wait weeks in a queue.",
      "Security patches and library updates fall behind.",
    ],
    features: [
      { title: "SLA-backed support", description: "Defined response and resolution times by severity." },
      { title: "Proactive monitoring", description: "Uptime, error and performance alerts before users notice." },
      { title: "Security and updates", description: "Dependency updates and patching on a fixed schedule." },
      { title: "Enhancement hours", description: "Monthly capacity for new features and improvements." },
    ],
    techStack: ["Datadog", "Sentry", "Grafana", "GitHub", "PagerDuty"],
    process: [
      { title: "Onboarding", description: "We document the system and set up monitoring." },
      { title: "Support desk", description: "Tickets are triaged against the SLA." },
      { title: "Maintenance", description: "Scheduled updates and security patches." },
      { title: "Review", description: "Monthly reports on uptime, tickets and roadmap." },
    ],
    deliverables: ["SLA agreement", "Monitoring dashboards", "Monthly reports", "Maintained codebase"],
    faqs: [
      { question: "What are the response times?", answer: "They are set in your SLA. Critical incidents typically get a response within one hour." },
      { question: "Can you support software you did not build?", answer: "Yes, after a short audit of the codebase and infrastructure." },
    ],
    caseStudySlug: "retail-erp-rollout",
  },
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}
