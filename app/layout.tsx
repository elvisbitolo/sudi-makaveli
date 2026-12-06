import type { Metadata, Viewport } from "next";
import "./globals.css";
import { site } from "@/lib/site";

const title = `${site.name} (Sudi Makaveli) — ${site.tagline}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: title,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  category: "music",
  keywords: [
    "Sudi Makaveli",
    "sudi makaveli",
    "Sudi Makaveli music",
    "Sudi Makaveli songs",
    "SuDiMaKaVeLi",
    "SU DI",
    "Kenyan gospel",
    "Kenyan hip hop",
    "urban gospel",
    "Nairobi artist",
    "Ghetto Gospel",
    "Siwachochi",
    "Kijana Ya God",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "profile",
    url: site.url,
    siteName: site.name,
    locale: "en_KE",
    title,
    description: site.description,
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: `${site.name} — ${site.tagline}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: site.description,
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "EO1A_95MmyPuFD2ULeSrZ2xzliMUJEdAWtRmclDUwPo",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0b",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="font-sans">{children}</body>
    </html>
  );
}
