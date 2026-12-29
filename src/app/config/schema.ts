// Schema.org JSON-LD definitions for HiveRift (India operations)

export const siteConfig = {
  name: "HiveRift",
  legalName: "HIVERIFT SOFTWARES PRIVATE LIMITED",
  url: "https://hiverift.com",
  logo: "https://hiverift.com/logo.png",
  phone: "+91-88149-30229",
  email: "info@hiverift.com",
  supportEmail: "support@hiverift.com",
  address: {
    streetAddress: "A49, 4th Floor, Block A, CRPF Road, Sector 8, Dwarka",
    addressLocality: "New Delhi",
    addressRegion: "Delhi",
    postalCode: "110077",
    addressCountry: "IN",
  },
  geo: {
    latitude: "28.5750826",
    longitude: "77.0709558",
  },
  socialLinks: [
    "https://www.linkedin.com/company/hiverift-softwares",
    "https://www.facebook.com/hiveriftsoftware",
    "https://www.instagram.com/hiverift.global/",
    "https://youtube.com/@hiveriftsoftwaresprivatelimite",
  ],
};

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": ["ProfessionalService", "LocalBusiness"],
  "@id": "https://hiverift.com/#organization",
  name: siteConfig.legalName,
  legalName: "HiveRift Softwares Pvt. Ltd.",
  foundingDate: "2020",
  alternateName: [siteConfig.name, "HiveRift Softwares"],
  url: "https://hiverift.com/",
  logo: siteConfig.logo,
  image: siteConfig.logo,
  telephone: siteConfig.phone,
  email: siteConfig.email,
  priceRange: "$$",
  description:
    "HIVERIFT SOFTWARES PRIVATE LIMITED (HiveRift) is a software engineering, web development, e-commerce, and digital marketing company in Sector 8, Dwarka, New Delhi.",
  address: {
    "@type": "PostalAddress",
    streetAddress: siteConfig.address.streetAddress,
    addressLocality: siteConfig.address.addressLocality,
    addressRegion: siteConfig.address.addressRegion,
    postalCode: siteConfig.address.postalCode,
    addressCountry: siteConfig.address.addressCountry,
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: siteConfig.geo.latitude,
    longitude: siteConfig.geo.longitude,
  },
  areaServed: [
    { "@type": "Place", name: "Dwarka, New Delhi" },
    { "@type": "City", name: "New Delhi" },
    { "@type": "AdministrativeArea", name: "Delhi NCR" },
  ],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "10:00",
      closes: "19:00",
    },
  ],
  sameAs: siteConfig.socialLinks,
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: siteConfig.phone,
      contactType: "customer service",
      areaServed: "IN",
      availableLanguage: ["en", "hi"],
      email: siteConfig.email,
    },
    {
      "@type": "ContactPoint",
      telephone: siteConfig.phone,
      contactType: "technical support",
      areaServed: "IN",
      availableLanguage: ["en", "hi"],
      email: siteConfig.supportEmail,
    },
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Software, Web Development & Digital Marketing Services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Custom Web Application Development (React & Next.js)",
          url: "https://hiverift.com/services/web-development",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "E-Commerce Storefront Development",
          url: "https://hiverift.com/services/ecommerce",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Custom CRM & ERP Software Solutions",
          url: "https://hiverift.com/services/software-development",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Mobile App Development (iOS & Android)",
          url: "https://hiverift.com/services/mobile-development",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "UI/UX Prototyping & Website Redesign",
          url: "https://hiverift.com/services/ui-ux",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Digital Marketing & SEO Services",
          url: "https://hiverift.com/services/digital-marketing",
        },
      },
    ],
  },
};

export const indiaOperatingEntitySchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": "https://hiverift.com/#org-india",
  name: "HiveRift India",
  parentOrganization: { "@id": "https://hiverift.com/#organization" },
  url: siteConfig.url,
  telephone: siteConfig.phone,
  email: siteConfig.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: siteConfig.address.streetAddress,
    addressLocality: siteConfig.address.addressLocality,
    addressRegion: siteConfig.address.addressRegion,
    postalCode: siteConfig.address.postalCode,
    addressCountry: siteConfig.address.addressCountry,
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: siteConfig.geo.latitude,
    longitude: siteConfig.geo.longitude,
  },
  areaServed: [
    { "@type": "Country", name: "India" },
    { "@type": "City", name: "Delhi" },
    { "@type": "AdministrativeArea", name: "South Delhi" },
    { "@type": "AdministrativeArea", name: "Dwarka" },
    { "@type": "City", name: "Noida" },
    { "@type": "AdministrativeArea", name: "Sector 62 Noida" },
    { "@type": "AdministrativeArea", name: "Sector 18 Noida" },
    { "@type": "City", name: "Gurgaon" },
    { "@type": "City", name: "Gurugram" },
    { "@type": "AdministrativeArea", name: "Cyber City Gurgaon" },
    { "@type": "AdministrativeArea", name: "Udyog Vihar Gurgaon" },
    { "@type": "AdministrativeArea", name: "Delhi NCR" }
  ],
};

