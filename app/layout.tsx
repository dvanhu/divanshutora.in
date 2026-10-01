import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://astronova-research.org"),
  title: {
    default: "AstroNova — Institute for Deep Space Research & Astrophysics",
    template: "%s | AstroNova Deep Space Research"
  },
  description: "Premier open-access astrophysics research platform. Explore deep space missions (Artemis, JWST, Perseverance, Europa Clipper), exoplanetary atmospheres, black hole spacetime physics, gravitational waves, and NASA/ESA public open datasets.",
  keywords: [
    "Space Research",
    "Astrophysics",
    "James Webb Space Telescope",
    "JWST Spectroscopy",
    "Artemis Program",
    "Mars Perseverance",
    "Europa Clipper",
    "Exoplanet Atmospheres",
    "Black Holes",
    "Dark Energy",
    "Gravitational Waves",
    "NASA Open Data",
    "Astronomical Observatories",
    "Cosmology"
  ],
  authors: [{ name: "AstroNova Scientific Consortium" }],
  creator: "AstroNova Institute for Deep Space Research",
  publisher: "AstroNova Open Science Initiative",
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
    type: "website",
    locale: "en_US",
    url: "https://astronova-research.org",
    siteName: "AstroNova Space Research Institute",
    title: "AstroNova — Institute for Deep Space Research & Astrophysics",
    description: "Explore the frontiers of astronomy, deep space telemetry, exoplanetary habitability, and open cosmological datasets.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "AstroNova Space Research Deep Field Infrared",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AstroNova — Institute for Deep Space Research & Astrophysics",
    description: "Open access scientific research on deep space exploration, JWST spectrometry, and cosmological discoveries.",
    images: ["https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80"],
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="theme-color" content="#0284c7" />
      </head>
      <body className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans antialiased selection:bg-sky-500 selection:text-white">
        <Navbar />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
