import React from "react";
import SafeImage from "@/components/SafeImage";
import Link from "next/link";
import { Metadata } from "next";
import { Telescope, MapPin, Sparkles, CheckCircle2, ArrowRight } from "lucide-react";
import { observatoriesData } from "@/data/observatoriesData";
import ObservatoriesMap from "@/components/ObservatoriesMap";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Global & Space Astronomical Observatories Network",
  description: "Explore the world's most powerful ground and space observatories: ALMA Submillimeter Array, W. M. Keck, ESO VLT, Vera C. Rubin LSST, and Chandra X-Ray.",
};

export default function ObservatoriesPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "Global & Space Astronomical Observatories",
    "description": "Scientific network of premier optical, infrared, submillimeter, and high-energy observatories.",
    "url": "https://divanshutora.in/observatories"
  };

  return (
    <div className="py-10 bg-slate-50 min-h-screen">
      <JsonLd schema={jsonLd} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <Breadcrumbs items={[{ label: "Observatories", href: "/observatories" }]} />

        {/* Header */}
        <div className="space-y-4 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-xs font-mono font-bold text-[#A51C30] uppercase">
            <Telescope className="w-3.5 h-3.5" />
            <span>Astronomical Infrastructure</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Global Observatory Network
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Uniting high-altitude mountaintop interferometers with space-based cryogenic apertures across the electromagnetic spectrum—from high-energy X-rays to millimeter radio wavelengths.
          </p>
        </div>

        {/* Interactive Global World Map Component */}
        <ObservatoriesMap />

        {/* Observatories Detailed Cards */}
        <div className="space-y-10 pt-6">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              Observatory Specifications &amp; Instrument Suites
            </h2>
            <span className="text-xs font-mono text-slate-500">{observatoriesData.length} Premier Facilities</span>
          </div>

          <div className="space-y-8">
            {observatoriesData.map((obs) => (
              <div
                key={obs.id}
                id={obs.id}
                className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 scroll-mt-24"
              >
                {/* Image Col */}
                <div className="lg:col-span-5 relative min-h-[280px] lg:min-h-full bg-slate-100 overflow-hidden group">
                  <SafeImage
                    src={obs.image}
                    alt={obs.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-slate-950/80 via-slate-950/20 to-transparent"></div>

                  <div className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-mono font-bold bg-white/95 text-slate-900 shadow-sm">
                    {obs.type}
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <div className="flex items-center gap-1.5 text-xs text-rose-200 font-mono mb-1">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{obs.location}</span>
                    </div>
                    <h3 className="text-xl font-bold leading-tight">{obs.name}</h3>
                  </div>
                </div>

                {/* Details Col */}
                <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-serif">
                      {obs.description}
                    </p>

                    {/* Specs Grid */}
                    <div className="grid grid-cols-2 gap-3 pt-2">
                      {obs.specs.map((sp, idx) => (
                        <div key={idx} className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                          <span className="text-[10px] uppercase font-mono text-slate-400 block">{sp.label}</span>
                          <span className="text-xs sm:text-sm font-bold text-slate-800 font-mono block">{sp.value}</span>
                        </div>
                      ))}
                    </div>

                    {/* Key Discoveries */}
                    <div className="space-y-2 pt-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Pioneering Discoveries:</span>
                      <ul className="space-y-1.5">
                        {obs.keyDiscoveries.map((d, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#A51C30] shrink-0 mt-0.5" />
                            <span>{d}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 font-mono">
                    <span>Partners: {obs.leadInstitutions.join(", ")}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
