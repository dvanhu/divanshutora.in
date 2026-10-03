"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Telescope, MapPin, Eye, Zap, Compass, Activity, ExternalLink, ShieldCheck } from "lucide-react";
import { observatoriesData, Observatory } from "@/data/observatoriesData";

export default function ObservatoriesMap() {
  const [selectedObs, setSelectedObs] = useState<Observatory>(observatoriesData[0]);

  // Coordinate mappings on world projection (approx percentages x: 0-100%, y: 0-100%)
  const pinLocations: Record<string, { x: number; y: number; orbit?: boolean }> = {
    alma: { x: 28, y: 72 }, // Chile
    keck: { x: 14, y: 44 }, // Hawaii
    vlt: { x: 29, y: 73 },  // Chile
    rubin: { x: 30, y: 74 }, // Chile
    chandra: { x: 88, y: 18, orbit: true }, // High Earth Orbit
    jwst: { x: 88, y: 32, orbit: true }, // L2 Orbit
  };

  return (
    <div className="bg-slate-950 text-white rounded-3xl border border-slate-800 shadow-2xl p-6 sm:p-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-950/70 border border-rose-800 text-xs font-mono font-bold text-rose-300 uppercase mb-2">
            <Telescope className="w-3.5 h-3.5" />
            <span>Global Astronomical Infrastructure</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Interactive Global Observatories Map
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Explore premier ground-based high-altitude mountain observatories and space-based Lagrangian survey platforms.
          </p>
        </div>

        {/* Quick Observatory Switcher */}
        <div className="flex flex-wrap gap-1.5 p-1 bg-slate-900 border border-slate-800 rounded-2xl">
          {observatoriesData.map((obs) => (
            <button
              key={obs.id}
              onClick={() => setSelectedObs(obs)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
                selectedObs.id === obs.id
                  ? "bg-[#A51C30] text-white font-bold shadow-sm"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              {obs.name.split("(")[0].trim()}
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid: Interactive Map Graphic + Selected Observatory Dossier */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Col: Stylized World Projection Map */}
        <div className="lg:col-span-7 relative rounded-3xl overflow-hidden border border-slate-800 bg-[#060a13] p-4 sm:p-6 min-h-[340px] flex flex-col justify-between">
          {/* Subtle cosmic grid */}
          <div className="absolute inset-0 cosmic-grid-dark opacity-30 pointer-events-none" />

          <div className="relative flex justify-between items-center text-xs font-mono text-slate-400 pb-2 border-b border-slate-800/80">
            <span>Global Ground &amp; Space Station Array</span>
            <span className="text-emerald-400 flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              All 6 Nodes Active
            </span>
          </div>

          {/* Map Surface Graphic & Pins */}
          <div className="relative h-64 sm:h-72 w-full my-4 flex items-center justify-center">
            {/* Minimalist World Contours Representation */}
            <svg
              viewBox="0 0 800 400"
              className="w-full h-full opacity-30 fill-slate-700 stroke-slate-600 stroke-[0.5]"
            >
              {/* Simplified world map path silhouettes */}
              <path d="M150,80 Q200,60 250,90 T350,110 T300,180 T240,240 T160,200 Z" />
              <path d="M220,220 Q260,200 280,260 T270,340 T230,360 T200,300 Z" />
              <path d="M420,70 Q480,50 560,80 T680,110 T650,220 T500,200 Z" />
              <path d="M440,200 Q500,180 520,260 T510,340 T460,350 T430,280 Z" />
              <path d="M600,260 Q660,240 680,300 T660,350 T600,330 Z" />
            </svg>

            {/* Observatory Pins */}
            {observatoriesData.map((obs) => {
              const coords = pinLocations[obs.id] || { x: 50, y: 50 };
              const isSelected = selectedObs.id === obs.id;

              return (
                <button
                  key={obs.id}
                  onClick={() => setSelectedObs(obs)}
                  style={{ left: `${coords.x}%`, top: `${coords.y}%` }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 group transition-transform ${
                    isSelected ? "scale-125 z-20" : "scale-100 hover:scale-115 z-10"
                  }`}
                >
                  <span className="relative flex h-5 w-5 items-center justify-center">
                    {isSelected && (
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75" />
                    )}
                    <span
                      className={`relative inline-flex rounded-full h-3.5 w-3.5 border-2 ${
                        isSelected
                          ? "bg-[#A51C30] border-white shadow-lg shadow-rose-500/50"
                          : coords.orbit
                          ? "bg-amber-400 border-slate-900"
                          : "bg-cyan-400 border-slate-900"
                      }`}
                    />
                  </span>
                  <span
                    className={`absolute left-1/2 -translate-x-1/2 top-6 px-2 py-0.5 rounded text-[10px] font-mono whitespace-nowrap transition ${
                      isSelected
                        ? "bg-[#A51C30] text-white font-bold shadow-md"
                        : "bg-slate-900/90 text-slate-300 opacity-80 group-hover:opacity-100"
                    }`}
                  >
                    {obs.name.split(" ")[0]}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative flex items-center justify-between text-[11px] font-mono text-slate-500 pt-2 border-t border-slate-800/80">
            <span className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 inline-block" /> Ground-Based Array
            </span>
            <span className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block" /> Space / L2 Orbit
            </span>
          </div>
        </div>

        {/* Right Col: Selected Observatory Detailed Dossier */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-5">
            <div className="space-y-1">
              <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-rose-400 block">
                {selectedObs.type}
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-white leading-tight">
                {selectedObs.name}
              </h3>
              <p className="text-xs text-slate-400 font-mono flex items-center gap-1.5 pt-1">
                <MapPin className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                <span>{selectedObs.location}</span>
              </p>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed font-serif">
              {selectedObs.description}
            </p>

            {/* Key Optical & Aperture Specs */}
            <div className="grid grid-cols-2 gap-2 text-xs font-mono">
              <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800">
                <span className="text-[10px] text-slate-500 block">Primary Aperture</span>
                <span className="text-white font-bold truncate block">{selectedObs.aperture.split("(")[0]}</span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800">
                <span className="text-[10px] text-slate-500 block">Elevation / Orbit</span>
                <span className="text-cyan-400 font-bold truncate block">{selectedObs.elevationOrOrbit}</span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 col-span-2">
                <span className="text-[10px] text-slate-500 block">Wavelength Coverage</span>
                <span className="text-amber-300 font-bold">{selectedObs.wavelength}</span>
              </div>
            </div>

            {/* Key Discoveries */}
            <div className="space-y-2 pt-2 border-t border-slate-800">
              <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider block font-bold">
                Hallmark Scientific Breakthroughs:
              </span>
              <ul className="space-y-1.5 text-xs text-slate-300 font-serif">
                {selectedObs.keyDiscoveries.map((disc, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-[#A51C30] font-bold font-mono">▸</span>
                    <span>{disc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
