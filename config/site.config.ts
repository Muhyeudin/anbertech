/**
 * Single source of truth for company details, contact channels and placeholder
 * stats. Replace every value marked PLACEHOLDER before launch.
 */
export const siteConfig = {
  name: "AnberTech",
  url: "https://anbertech.com",
  locale: "en",
  tagline: "Intelligent Software. Engineered for Growth.",
  description:
    "AnberTech builds AI automation, ERP, CRM, SaaS and custom software that cuts manual work and scales with your business.",

  contact: {
    email: "info@anbertech.com", // PLACEHOLDER
    phone: "+92 311 0706372", // PLACEHOLDER
    phoneHref: "+923110706372", // PLACEHOLDER
    whatsapp: "923110706372", // PLACEHOLDER — digits only, international format
    address: {
      streetAddress: "PLACEHOLDER street address",
      locality: "Faisalabad",
      region: "Punjab, Pakistan",
      postalCode: "38000",
      country: "PK",
    },
  },

  social: {
    linkedin: "https://www.linkedin.com/company/anbertech", // PLACEHOLDER
    // x: "https://x.com/anbertech", // PLACEHOLDER
    // github: "https://github.com/muhyeudin", // PLACEHOLDER
    // youtube: "https://www.youtube.com/@anbertech", // PLACEHOLDER
  },

  calendlyUrl: "https://calendly.com/anbertech92/30min", // PLACEHOLDER

  stats: {
    projectsDelivered: 150, // PLACEHOLDER
    clients: 90, // PLACEHOLDER
    countries: 12, // PLACEHOLDER
    yearsInBusiness: 14, // PLACEHOLDER
    clientSatisfaction: 98, // PLACEHOLDER — percent
  },
} as const;

export type SiteConfig = typeof siteConfig;