export const canadaOperatingEntitySchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://hiverift.com/#org-canada",
  name: "HiveRift Canada",
  parentOrganization: { "@id": "https://hiverift.com/#organization" },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Cambridge",
    addressRegion: "ON",
    addressCountry: "CA",
  },
  areaServed: { "@type": "Country", name: "Canada" },
};

export const localBusinessSchema = organizationSchema;

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://hiverift.com/#website",
  url: siteConfig.url,
  name: siteConfig.name,
  inLanguage: "en-IN",
  publisher: {
    "@id": "https://hiverift.com/#organization",
  },
};

export const servicesSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "Software Engineering & Digital Transformation",
  provider: {
    "@id": "https://hiverift.com/#organization",
  },
  areaServed: [
    { "@type": "Country", name: "India" },
    { "@type": "City", name: "Delhi" },
    { "@type": "AdministrativeArea", name: "South Delhi" },
    { "@type": "AdministrativeArea", name: "Dwarka" },
    { "@type": "City", name: "Noida" },
    { "@type": "AdministrativeArea", name: "Sector 62 Noida" },
    { "@type": "AdministrativeArea", name: "Sector 18 Noida" },
    { "@type": "City", name: "Gurgaon" },
    { "@type": "City", name: "Gurugram" },
    { "@type": "AdministrativeArea", name: "Cyber City Gurgaon" },
    { "@type": "AdministrativeArea", name: "Udyog Vihar Gurgaon" },
    { "@type": "AdministrativeArea", name: "Delhi NCR" }
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "HiveRift Services & Digital Solutions",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Web Development Company in Delhi, Noida & Gurgaon",
          description: "Custom web development, business website design, and WordPress development in South Delhi, Dwarka, Sector 62 Noida, and Cyber City Gurgaon.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Website Development",
          description: "High-performance business websites, web portals, and custom web applications",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "eCommerce Development",
          description: "Modern online store development, payment gateways, and shopping carts",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Digital Marketing & SEO",
          description: "Data-backed SEO, Google Ads, Meta Ads, and performance lead generation",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Mobile App Development",
          description: "iOS and Android app development using modern frameworks",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "AI & Machine Learning Solutions",
          description: "Custom AI model integration, ML pipelines, and automation",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Data Annotation",
          description: "High-quality data labeling and annotation for AI models",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Cloud & DevOps Engineering",
          description: "Cloud infrastructure setup, CI/CD, and deployment automation",
        },
      },
    ],
  },
};


export const createBreadcrumbSchema = (
  items: { name: string; url: string }[]
) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: item.url.startsWith("http")
      ? item.url
      : `${siteConfig.url}${item.url.startsWith("/") ? item.url : `/${item.url}`}`,
  })),
});

export const createFAQSchema = (
  faqs: { question: string; answer: string }[]
) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
});

export const createArticleSchema = (article: {
  title: string;
  description: string;
  url: string;
  image: string;
  datePublished?: string;
  dateModified?: string;
  authorName?: string;
}) => {
  const absoluteUrl = article.url.startsWith("http")
    ? article.url
    : `${siteConfig.url}${article.url.startsWith("/") ? article.url : `/${article.url}`}`;

  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.description,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": absoluteUrl,
    },
    image: article.image,
    author: {
      "@type": "Person",
      name: article.authorName || "HiveRift Team",
    },
    publisher: {
      "@id": "https://hiverift.com/#organization",
    },
  };

  if (article.datePublished) {
    schema.datePublished = article.datePublished;
  }
  if (article.dateModified) {
    schema.dateModified = article.dateModified;
  } else if (article.datePublished) {
    schema.dateModified = article.datePublished;
  }

  return schema;
};

// Clean non-context version of each schema for @graph array
const { "@context": _c1, ...orgSchemaClean } = organizationSchema;
const { "@context": _c4, ...wsSchemaClean } = websiteSchema;

export const combinedJsonLdSchema = {
  "@context": "https://schema.org",
  "@graph": [
    orgSchemaClean,
    wsSchemaClean,
  ],
};



