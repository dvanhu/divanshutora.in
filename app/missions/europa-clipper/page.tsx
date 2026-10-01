import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { Activity, CheckCircle2, Cpu, ArrowRight } from "lucide-react";
import { missionsData } from "@/data/missionsData";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";

const mission = missionsData.find((m) => m.slug === "europa-clipper")!;

export const metadata: Metadata = {
  title: `${mission.title} | Deep Space Mission Dossier`,
  description: mission.description,
};

export default function EuropaClipperPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    "headline": mission.title,
    "description": mission.description,
    "image": mission.heroImage,
    "author": { "@type": "Organization", "name": mission.agency }
  };

  return (
    <div className="py-10 bg-slate-50 min-h-screen">
      <JsonLd schema={jsonLd} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Missions", href: "/missions" }, { label: mission.title }]} />

        {/* Hero Banner */}
        <div className="relative rounded-3xl overflow-hidden bg-slate-950 text-white shadow-2xl mb-12 border border-slate-800">
          <div className="relative h-80 sm:h-96 w-full">
            <Image
              src={mission.heroImage}
              alt={mission.title}
              fill
              priority
              className="object-cover opacity-80"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"></div>

            <div className="absolute top-6 left-6 flex items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-bold font-mono bg-cyan-500/90 text-white backdrop-blur-xs">
                {mission.status}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-mono bg-white/20 text-white backdrop-blur-xs">
                {mission.agency}
              </span>
            </div>

            <div className="absolute bottom-8 left-8 right-8 space-y-2">
              <h1 className="text-3xl sm:text-5xl font-black tracking-tight">{mission.title}</h1>
              <p className="text-sm sm:text-lg text-sky-200 max-w-3xl leading-relaxed">
                {mission.tagline}
              </p>
            </div>
          </div>
        </div>

        {/* Telemetry Metrics Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {mission.telemetry.map((t, idx) => (
            <div key={idx} className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs">
              <span className="text-xs font-mono uppercase tracking-wider text-slate-400 block mb-1">{t.label}</span>
              <span className="text-base sm:text-lg font-bold text-slate-900 font-mono block">{t.value}</span>
            </div>
          ))}
        </div>

        {/* Main Content & Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 space-y-10">
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xs space-y-4">
              <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Investigating Subsurface Ocean Habitability</h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                {mission.description}
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xs space-y-4">
              <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Primary Scientific Investigations</h2>
              <div className="space-y-3">
                {mission.objectives.map((obj, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                    <CheckCircle2 className="w-5 h-5 text-[#A51C30] shrink-0 mt-0.5" />
                    <span className="text-sm text-slate-700 leading-relaxed">{obj}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xs space-y-4">
              <div className="flex items-center gap-2 text-[#A51C30] mb-1">
                <Cpu className="w-5 h-5" />
                <span className="text-xs font-bold uppercase tracking-wider">Ice-Penetrating & Chemical Payloads</span>
              </div>
              <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Key Scientific Instruments</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                {mission.keyInstruments.map((inst, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2">
                    <div className="text-xs font-bold font-mono text-[#A51C30]">{inst.name}</div>
                    <p className="text-xs text-slate-600">{inst.purpose}</p>
                    <div className="text-[10px] text-slate-400 font-mono pt-1 border-t border-slate-200">
                      Manufacturer: {inst.manufacturer}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-6">
            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400">Mission Parameters</h3>
              <div className="space-y-3 text-xs text-slate-600">
                <div className="flex justify-between border-b border-slate-100 pb-2">
                  <span className="text-slate-400">Target Moon:</span>
                  <span className="font-semibold text-slate-900">{mission.target}</span>
                </div>
                <div className="flex justify-between border-b border-slate-100 pb-2">
                  <span className="text-slate-400">Orbital Trajectory:</span>
                  <span className="font-semibold text-slate-900 text-right">{mission.orbitOrLocation}</span>
                </div>
                <div className="flex justify-between border-b border-slate-100 pb-2">
                  <span className="text-slate-400">Program Investment:</span>
                  <span className="font-semibold text-slate-900">{mission.budget}</span>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  href="/research/astrobiology"
                  className="w-full py-2.5 rounded-xl bg-rose-50 text-[#A51C30] font-semibold text-xs flex items-center justify-center gap-2 hover:bg-rose-100 transition"
                >
                  <span>Explore Ocean Worlds Research</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
