// filepath: app/layout.tsx
import type { Metadata, Viewport } from "next";
import {
  Caveat,
  JetBrains_Mono,
  Playfair_Display,
  Plus_Jakarta_Sans,
  Beau_Rivage,
} from "next/font/google";
import Footer from "@/components/Footer";
import "./globals.css";

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const serif = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  display: "swap",
});

const beauRivage = Beau_Rivage({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-beau-rivage",
  display: "swap",
});

const SITE_URL = "https://sonbonhb.com";

export const viewport: Viewport = {
  themeColor: "#e7e1d3",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  verification: {
    google: "CplEQZsy2I2ENpP2s9iPlCx9aBTZiRalpB5U2XQYCsQ",
  },
  title: {
    default:
      "SENBON.HB - Hiten Balara | Mechatronics Architect, Robotics R&D & Web Studio",
    template: "%s | SENBON.HB (Hiten Balara)",
  },
  description:
    "Official portfolio and web architecture studio of SENBON.HB (Hiten Balara, formerly Augustus) - Jaipur-based Mechatronics Architect, Robotics R&D Engineer, and Founder of DevSora (AIC MUJ). Creator of RIO, SignifyAI, VISOR, and bespoke Next.js web builds.",
  keywords: [
    "SENBON.HB",
    "sonbonhb.com",
    "Hiten Balara",
    "Augustus",
    "Augustus H.",
    "By Augustus",
    "DevSora",
    "devsora.com",
    "Mechatronics Architect",
    "Robotics Engineer Jaipur",
    "Manipal University Jaipur",
    "AIC MUJ",
    "RIO Open-Source Robotics Framework",
    "SignifyAI",
    "VISOR",
    "Neuraprox",
    "Physical AI",
    "Embedded Systems",
    "Freelance Next.js Developer India",
    "Custom Web Development INR",
  ],
  authors: [{ name: "Hiten Balara (SENBON.HB)", url: SITE_URL }],
  creator: "SENBON.HB - Hiten Balara",
  publisher: "SENBON.HB & DevSora",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "profile",
    firstName: "Hiten",
    lastName: "Balara",
    username: "senbonhb",
    url: SITE_URL,
    siteName: "SENBON.HB - Hiten Balara",
    title:
      "SENBON.HB (Hiten Balara) - Mechatronics Architect, DevSora Founder & Web Studio",
    description:
      "Jaipur-based Mechatronics Architect & Founder of DevSora (AIC MUJ). Building autonomous robotics, physical AI, and high-craft Next.js web experiences.",
    locale: "en_IN",
    images: [
      {
        url: "/hb.png",
        width: 1200,
        height: 630,
        alt: "SENBON.HB - Hiten Balara | Mechatronics Architect & Founder of DevSora",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@byaugustus",
    creator: "@byaugustus",
    title:
      "SENBON.HB (Hiten Balara) - Mechatronics Architect & DevSora Founder",
    description:
      "Mechatronics architect, robotics R&D engineer, and founder of DevSora. Bridging bare-metal hardware, physical AI, and high-craft web engineering.",
    images: ["/hb.png"],
  },
  category: "technology",
};

const jsonLdGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#hiten-balara`,
      name: "Hiten Balara",
      givenName: "Hiten",
      familyName: "Balara",
      alternateName: [
        "SENBON.HB",
        "Senbon HB",
        "Augustus",
        "Augustus H.",
        "By Augustus",
      ],
      url: SITE_URL,
      mainEntityOfPage: {
        "@id": `${SITE_URL}/#webpage`,
      },
      image: `${SITE_URL}/hb.png`,
      email: "mailto:by.augusuts.info@gmail.com",
      jobTitle: [
        "Founder & Mechatronics Architect",
        "Robotics R&D Engineer",
        "Full-Stack Web Architect",
      ],
      description:
        "Hiten Balara, operating under the developer handle SENBON.HB (and formerly Augustus), is a Jaipur-based mechatronics architect, robotics R&D engineer, full-stack web builder, and founder of DevSora.",
      worksFor: [
        { "@id": "https://devsora.com/#organization" },
        { "@id": `${SITE_URL}/#studio` },
      ],
      founder: [
        { "@id": "https://devsora.com/#organization" },
        { "@id": `${SITE_URL}/#studio` },
      ],
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Manipal University Jaipur",
        sameAs: "https://jaipur.manipal.edu/",
      },
      award: [
        "Five-Time Hackathon Winner - School of Computer Science and Engineering, Manipal University Jaipur",
        "MUJHackX Winner - SignifyAI Assistive Sign-Language-to-Voice System",
      ],
      address: {
        "@type": "PostalAddress",
        addressLocality: "Jaipur",
        addressRegion: "Rajasthan",
        addressCountry: "IN",
      },
      nationality: {
        "@type": "Country",
        name: "India",
      },
      knowsAbout: [
        "Mechatronics Engineering",
        "Robotics & Actuator Dynamics",
        "Embedded Systems & RTOS Firmware",
        "Physical AI & Edge Computer Vision",
        "Custom PCB Design & Gate Drivers",
        "Open-Source Robotics (RIO Framework)",
        "Assistive Neural Interfaces (SignifyAI)",
        "Next.js & Full-Stack Web Development",
        "Interactive UI/UX & WebGL",
      ],
      sameAs: [
        "https://devsora.com",
        "https://byaugustus.vercel.app",
        "https://linkedin.com/in/byaugustus",
        "https://github.com/byaugustus",
        "https://x.com/byaugustus",
        "https://leetcode.com/u/by_augustus/",
        "https://www.crunchbase.com/person/hiten-balara",
      ],
    },
    {
      "@type": "Organization",
      "@id": "https://devsora.com/#organization",
      name: "DevSora",
      alternateName: "DevSora Robotics",
      url: "https://devsora.com",
      founder: {
        "@id": `${SITE_URL}/#hiten-balara`,
      },
      description:
        "Deep-tech robotics, autonomous systems, assistive technology, and healthcare biosensing R&D venture founded by Hiten Balara (SENBON.HB) and pre-incubated at Atal Incubation Centre – Manipal University Jaipur (AIC MUJ).",
      location: {
        "@type": "Place",
        name: "Atal Incubation Centre – Manipal University Jaipur (AIC MUJ)",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Jaipur",
          addressRegion: "Rajasthan",
          addressCountry: "IN",
        },
      },
      sameAs: [
        "https://www.linkedin.com/company/devsora/",
        "https://github.com/DevSoraGlobal",
        "https://www.youtube.com/@DevSoraGlobal",
        "https://x.com/DEVSORA_GLOBAL",
        "https://www.instagram.com/devsora_global/",
      ],
    },
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#studio`,
      name: "SENBON.HB Web Architecture & Engineering Studio",
      alternateName: ["SENBON.HB", "By Augustus Studio"],
      url: `${SITE_URL}/hire`,
      founder: {
        "@id": `${SITE_URL}/#hiten-balara`,
      },
      email: "by.augusuts.info@gmail.com",
      priceRange: "₹4,999 – ₹24,999+",
      currenciesAccepted: "INR",
      areaServed: ["IN", "Worldwide"],
      address: {
        "@type": "PostalAddress",
        addressLocality: "Jaipur",
        addressRegion: "Rajasthan",
        addressCountry: "IN",
      },
      description:
        "Bespoke Next.js websites, interactive brand portfolios, and full-stack web applications engineered by Hiten Balara (SENBON.HB) with transparent INR packages and custom scoped builds.",
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "SENBON.HB - Hiten Balara Portfolio & Web Studio",
      alternateName: ["SENBON.HB", "sonbonhb.com"],
      description:
        "Official portfolio, hardware R&D archive, and web development studio of Hiten Balara (SENBON.HB), founder of DevSora.",
      publisher: {
        "@id": `${SITE_URL}/#hiten-balara`,
      },
      inLanguage: "en-IN",
    },
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/#webpage`,
      url: SITE_URL,
      name: "SENBON.HB - Hiten Balara | Mechatronics Architect & Founder of DevSora",
      isPartOf: {
        "@id": `${SITE_URL}/#website`,
      },
      about: {
        "@id": `${SITE_URL}/#hiten-balara`,
      },
      significantLink: [`${SITE_URL}/hire`, "https://devsora.com"],
    },
    {
      "@type": "ItemList",
      name: "Flagship Engineering & Robotics Systems by Hiten Balara (SENBON.HB)",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          item: {
            "@type": "SoftwareApplication",
            name: "RIO Open-Source Robotics Framework",
            applicationCategory: "Robotics & Spatial AI",
            operatingSystem: "Linux, RTOS",
            author: { "@id": `${SITE_URL}/#hiten-balara` },
            publisher: { "@id": "https://devsora.com/#organization" },
            url: "https://devsora.com/projects/rio",
            description:
              "Open-source spatial assistant and custom physical actuator platform engineered to eliminate workspace friction.",
          },
        },
        {
          "@type": "ListItem",
          position: 2,
          item: {
            "@type": "SoftwareApplication",
            name: "SignifyAI (SonoAI)",
            applicationCategory: "Assistive Healthcare AI",
            author: { "@id": `${SITE_URL}/#hiten-balara` },
            publisher: { "@id": "https://devsora.com/#organization" },
            url: "https://devsora.com/projects/signify-ai",
            description:
              "Sub-15ms edge neural sign-language-to-voice translation system delivering real-time conversational speech synthesis.",
          },
        },
        {
          "@type": "ListItem",
          position: 3,
          item: {
            "@type": "SoftwareApplication",
            name: "VISOR Spatial Perception Pipeline",
            applicationCategory: "Autonomous Systems",
            author: { "@id": `${SITE_URL}/#hiten-balara` },
            publisher: { "@id": "https://devsora.com/#organization" },
            url: "https://devsora.com/projects/visor",
            description:
              "Edge-accelerated spatial awareness and real-time point-cloud vectoring running on local silicon.",
          },
        },
        {
          "@type": "ListItem",
          position: 4,
          item: {
            "@type": "SoftwareApplication",
            name: "Neuraprox Biosensing Telemetry",
            applicationCategory: "Healthcare Telemetry",
            author: { "@id": `${SITE_URL}/#hiten-balara` },
            publisher: { "@id": "https://devsora.com/#organization" },
            url: "https://devsora.com/projects/neuraprox",
            description:
              "Non-invasive neural biosensing arrays and high-fidelity physiological signal telemetry.",
          },
        },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${serif.variable} ${mono.variable} ${caveat.variable} ${beauRivage.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdGraph) }}
        />
      </head>
      <body className="antialiased selection:bg-[#DE9E48] selection:text-black">
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}