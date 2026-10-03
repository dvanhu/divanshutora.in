import React from "react";
import type { Metadata } from "next";
import AstrophysicsCalculators from "@/components/AstrophysicsCalculators";
import SpaceWeatherWidget from "@/components/SpaceWeatherWidget";
import Breadcrumbs from "@/components/Breadcrumbs";
import { Calculator, Cpu, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Astrophysics Observational Calculators & Tools",
  description: "Interactive scientific calculation suite for exoplanet transit spectroscopy, Lambda-CDM cosmological lookback times, and Kerr black hole relativistic spacetime metrics.",
};

export default function CalculatorsPage() {
  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <Breadcrumbs
          items={[
            { label: "Interactive Tools", href: "/interactive/spectral-analyzer" },
            { label: "Astrophysics Calculators", href: "/interactive/calculators" },
          ]}
        />

        {/* Page Header */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-xs font-mono font-bold text-[#A51C30] uppercase">
            <Cpu className="w-3.5 h-3.5" />
            <span>Interactive Computation Suite</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            Scientific Observational Calculators
          </h1>
          <p className="text-slate-600 max-w-3xl text-base sm:text-lg">
            High-precision numerical estimators for observational astrophysics, cosmological expansion lookback chronologies, and general relativistic black hole spacetime horizons.
          </p>
        </div>

        {/* Main Calculators */}
        <AstrophysicsCalculators />

        {/* Space Weather Integration */}
        <SpaceWeatherWidget />
      </div>
    </div>
  );
}
