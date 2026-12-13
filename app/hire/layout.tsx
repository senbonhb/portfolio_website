// filepath: app/hire/layout.tsx
import type { Metadata } from "next";

const SITE_URL = "https://sonbonhb.com";

export const metadata: Metadata = {
  title:
    "Hire SENBON.HB Web Studio - INR Web Development Bundles & Custom Builds",
  description:
    "Commission bespoke, high-speed Next.js websites and full-stack web apps built by SENBON.HB (Hiten Balara). Transparent INR packages: Launchpad (₹4,999), Craft Engine (₹12,999), Full-Stack Lab (₹24,999), or Custom Scoped Builds.",
  keywords: [
    "Hire SENBON.HB",
    "Hire Hiten Balara",
    "Freelance Web Developer Jaipur",
    "Next.js Developer India Pricing",
    "Portfolio Website Development INR",
    "Custom Web App Development India",
    "sonbonhb.com hire",
  ],
  alternates: {
    canonical: "/hire",
  },
  openGraph: {
    title:
      "Hire SENBON.HB (Hiten Balara) - Web Studio, INR Bundles & Custom Builds",
    description:
      "Bespoke websites engineered with soul & speed - zero AI-template sludge. Launchpad (₹4,999), Craft Engine (₹12,999), Full-Stack Lab (₹24,999), or Custom Build.",
    url: `${SITE_URL}/hire`,
    siteName: "SENBON.HB - Hiten Balara",
    type: "website",
    images: [
      {
        url: "/hb.png",
        width: 1200,
        height: 630,
        alt: "Hire SENBON.HB Web Studio - INR Packages & Custom Web Builds",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hire SENBON.HB (Hiten Balara) - Web Studio & INR Packages",
    description:
      "Launchpad (₹4,999) · Craft Engine (₹12,999) · Full-Stack Lab (₹24,999) · Custom Scoped Builds.",
    images: ["/hb.png"],
  },
};

const hireGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${SITE_URL}/hire/#service`,
      name: "SENBON.HB Web Architecture & Development Studio",
      serviceType: "Custom Web Design & Full-Stack Next.js Development",
      provider: {
        "@id": `${SITE_URL}/#hiten-balara`,
      },
      brand: {
        "@type": "Brand",
        name: "SENBON.HB",
      },
      areaServed: [
        { "@type": "Country", name: "India" },
        { "@type": "Place", name: "Worldwide" },
      ],
      url: `${SITE_URL}/hire`,
      description:
        "Hand-coded Next.js websites, editorial portfolios, interactive 3D/motion showcases, and full-stack SaaS applications built by Hiten Balara (SENBON.HB).",
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "SENBON.HB Web Development Packages (INR)",
        itemListElement: [
          {
            "@type": "Offer",
            name: "Bundle 01: Launchpad (Starter / Solo 1-Page Flagship)",
            description:
              "Custom single-page portfolio, bio, or product landing page with responsive layout, on-page SEO, OpenGraph card, free .vercel.app deployment, and 1 revision (3–4 days delivery).",
            price: "4999",
            priceCurrency: "INR",
            availability: "https://schema.org/InStock",
            url: `${SITE_URL}/hire#bundles`,
          },
          {
            "@type": "Offer",
            name: "Bundle 02: Craft Engine (Multi-Page Brand World)",
            description:
              "3 to 5 custom-designed pages with bespoke editorial art direction, Framer Motion, MDX blog/case-study engine, 95+ Lighthouse tuning, custom domain hookup, 3 revisions, and 10 days post-launch support (7–10 days delivery).",
            price: "12999",
            priceCurrency: "INR",
            availability: "https://schema.org/InStock",
            url: `${SITE_URL}/hire#bundles`,
          },
          {
            "@type": "Offer",
            name: "Bundle 03: Full-Stack Lab (Product / SaaS Web App)",
            description:
              "Full Next.js + Supabase/Postgres backend architecture, admin panel, user authentication, REST APIs, Razorpay/Stripe integration, 5 revisions, and 21 days priority support (2–3 weeks delivery).",
            price: "24999",
            priceCurrency: "INR",
            availability: "https://schema.org/InStock",
            url: `${SITE_URL}/hire#bundles`,
          },
          {
            "@type": "Offer",
            name: "Custom Build (Scoped to Spec)",
            description:
              "Modular web architecture priced strictly by required pages, APIs, dashboards, or hardware/AI integrations with an itemized upfront quote.",
            priceCurrency: "INR",
            availability: "https://schema.org/InStock",
            url: `${SITE_URL}/hire#project-brief`,
          },
          {
            "@type": "Offer",
            name: "Add-On: 3D / WebGL Interactive Model",
            price: "2499",
            priceCurrency: "INR",
            url: `${SITE_URL}/hire#bundles`,
          },
          {
            "@type": "Offer",
            name: "Add-On: Tactile Sound FX Engine",
            price: "1499",
            priceCurrency: "INR",
            url: `${SITE_URL}/hire#bundles`,
          },
          {
            "@type": "Offer",
            name: "Add-On: Brand & Copy Kit",
            price: "1999",
            priceCurrency: "INR",
            url: `${SITE_URL}/hire#bundles`,
          },
          {
            "@type": "Offer",
            name: "Add-On: 72h Rush Delivery Sprint",
            price: "2999",
            priceCurrency: "INR",
            url: `${SITE_URL}/hire#bundles`,
          },
        ],
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/hire/#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "What are SENBON.HB's web development package prices in INR?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "SENBON.HB offers three fixed-scope INR bundles plus custom quotes: Launchpad (1-page flagship) at ₹4,999 (3–4 days), Craft Engine (3–5 custom pages with motion & CMS) at ₹12,999 (7–10 days), Full-Stack Lab (Next.js + database, auth, admin panel & payments) at ₹24,999 (2–3 weeks), and Custom Builds priced strictly by required modules.",
          },
        },
        {
          "@type": "Question",
          name: "How do payments and project milestones work?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Projects follow a 50% upfront deposit to lock your build slot and 50% upon final launch and source code handoff. Base rates cover standard scope, with an itemized quote provided upfront if extra pages, custom 3D assets, or complex backend integrations are needed.",
          },
        },
        {
          "@type": "Question",
          name: "Can I add 3D models, custom sound effects, or 72-hour rush delivery?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Optional power-ups can be attached to any tier: 3D / WebGL Model (+₹2,499), Tactile Sound FX (+₹1,499), Brand & Copy Kit (+₹1,999), and 72h Rush Delivery (+₹2,999).",
          },
        },
      ],
    },
  ],
};

export default function HireLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(hireGraph) }}
      />
      {children}
    </>
  );
}