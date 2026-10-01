import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { 
  Compass, 
  Globe2, 
  CircleDot, 
  Sparkles, 
  Dna, 
  Activity, 
  Sun, 
  Layers, 
  ArrowRight,
  BarChart3
} from "lucide-react";
import { researchData } from "@/data/researchData";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Astrophysics & Cosmology Research Disciplines",
  description: "Explore core astrophysics research fields at Harvard Center for Astrophysics: exoplanetary atmospheres, supermassive black holes, dark matter, ocean worlds astrobiology, gravitational wave astronomy, solar physics, and quantum cosmology.",
};

export default function ResearchPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "Harvard Astrophysics Research Disciplines",
    "description": "Scientific disciplines investigating the fundamental physics and evolution of the universe.",
    "url": "https://divanshutora.in/research"
  };

  return (
    <div className="py-10 bg-slate-50 min-h-screen">
      <JsonLd schema={jsonLd} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Research Disciplines" }]} />

        {/* Header */}
        <div className="mb-12 space-y-4 max-w-3xl">
          <div className="flex items-center gap-2 text-[#A51C30] text-xs font-bold uppercase tracking-wider">
            <Compass className="w-4 h-4" />
            <span>Academic & Observational Divisions</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
            Research Disciplines
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">
            Our multi-disciplinary research programs synthesize observational data from ground and space telescopes with supercomputer hydrodynamical simulations and theoretical astrophysics.
          </p>
        </div>

        {/* Research Topics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {researchData.map((topic) => (
            <div
              key={topic.slug}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-xl bg-rose-50 text-[#A51C30] flex items-center justify-center group-hover:bg-[#A51C30] group-hover:text-white transition">
                    {topic.slug === "exoplanets" && <Globe2 className="w-6 h-6" />}
                    {topic.slug === "black-holes" && <CircleDot className="w-6 h-6" />}
                    {topic.slug === "dark-matter-energy" && <Sparkles className="w-6 h-6" />}
                    {topic.slug === "astrobiology" && <Dna className="w-6 h-6" />}
                    {topic.slug === "gravitational-waves" && <Activity className="w-6 h-6" />}
                    {topic.slug === "solar-physics" && <Sun className="w-6 h-6" />}
                    {topic.slug === "quantum-cosmology" && <Layers className="w-6 h-6" />}
                  </div>
                  <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-1 rounded bg-slate-100 text-slate-600 group-hover:bg-rose-50 group-hover:text-[#A51C30]">
                    {topic.category}
                  </span>
                </div>

                <div>
                  <h2 className="text-xl font-bold text-slate-900 group-hover:text-[#A51C30] transition">
                    {topic.title}
                  </h2>
                  <p className="text-xs text-[#A51C30] font-medium mt-0.5">
                    {topic.subtitle}
                  </p>
                  <p className="text-xs text-slate-600 mt-2 line-clamp-3">
                    {topic.overview}
                  </p>
                </div>

                {/* Key Metrics Mini Grid */}
                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100">
                  {topic.metrics.slice(0, 2).map((m, idx) => (
                    <div key={idx} className="p-2 rounded-lg bg-slate-50 border border-slate-100">
                      <span className="text-[10px] text-slate-400 uppercase font-mono block">{m.label}</span>
                      <span className="text-xs font-bold text-slate-800 font-mono truncate block">{m.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-6 pt-0">
                <Link
                  href={`/research/${topic.slug}`}
                  className="w-full py-2.5 rounded-xl bg-slate-50 hover:bg-[#A51C30] text-slate-700 hover:text-white font-semibold text-xs transition border border-slate-200 hover:border-[#A51C30] flex items-center justify-center gap-2"
                >
                  <span>Explore Research Division</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
