// Shared SEO helpers: canonical URLs, social tags and structured data.
export const SITE_URL = "https://alloraagent.in";
export const SITE_NAME = "ALLORA";
export const OG_IMAGE = `${SITE_URL}/assets/social/allora-og.jpg`;
export const OG_IMAGE_ALT = "ALLORA – Your personal AI agent. A smarter tomorrow.";
export const LOGO_URL = `${SITE_URL}/assets/brand/allora-logo.png`;
export const PRODUCT_HUNT_URL = "https://www.producthunt.com/products/allora-3";
export const SUPPORT_EMAIL = "allorasupport@gmail.com";
export const LINKEDIN_URL = "https://www.linkedin.com/in/allora-agent-5710a3442/";
export const INSTAGRAM_URL = "https://www.instagram.com/allora_agent?lqvp=Zml4Y2dlMTd1djQz";
export const GITHUB_URL = "https://github.com/surendrarongal74-jpg/allora-agent";
export const CRUNCHBASE_URL = "https://www.crunchbase.com/organization/allora-c65e";
export const SAME_AS = [PRODUCT_HUNT_URL, GITHUB_URL, CRUNCHBASE_URL, LINKEDIN_URL, INSTAGRAM_URL];

export const HOME_TITLE = "ALLORA – Free-to-Use AI Agent With Its Own Computer";
export const HOME_DESCRIPTION =
  "ALLORA is a free-to-use personal AI agent with its own computer. It researches, codes, browses and automates your work. Try it free or get the Android app.";

/** Absolute canonical URL for a site path ("/", "/try", "/more/"). */
export function canonicalUrl(path: string) {
  return SITE_URL + (path.startsWith("/") ? path : `/${path}`);
}

/** Per-page head: title, description, canonical, og:* and twitter:* tags. */
export function seoHead(title: string, description: string, path: string, extraMeta: Record<string, unknown>[] = []) {
  const url = canonicalUrl(path);
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "index, follow" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:image:type", content: "image/jpeg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: OG_IMAGE_ALT },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: OG_IMAGE },
      { name: "twitter:image:alt", content: OG_IMAGE_ALT },
      ...extraMeta,
    ],
    links: [{ rel: "canonical", href: url }],
  };
}

/** BreadcrumbList JSON-LD: Home > page. */
export function breadcrumbJsonLd(name: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "ALLORA", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name, item: canonicalUrl(path) },
    ],
  };
}

/** Title for a secondary page: "<Page> – ALLORA AI Agent". */
export function pageHead(page: string, description: string, path: string, extra: Record<string, unknown>[] = []) {
  return seoHead(`${page} – ALLORA AI Agent`, description, path, [
    { property: "og:type", content: "website" },
    { "script:ld+json": breadcrumbJsonLd(page, path) },
    ...extra,
  ]);
}

export const APK_DOWNLOAD_URL =
  "https://github.com/surendrarongal74-jpg/allora-agent/releases/download/android/allora.apk";

/** MobileApplication JSON-LD for the Android download pages. */
export function androidAppJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "MobileApplication",
    name: "ALLORA AI Agent",
    alternateName: ["ALLORA", "ALLORA AI", "ALLORA Agent"],
    description: HOME_DESCRIPTION,
    operatingSystem: "Android",
    applicationCategory: "ProductivityApplication",
    url: `${SITE_URL}/try`,
    downloadUrl: APK_DOWNLOAD_URL,
    installUrl: `${SITE_URL}/try`,
    image: OG_IMAGE,
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    publisher: { "@type": "Organization", name: SITE_NAME, url: `${SITE_URL}/` },
  };
}

export const HOME_FAQ: { q: string; a: string }[] = [
  {
    q: "Is ALLORA free?",
    a: "Yes. ALLORA is a free AI agent. You can try it in your browser, install the Android app at no cost, or run your own server with the self-hosting guide.",
  },
  {
    q: "Can I self-host ALLORA?",
    a: "Yes. You can run ALLORA on your own server; see the self-hosting guide on this site.",
  },
  {
    q: "What can the ALLORA agent do?",
    a: "Each ALLORA agent has its own computer with a browser, terminal and files, so it can research, write and run code, browse the web and manage files. It works in apps like Telegram, Slack, WhatsApp, GitHub and Gmail, runs routines on a schedule, remembers what matters, and can be extended with skills and plugins.",
  },
  {
    q: "Is ALLORA related to the Allora Network crypto project?",
    a: "No. ALLORA is an independent personal AI agent app. It is unrelated to the Allora Network blockchain project.",
  },
  {
    q: "How do I get the ALLORA Android app?",
    a: "Open the download page at alloraagent.in/try and tap Download ALLORA APK, then open the file on your Android device and follow the install prompts.",
  },
];

export function homeJsonLd() {
  return [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: SITE_NAME,
      alternateName: ["ALLORA AI", "ALLORA AI Agent", "ALLORA Agent", "alloraagent.in"],
      url: `${SITE_URL}/`,
      description: HOME_DESCRIPTION,
      inLanguage: "en",
      publisher: { "@type": "Organization", name: SITE_NAME, url: `${SITE_URL}/` },
    },
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: SITE_NAME,
      alternateName: ["ALLORA AI", "ALLORA AI Agent"],
      description: HOME_DESCRIPTION,
      url: `${SITE_URL}/`,
      logo: LOGO_URL,
      email: SUPPORT_EMAIL,
      sameAs: SAME_AS,
    },
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: "ALLORA AI Agent",
      alternateName: "ALLORA",
      description: HOME_DESCRIPTION,
      applicationCategory: "ProductivityApplication",
      applicationSubCategory: "DeveloperApplication",
      operatingSystem: "Android, Web",
      url: `${SITE_URL}/`,
      downloadUrl: `${SITE_URL}/try`,
      image: OG_IMAGE,
      isAccessibleForFree: true,
      offers: [
        { "@type": "Offer", price: "0", priceCurrency: "INR" },
        { "@type": "Offer", price: "0", priceCurrency: "USD" },
      ],
      sameAs: SAME_AS,
      publisher: { "@type": "Organization", name: SITE_NAME, url: `${SITE_URL}/` },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: HOME_FAQ.map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
  ];
}

export type Faq = { q: string; a: string }[];

export function faqJsonLd(faq: Faq) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
}

/** Head for a landing page: full custom title, description, canonical, og/twitter tags and FAQ JSON-LD. */
export function landingHead(title: string, description: string, path: string, faq: Faq, crumb?: string) {
  return seoHead(title, description, path, [
    { property: "og:type", content: "website" },
    { "script:ld+json": breadcrumbJsonLd(crumb ?? title.split(" – ")[0], path) },
    { "script:ld+json": faqJsonLd(faq) },
    {
      "script:ld+json": {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: title,
        description,
        url: canonicalUrl(path),
        isPartOf: { "@type": "WebSite", name: SITE_NAME, url: `${SITE_URL}/` },
        about: { "@type": "SoftwareApplication", name: "ALLORA AI Agent", operatingSystem: "Android, Web", applicationCategory: "ProductivityApplication", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" } },
      },
    },
  ]);
}
