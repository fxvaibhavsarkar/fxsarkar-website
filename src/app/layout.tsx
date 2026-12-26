import type { Metadata, Viewport } from "next";
import { Playfair_Display, Montserrat } from "next/font/google";
import { Preloader } from "@/components/Preloader";
import { getSiteUrl } from "@/lib/site-url";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
  display: "swap",
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Vaibhav SarKar | FXSarKar — Independent Forex Trader & Market Analyst",
    template: "%s | FXSarKar",
  },
  description:
    "Official trading portfolio of Vaibhav SarKar, Founder of FXSarKar. Master The Market. Control The Risk. Build Consistency — Gold (XAUUSD), Forex, Smart Money Concepts, price action and Forex Mastery Program.",
  applicationName: "FXSarKar",
  authors: [{ name: "Vaibhav SarKar", url: siteUrl }],
  creator: "Vaibhav SarKar",
  publisher: "FXSarKar",
  category: "Finance & Trading Education",
  keywords: [
    "FXSarKar",
    "Vaibhav SarKar",
    "Vaibhav SarKar FXSarKar",
    "fxvaibhavsarkar",
    "Forex trader",
    "Market analyst",
    "XAUUSD",
    "Gold analysis",
    "Smart Money Concepts",
    "ICT concepts",
    "price action",
    "market structure",
    "risk management",
    "trade journal",
    "Forex Mastery Program",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: "Vaibhav SarKar | FXSarKar — Independent Forex Trader & Market Analyst",
    description:
      "Master The Market. Control The Risk. Build Consistency. Official trading portfolio, XAUUSD analysis and Forex Mastery Program by Vaibhav SarKar (FXSarKar).",
    url: siteUrl,
    siteName: "FXSarKar",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/hero-trader-bg.jpg",
        width: 1408,
        height: 768,
        alt: "Vaibhav SarKar | FXSarKar — Trade with precision, win with patience",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vaibhav SarKar | FXSarKar — Independent Forex Trader & Market Analyst",
    description:
      "Official trading portfolio and Forex Mastery Program by Vaibhav SarKar, Founder of FXSarKar.",
    images: ["/images/hero-trader-bg.jpg"],
  },
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a0a0a",
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "FXSarKar",
      alternateName: ["FXSarKar — Vaibhav SarKar", "Vaibhav SarKar"],
      description:
        "Official trading portfolio and Forex education platform of Vaibhav SarKar, Founder of FXSarKar.",
      inLanguage: "en",
    },
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "FXSarKar",
      alternateName: "FXSarKar Trading & Education",
      url: siteUrl,
      logo: `${siteUrl}/images/fxsarkar-logo.png`,
      founder: { "@id": `${siteUrl}/#person` },
      sameAs: [
        "https://www.instagram.com/itsvaibhav__555/",
        "https://github.com/fxvaibhavsarkar",
      ],
    },
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: "Vaibhav SarKar",
      alternateName: ["FXSarKar", "fxvaibhavsarkar", "Vaibhav SarKar FXSarKar"],
      url: siteUrl,
      image: `${siteUrl}/images/vaibhav-mentor.jpg`,
      jobTitle: "Independent Forex Trader & Market Analyst",
      worksFor: { "@id": `${siteUrl}/#organization` },
      description:
        "Vaibhav SarKar is the Founder of FXSarKar, an independent Forex trader and market analyst focused on Gold (XAUUSD), Smart Money Concepts, price action and risk management.",
      knowsAbout: [
        "Forex Trading",
        "XAUUSD Gold Analysis",
        "Smart Money Concepts",
        "ICT Trading Concepts",
        "Price Action",
        "Multi-Timeframe Analysis",
        "Risk Management",
      ],
      sameAs: [
        "https://www.instagram.com/itsvaibhav__555/",
        "https://github.com/fxvaibhavsarkar",
      ],
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${montserrat.variable} h-full`}>
      <body className="min-h-full flex flex-col antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <Preloader />
        {children}
      </body>
    </html>
  );
}
