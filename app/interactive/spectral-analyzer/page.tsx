import React from "react";
import { Metadata } from "next";
import { Sparkles, Info } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import InteractiveSpectralViewer from "@/components/InteractiveSpectralViewer";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Atmospheric Spectral Analyzer & Transmission Spectrometer",
  description: "Interactive astronomical spectrometer simulating molecular absorption lines of water vapor, carbon dioxide, methane, ozone, and hydrogen-alpha in exoplanet atmospheres.",
};

export default function SpectralAnalyzerPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "Atmospheric Transmission Spectrometer",
    "applicationCategory": "EducationalApplication",
    "operatingSystem": "Web",
    "description": "Simulate exoplanet transmission spectroscopy and molecular absorption cross-sections."
  };

  return (
    <div className="py-10 bg-slate-50 min-h-screen">
      <JsonLd schema={jsonLd} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Interactive Tools" }, { label: "Spectral Analyzer" }]} />

        {/* Header */}
        <div className="mb-8 space-y-3 max-w-3xl">
          <div className="flex items-center gap-2 text-[#A51C30] text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-4 h-4" />
            <span>Infrared Spectroscopy Lab</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
            Transmission Spectral Analyzer
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">
            Simulate how starlight passes through the outer gaseous envelope of an alien world. Discover why distinct quantum molecular bonds create unique absorption fingerprints.
          </p>
        </div>

        {/* Embedded Analyzer */}
        <div className="mb-12">
          <InteractiveSpectralViewer />
        </div>

        {/* Educational Physics */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-8 bg-white rounded-3xl border border-slate-200 shadow-xs space-y-4">
            <h2 className="text-xl font-bold text-slate-900">How Transmission Spectroscopy Works</h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              When an exoplanet passes in front of its host star (a transit), the planet blocks a portion of the starlight. While the opaque planetary disk blocks all wavelengths equally, the thin transparent atmosphere absorbs light only at specific wavelengths corresponding to the rovibrational quantum transitions of its atmospheric gases.
            </p>
          </div>

          <div className="p-8 bg-white rounded-3xl border border-slate-200 shadow-xs space-y-4">
            <h2 className="text-xl font-bold text-slate-900">The Beer-Lambert Absorption Law</h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              The transmission of monochromatic electromagnetic radiation through an absorbing gas is modeled by the Beer-Lambert relation:
            </p>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 font-mono text-center text-[#A51C30] font-bold">
              I(λ) = I₀(λ) · exp[-σ(λ) · N]
            </div>
            <p className="text-xs text-slate-500">
              Where $σ(λ)$ is the molecular absorption cross-section and $N$ is the column density along the optical line of sight.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
