import type { Metadata, Viewport } from "next";
import { Newsreader, Hanken_Grotesk } from "next/font/google";
import "./globals.css";

// Self-hosted by next/font: no render-blocking request to Google, no layout shift from font swap.
const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  display: "swap",
  variable: "--font-newsreader",
});
const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-hanken",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#F3EDE4",
};

export const metadata: Metadata = {
  title: "Nivoseas Lighting | Modern & Decorative Lighting — Noida",
  description:
    "Nivoseas Lighting LLP — chandeliers, gate lights, architectural LED panels and LED fans for homes, offices and commercial spaces. Energy-efficient, made in India. Experience center in Sector 104, Noida.",
  keywords: [
    "chandelier",
    "gate light",
    "LED panel",
    "decorative lighting",
    "Noida",
    "Delhi NCR",
    "Nivoseas",
  ],
  openGraph: {
    title: "Nivoseas Lighting | Modern & Decorative Lighting — Noida",
    description:
      "Modern, elegant and functional lighting solutions for homes, offices and commercial spaces.",
    url: "https://nivoseas.com",
    siteName: "Nivoseas Lighting LLP",
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`h-full ${newsreader.variable} ${hanken.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
  {/* LocalBusiness JSON-LD */ }
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{
      __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        name: "Nivoseas Lighting LLP",
        description:
          "Modern, elegant and functional lighting solutions for homes, offices and commercial spaces.",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Khasra No 514, Sector 104",
          addressLocality: "Noida",
          addressRegion: "UP",
          postalCode: "201301",
          addressCountry: "IN",
        },
        telephone: "+91-9990179666",
        email: "nivoseasLLP@gmail.com",
        url: "https://nivoseas.com",
        priceRange: "₹₹",
        openingHours: "Mo-Sa 10:00-19:00",
      }),
    }}
  />
      </head >
    <body className="min-h-full bg-[#F3EDE4] text-[#2A1810] font-sans antialiased" suppressHydrationWarning>
      {children}
    </body>
    </html >
  );
}
