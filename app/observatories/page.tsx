import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { Telescope, MapPin, Sparkles, CheckCircle2, ArrowRight } from "lucide-react";
import { observatoriesData } from "@/data/observatoriesData";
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Observatories" }]} />

        {/* Header */}
        <div className="mb-12 space-y-4 max-w-3xl">
          <div className="flex items-center gap-2 text-[#A51C30] text-xs font-bold uppercase tracking-wider">
            <Telescope className="w-4 h-4" />
            <span>Astronomical Infrastructure</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
            Global Observatory Network
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">
            Uniting high-altitude mountaintop interferometers with space-based cryogenic apertures across the electromagnetic spectrum—from high-energy X-rays to millimeter radio wavelengths.
          </p>
        </div>

        {/* Observatories List */}
        <div className="space-y-12">
          {observatoriesData.map((obs) => (
            <div
              key={obs.id}
              id={obs.id}
              className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 scroll-mt-24"
            >
              {/* Image Col */}
              <div className="lg:col-span-5 relative min-h-[280px] lg:min-h-full bg-slate-950 overflow-hidden group">
                <Image
                  src={obs.image}
                  alt={obs.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700 opacity-90"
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
                  <h2 className="text-xl font-bold">{obs.name}</h2>
                </div>
              </div>

              {/* Details Col */}
              <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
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

                {/* Footer specs */}
                <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs">
                  <span className="text-slate-500">
                    Lead: <strong className="text-slate-800">{obs.leadInstitutions.join(", ")}</strong>
                  </span>
                  <Link
                    href="/datasets"
                    className="inline-flex items-center gap-1 font-bold text-[#A51C30] hover:text-[#A51C30]"
                  >
                    <span>View Public Archives</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
