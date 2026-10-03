import React from "react";
import Link from "next/link";
import SafeImage from "@/components/SafeImage";
import { Metadata } from "next";
import { Rocket, ArrowRight, Activity, Calendar, MapPin, DollarSign } from "lucide-react";
import { missionsData } from "@/data/missionsData";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Deep Space Missions Directory | Flagship Probes & Telescopes",
  description: "Explore ongoing and upcoming deep space missions including NASA Artemis, James Webb Space Telescope (JWST), Mars Perseverance, Europa Clipper, Voyager 1 & 2, and the Nancy Grace Roman Space Telescope.",
};

export default function MissionsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "Deep Space Exploration Missions Directory",
    "description": "Comprehensive index of interplanetary probes, space telescopes, and crewed lunar campaigns.",
    "url": "https://divanshutora.in/missions"
  };

  return (
    <div className="py-10 bg-slate-50 min-h-screen">
      <JsonLd schema={jsonLd} />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Space Missions" }]} />

        {/* Header */}
        <div className="mb-12 space-y-4 max-w-3xl">
          <div className="flex items-center gap-2 text-[#A51C30] text-xs font-bold uppercase tracking-wider">
            <Rocket className="w-4 h-4" />
            <span>Planetary & Astrophysics Fleet</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
            Deep Space Missions
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">
            From the Sun-Earth L2 Lagrange point to the outer boundaries of the interstellar heliosphere, examine the science payloads, orbital parameters, and discovery archives of humanity&apos;s vanguard spacecraft.
          </p>
        </div>

        {/* Missions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {missionsData.map((mission) => (
            <div
              key={mission.slug}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Hero Image Container */}
                <div className="relative h-56 w-full overflow-hidden bg-slate-100">
                  <SafeImage
                    src={mission.heroImage}
                    alt={mission.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent"></div>

                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-bold font-mono tracking-wider bg-white/95 text-slate-900 shadow-sm flex items-center gap-1.5">
                    <span className={`w-2 h-2 rounded-full ${
                      mission.status === "Active" ? "bg-emerald-500" :
                      mission.status === "En Route" ? "bg-cyan-500" :
                      mission.status === "In Development" ? "bg-amber-500" : "bg-purple-500"
                    }`}></span>
                    {mission.status}
                  </div>

                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-rose-200 block">{mission.agency}</span>
                    <h2 className="text-lg font-bold truncate">{mission.title}</h2>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-4">
                  <p className="text-xs text-slate-600 line-clamp-3">
                    {mission.description}
                  </p>

                  <div className="space-y-2 pt-2 border-t border-slate-100 text-xs text-slate-600">
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1 text-slate-500 font-medium">
                        <Calendar className="w-3.5 h-3.5" /> Launch:
                      </span>
                      <span className="font-mono text-slate-800 font-semibold">{mission.launchDate}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1 text-slate-500 font-medium">
                        <MapPin className="w-3.5 h-3.5" /> Location:
                      </span>
                      <span className="font-mono text-slate-800 font-semibold truncate max-w-[160px]">{mission.orbitOrLocation}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1 text-slate-500 font-medium">
                        <DollarSign className="w-3.5 h-3.5" /> Budget:
                      </span>
                      <span className="font-mono text-slate-800 font-semibold">{mission.budget}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Link */}
              <div className="p-6 pt-0">
                <Link
                  href={`/missions/${mission.slug}`}
                  className="w-full py-2.5 rounded-xl bg-slate-50 hover:bg-[#A51C30] text-slate-700 hover:text-white font-semibold text-xs transition border border-slate-200 hover:border-[#A51C30] flex items-center justify-center gap-2"
                >
                  <span>Explore Full Mission Dossier</span>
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
