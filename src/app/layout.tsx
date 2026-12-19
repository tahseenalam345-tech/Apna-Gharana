import type { Metadata } from "next";
import { Marcellus, Inter, Manrope } from "next/font/google";
import Header from "@/components/Header"; import Footer from "@/components/Footer";
import { SITE } from "@/lib/site"; import "./globals.css";
const marcellus = Marcellus({ subsets: ["latin"], weight: "400", variable: "--font-marcellus", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "Apna Gharana Real Estate & Builders — Houses & Plots in Kharian, Sarai Alamgir, New Metro City", template: "%s | Apna Gharana Kharian" },
  description: "Buy, sell, rent and invest in verified houses, plots and commercial property in New Metro City, Grand City, Kharian and Sarai Alamgir. Apna Gharana Real Estate & Builders — Trust, Quality, Deal. Call 0323-1541588.",
  keywords: ["real estate Kharian","property for sale Kharian","New Metro City plots","Grand City Kharian houses","Sarai Alamgir property","5 marla house Kharian","plot on installments Kharian","Apna Gharana"],
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: SITE.name, locale: "en_PK", url: SITE.url,
    title: "Apna Gharana Real Estate & Builders — Kharian & Sarai Alamgir",
    description: "Verified houses, plots & commercial property in New Metro City, Grand City, Kharian and Sarai Alamgir.",
    images: [{ url: SITE.logo, alt: "Apna Gharana Real Estate & Builders logo" }] },
  twitter: { card: "summary_large_image", title: "Apna Gharana Real Estate & Builders", description: "Houses, plots & commercial property in Kharian and Sarai Alamgir.", images: [SITE.logo] },
  robots: { index: true, follow: true },
  icons: { icon: SITE.logo, apple: SITE.logo },
};
const jsonLd = { "@context": "https://schema.org", "@type": "RealEstateAgent", name: SITE.name, alternateName: SITE.urdu,
  slogan: SITE.tagline, url: SITE.url, telephone: `+${SITE.whatsapp}`, email: SITE.email, logo: SITE.logo,
  address: { "@type": "PostalAddress", streetAddress: "Main Boulevard, New Metro City", addressLocality: "Kharian", addressRegion: "Punjab", addressCountry: "PK" },
  areaServed: ["Kharian","Sarai Alamgir","New Metro City","Grand City"], priceRange: "Rs 30,000 – Rs 4.5 Crore" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={`${marcellus.variable} ${inter.variable} ${manrope.variable}`}><body>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}/>
    <Header/><main>{children}</main><Footer/>
  </body></html>;
}
