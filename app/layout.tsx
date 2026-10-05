import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RouteScrollReset from "@/components/RouteScrollReset";

export const metadata: Metadata = {
  metadataBase: new URL("https://divanshutora.in"),
  title: {
    default: "Astrophysics — Center for Deep Space Research",
    template: "%s | Astrophysics"
  },
  description: "Center for Astrophysics & Deep Space Research platform. Explore deep space missions (Artemis, JWST, Perseverance, Europa Clipper), exoplanetary atmospheres, black hole spacetime physics, gravitational waves, and NASA/ESA public open datasets.",
  keywords: [
    "Astrophysics",
    "Deep Space Research",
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
  authors: [{ name: "Center for Astrophysics & Deep Space Research" }],
  creator: "Department of Astronomy",
  publisher: "Astrophysics Open Science Initiative",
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
      "en-gb": "https://divanshutora.in/en-gb/",
      "fr": "https://divanshutora.in/fr/",
      "de": "https://divanshutora.in/de/",
      "nl": "https://divanshutora.in/nl/",
      "es": "https://divanshutora.in/es/",
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://divanshutora.in",
    siteName: "Astrophysics — Center for Deep Space Research",
    title: "Astrophysics — Center for Deep Space Research",
    description: "Explore the frontiers of astronomy, deep space telemetry, exoplanetary habitability, and open cosmological datasets.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "Deep Space Research Infrared Survey",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Astrophysics — Center for Deep Space Research",
    description: "Open access scientific research on deep space exploration, JWST spectrometry, and cosmological discoveries.",
    images: ["https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.png", type: "image/png", sizes: "32x32" },
    ],
    shortcut: "/favicon.ico",
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="theme-color" content="#A51C30" />

        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
        <link href="https://divanshutora.in/" hrefLang="x-default" rel="alternate" />
        <link href="https://divanshutora.in/en-gb/" hrefLang="en-gb" rel="alternate" />
        <link href="https://divanshutora.in/fr/" hrefLang="fr" rel="alternate" />
        <link href="https://divanshutora.in/de/" hrefLang="de" rel="alternate" />
        <link href="https://divanshutora.in/nl/" hrefLang="nl" rel="alternate" />
        <link href="https://divanshutora.in/es/" hrefLang="es" rel="alternate" />
      </head>
      <body className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans antialiased selection:bg-[#A51C30] selection:text-white">
        <RouteScrollReset />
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
            "multilipi-key": "6cfc2a59-50f0-4b66-9c38-b95bccba8418",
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
