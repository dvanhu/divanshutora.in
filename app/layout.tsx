import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://divanshutora.in"),
  title: {
    default: "Harvard Astrophysics — Center for Deep Space Research",
    template: "%s | Harvard University Astrophysics"
  },
  description: "Harvard University Center for Astrophysics deep space research platform. Explore deep space missions (Artemis, JWST, Perseverance, Europa Clipper), exoplanetary atmospheres, black hole spacetime physics, gravitational waves, and NASA/ESA public open datasets.",
  keywords: [
    "Harvard University",
    "Harvard Astrophysics",
    "Space Research",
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
  authors: [{ name: "Harvard University Center for Astrophysics" }],
  creator: "Harvard University Department of Astronomy",
  publisher: "Harvard University Open Science Initiative",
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
  alternates: {
    canonical: "https://divanshutora.in/",
    languages: {
      "x-default": "https://divanshutora.in/",
      "fr": "https://fr.divanshutora.in/",
      "de": "https://de.divanshutora.in/",
      "es": "https://es.divanshutora.in/",
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://divanshutora.in",
    siteName: "Harvard University Center for Astrophysics",
    title: "Harvard Astrophysics — Center for Deep Space Research",
    description: "Explore the frontiers of astronomy, deep space telemetry, exoplanetary habitability, and open cosmological datasets.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "Harvard University Deep Space Research Infrared Survey",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Harvard Astrophysics — Center for Deep Space Research",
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
        <meta name="theme-color" content="#A51C30" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
        <link href="https://divanshutora.in/" hrefLang="x-default" rel="alternate" />
        <link href="https://fr.divanshutora.in/" hrefLang="fr" rel="alternate" />
        <link href="https://de.divanshutora.in/" hrefLang="de" rel="alternate" />
        <link href="https://es.divanshutora.in/" hrefLang="es" rel="alternate" />
      </head>
      <body className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans antialiased selection:bg-[#A51C30] selection:text-white">
        <Navbar />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
        
        {/* Multilipi Translation Script */}
        <Script
          src="https://script-cdn.multilipi.com/static/JS/page_translations.js"
          strategy="afterInteractive"
          {...{
            "multilipi-key": "63c942a8-8000-4a86-bcef-62867893fec4",
            "mode": "auto",
            "data-pos-x": "50",
            "data-pos-y": "50",
            "crossOrigin": "anonymous"
          }}
        />
      </body>
    </html>
  );
}
