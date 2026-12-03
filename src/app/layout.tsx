import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk, Source_Serif_4 } from "next/font/google";
import { SITE } from "@/lib/site";
import "./globals.css";

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["600", "700"],
  display: "swap",
});

const DESCRIPTION =
  "Melbourne finance broker helping Australians secure home loans, refinancing, first home buyer loans, vehicle finance and business lending. 65+ lenders. Free, no-obligation consultation.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Moe Financial — Finance & Mortgage Broker Melbourne",
    template: "%s | Moe Financial",
  },
  description: DESCRIPTION,
  applicationName: SITE.name,
  authors: [{ name: SITE.broker, url: SITE.url }],
  creator: SITE.name,
  publisher: SITE.name,
  formatDetection: { telephone: false },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_AU",
    url: "/",
    siteName: SITE.name,
    title: "Moe Financial — Finance & Mortgage Broker Melbourne",
    description: DESCRIPTION,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Moe Financial — Melbourne Finance Broker" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Moe Financial — Finance & Mortgage Broker Melbourne",
    description: DESCRIPTION,
    images: ["/og-image.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#141A5D",
  width: "device-width",
  initialScale: 1,
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "FinancialService",
  "@id": `${SITE.url}/#business`,
  name: SITE.name,
  alternateName: ["Moe Finance", "Moe Financial Melbourne"],
  description: DESCRIPTION,
  url: SITE.url,
  image: `${SITE.url}/og-image.png`,
  telephone: "+61481293396",
  email: SITE.email,
  sameAs: [SITE.linkedin],
  founder: { "@type": "Person", name: SITE.broker, alternateName: "Moe", jobTitle: "Finance Broker", knowsLanguage: ["en", "ar"] },
  address: { "@type": "PostalAddress", addressLocality: "Melbourne", addressRegion: "VIC", addressCountry: "AU" },
  areaServed: { "@type": "Country", name: "Australia" },
  serviceType: [
    "Home Loans",
    "Refinancing",
    "First Home Buyer Loans",
    "Vehicle Finance",
    "Business Loans",
    "Equipment Finance",
    "Personal Loans",
    "Credit-Impaired Lending",
  ],
  priceRange: "Free consultation",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-AU" className={`${hanken.variable} ${sourceSerif.variable} antialiased`}>
      <body className="min-h-screen flex flex-col">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-white focus:text-[#141A5D] focus:font-semibold focus:shadow-lg"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
