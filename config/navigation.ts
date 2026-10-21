export type NavLink = {
  label: string;
  href: string;
  description?: string;
};

export type NavGroup = {
  title: string;
  links: NavLink[];
};

export type NavEntry = {
  label: string;
  href: string;
  /** When present, the entry opens a mega menu instead of navigating directly. */
  groups?: NavGroup[];
};

export const serviceGroups: NavGroup[] = [
  {
    title: "AI & Intelligence",
    links: [
      { label: "AI Automation & Agents", href: "/services/ai-automation" },
      { label: "Generative AI & LLMs", href: "/services/generative-ai-llm" },
      { label: "Machine Learning", href: "/services/machine-learning" },
      { label: "Computer Vision & OCR", href: "/services/computer-vision-ocr" },
      { label: "Robotic Process Automation", href: "/services/rpa" },
    ],
  },
  {
    title: "Enterprise Systems",
    links: [
      { label: "ERP Development", href: "/services/erp" },
      { label: "CRM Solutions", href: "/services/crm" },
      { label: "SaaS Product Development", href: "/services/saas" },
      { label: "Custom Software", href: "/services/custom-software" },
      { label: "API & System Integration", href: "/services/api-integration" },
    ],
  },
  {
    title: "Digital Products",
    links: [
      { label: "Web Applications", href: "/services/web-applications" },
      { label: "Mobile Apps", href: "/services/mobile-apps" },
      { label: "E-commerce Solutions", href: "/services/ecommerce" },
      { label: "UI/UX & Product Design", href: "/services/ui-ux-design" },
    ],
  },
  {
    title: "Platform & Delivery",
    links: [
      { label: "Cloud & DevOps", href: "/services/cloud-devops" },
      { label: "Data Engineering & BI", href: "/services/data-engineering-bi" },
      { label: "Cybersecurity & QA", href: "/services/cybersecurity-qa" },
      { label: "Staff Augmentation", href: "/services/staff-augmentation" },
      { label: "Maintenance & Support", href: "/services/maintenance-support" },
    ],
  },
];

export const industryGroups: NavGroup[] = [
  {
    title: "Industries we serve",
    links: [
      { label: "Healthcare", href: "/industries/healthcare" },
      { label: "Fintech & Banking", href: "/industries/fintech-banking" },
      { label: "Retail & E-commerce", href: "/industries/retail-ecommerce" },
      { label: "Manufacturing", href: "/industries/manufacturing" },
      { label: "Education (EdTech)", href: "/industries/education" },
      { label: "Real Estate", href: "/industries/real-estate" },
      { label: "Logistics & Supply Chain", href: "/industries/logistics" },
      { label: "Travel & Hospitality", href: "/industries/travel-hospitality" },
    ],
  },
];

export const primaryNav: NavEntry[] = [
  { label: "Services", href: "/services", groups: serviceGroups },
  { label: "AI Solutions", href: "/ai-solutions" },
  { label: "Industries", href: "/industries", groups: industryGroups },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Pricing", href: "/pricing" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
];

export const footerNav: NavGroup[] = [
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Process", href: "/process" },
      { label: "Careers", href: "/careers" },
      { label: "Blog", href: "/blog" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "AI Solutions", href: "/ai-solutions" },
      { label: "ERP Development", href: "/services/erp" },
      { label: "CRM Solutions", href: "/services/crm" },
      { label: "SaaS Development", href: "/services/saas" },
      { label: "Custom Software", href: "/services/custom-software" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Case Studies", href: "/case-studies" },
      { label: "Pricing", href: "/pricing" },
      { label: "Get a Quote", href: "/get-a-quote" },
    ],
  },
];

export const legalNav: NavLink[] = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Cookie Policy", href: "/cookie-policy" },
];
