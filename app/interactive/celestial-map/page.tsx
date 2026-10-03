import React from "react";
import type { Metadata } from "next";
import InteractiveCelestialMap from "@/components/InteractiveCelestialMap";
import Breadcrumbs from "@/components/Breadcrumbs";
import { Compass, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "Interactive Celestial Star Map & Target Finder (RA/Dec)",
  description: "Explore the equatorial coordinate celestial sphere in real time. Pan across Right Ascension and Declination to inspect Sagittarius A*, TRAPPIST-1, M87*, and JWST deep fields.",
};

export default function CelestialMapPage() {
  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <Breadcrumbs
          items={[
            { label: "Interactive Tools", href: "/interactive/calculators" },
            { label: "Celestial Sky Map", href: "/interactive/celestial-map" },
          ]}
        />

        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-xs font-mono font-bold text-[#A51C30] uppercase">
            <Compass className="w-3.5 h-3.5" />
            <span>Equatorial Coordinate Simulator</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            Interactive Celestial Target Map
          </h1>
          <p className="text-slate-600 max-w-3xl text-base sm:text-lg">
            High-precision equatorial coordinate sky sphere for deep-space radio sources, candidate exoplanet systems, and early-universe spectroscopic survey fields.
          </p>
        </div>

        <InteractiveCelestialMap />
      </div>
    </div>
  );
}
