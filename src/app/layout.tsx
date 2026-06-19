import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { business } from "@/lib/business";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const description =
  "Amabze Technolozy is a Bengaluru software studio building custom Android, iOS, and web portals for businesses across India. 6+ years, 4.9★ on Google.";

export const metadata: Metadata = {
  metadataBase: new URL(business.url),
  title: {
    default: "Amabze Technolozy — Custom Software, App & Web Development in Bengaluru",
    template: "%s · Amabze Technolozy",
  },
  description,
  keywords: [
    "Amabze",
    "Amabze Technolozy",
    "software development Bengaluru",
    "Android app development",
    "iOS app development",
    "web portal development",
    "BTM Layout software company",
  ],
  authors: [{ name: business.name }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: business.url,
    siteName: business.name,
    title: "Amabze Technolozy — Custom Software & App Development in Bengaluru",
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Amabze Technolozy — Custom Software & App Development in Bengaluru",
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${business.url}/#organization`,
  name: business.name,
  alternateName: business.shortName,
  description,
  url: business.url,
  telephone: business.phone,
  image: `${business.url}/og.png`,
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: `${business.address.line1}, ${business.address.line2}`,
    addressLocality: business.address.city,
    addressRegion: business.address.state,
    postalCode: business.address.postalCode,
    addressCountry: business.address.country,
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: business.geo.latitude,
    longitude: business.geo.longitude,
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "09:00",
    closes: "18:30",
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: business.rating,
    reviewCount: business.reviewCount,
    bestRating: "5",
  },
  areaServed: "IN",
  knowsAbout: [
    "Android App Development",
    "iOS App Development",
    "Web Portal Development",
    "Custom Web Development",
    "UI/UX Design",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} font-body bg-ink text-text antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
