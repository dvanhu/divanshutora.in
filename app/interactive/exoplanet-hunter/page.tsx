import React from "react";
import { Metadata } from "next";
import { Eye, Info, CheckCircle2 } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import InteractiveTransitSimulator from "@/components/InteractiveTransitSimulator";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Exoplanet Transit Light Curve & Habitable Zone Simulator",
  description: "Interactive transit photometry simulator calculating transit depths, planetary radii ratios, impact parameters, and habitable zone orbital boundaries.",
};

export default function ExoplanetHunterPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "Exoplanet Transit Photometry Simulator",
    "applicationCategory": "EducationalApplication",
    "operatingSystem": "Web",
    "description": "Calculate exoplanetary transit depths, radii, and orbital durations."
  };

  return (
    <div className="py-10 bg-slate-50 min-h-screen">
      <JsonLd schema={jsonLd} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Interactive Tools" }, { label: "Exoplanet Hunter" }]} />

        {/* Header */}
        <div className="mb-8 space-y-3 max-w-3xl">
          <div className="flex items-center gap-2 text-[#A51C30] text-xs font-bold uppercase tracking-wider">
            <Eye className="w-4 h-4" />
            <span>Photometry Simulator</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
            Exoplanet Transit Hunter
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">
            Model Kepler & TESS transit light curve dips. Adjust host star classification, planetary radius, and orbital geometry to observe parts-per-million photometric variation.
          </p>
        </div>

        {/* Embedded Simulator */}
        <div className="mb-12">
          <InteractiveTransitSimulator />
        </div>

        {/* Educational Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-8 bg-white rounded-3xl border border-slate-200 shadow-xs space-y-4">
            <h2 className="text-xl font-bold text-slate-900">Transit Depth Formulation</h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              For a spherical planet crossing a uniform stellar disk, the fraction of occulted starlight (transit depth $δ$) equals the geometric ratio of their projected surface areas:
            </p>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 font-mono text-center text-[#A51C30] font-bold">
              δ = (R_p / R_★)²
            </div>
            <p className="text-xs text-slate-500">
              An Earth-sized planet transiting a Sun-like star produces a tiny dip of only ~84 parts per million (0.0084%), requiring high-precision space telescopes like Kepler and PLATO.
            </p>
          </div>

          <div className="p-8 bg-white rounded-3xl border border-slate-200 shadow-xs space-y-4">
            <h2 className="text-xl font-bold text-slate-900">Habitable Zone Boundaries</h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              The circumstellar habitable zone (Goldilocks Zone) is the orbital shell where incident stellar flux permits liquid water to persist on a planet&apos;s surface. For M-dwarf stars, this zone lies very close (0.02 to 0.2 AU), causing tidal locking; for G-type stars, it spans roughly 0.95 to 1.4 AU.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
