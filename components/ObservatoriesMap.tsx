"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Telescope,
  MapPin,
  Eye,
  Zap,
  Compass,
  Activity,
  Radio,
  Satellite,
  Mountain,
  Globe2,
  Layers,
  Sparkles,
  ExternalLink,
  ShieldCheck,
  Maximize2
} from "lucide-react";
import { observatoriesData, Observatory } from "@/data/observatoriesData";

export default function ObservatoriesMap() {
  const [selectedObs, setSelectedObs] = useState<Observatory>(observatoriesData[0]);
  const [hoveredObs, setHoveredObs] = useState<string | null>(null);
  const [showGraticule, setShowGraticule] = useState<boolean>(true);

  // Exact Equirectangular coordinates (lat -> y, lon -> x)
  // y = (90 - lat) / 180 * 100%
  // x = (lon + 180) / 360 * 100%
  const pinDetails: Record<string, { x: number; y: number; latStr: string; lonStr: string; elevation: string; type: string }> = {
    keck: {
      x: 6.81, // 155.47° W
      y: 38.99, // 19.82° N
      latStr: "19° 49' N",
      lonStr: "155° 28' W",
      elevation: "4,145 m",
      type: "Ground-Based Optical/IR",
    },
    alma: {
      x: 31.18, // 67.75° W
      y: 62.79, // 23.02° S
      latStr: "23° 01' S",
      lonStr: "67° 45' W",
      elevation: "5,058 m",
      type: "Submillimeter Interferometer",
    },
    vlt: {
      x: 30.44, // 70.40° W
      y: 63.68, // 24.63° S
      latStr: "24° 37' S",
      lonStr: "70° 24' W",
      elevation: "2,635 m",
      type: "Optical/IR Interferometer",
    },
    rubin: {
      x: 30.35, // 70.75° W
      y: 66.80, // 30.24° S
      latStr: "30° 14' S",
      lonStr: "70° 44' W",
      elevation: "2,682 m",
      type: "3.2-Gigapixel Survey",
    },
    chandra: {
      x: 84.5,
      y: 18.0,
      latStr: "HEO Apogee",
      lonStr: "133,000 km",
      elevation: "High-Earth Orbit",
      type: "Space X-Ray Telescope",
    },
  };

  return (
    <div className="bg-white text-slate-900 rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-100">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-xs font-mono font-bold text-[#A51C30] uppercase mb-2">
            <Globe2 className="w-3.5 h-3.5" />
            <span>NASA Satellite Earth Telemetry</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Global Ground &amp; Space Observatories Map
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Real satellite Earth surface coordinates and high-altitude astronomical research arrays.
          </p>
        </div>

        {/* Observatory Quick-Selector Tabs */}
        <div className="flex flex-wrap gap-1.5 p-1.5 bg-slate-100 rounded-2xl border border-slate-200/70">
          {observatoriesData.map((obs) => (
            <button
              key={obs.id}
              onClick={() => setSelectedObs(obs)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                selectedObs.id === obs.id
                  ? "bg-[#A51C30] text-white font-bold shadow-xs"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/60"
              }`}
            >
              {obs.name.split("(")[0].trim()}
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: True Satellite World Map */}
        <div className="lg:col-span-7 relative rounded-3xl overflow-hidden border border-slate-800 bg-slate-950 text-white p-4 sm:p-6 shadow-2xl flex flex-col justify-between">
          {/* Top Bar inside Map */}
          <div className="relative z-20 flex justify-between items-center text-xs font-mono text-slate-300 pb-3 border-b border-slate-800/80 backdrop-blur-sm">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="font-semibold text-slate-100">NASA True-Color Satellite Projection (Equirectangular)</span>
            </div>
            
            <button
              onClick={() => setShowGraticule(!showGraticule)}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-900/80 hover:bg-slate-800 border border-slate-700 text-[10px] text-slate-300 transition"
              title="Toggle Latitude/Longitude Graticule"
            >
              <Layers className="w-3 h-3 text-rose-400" />
              <span>{showGraticule ? "Graticule: ON" : "Graticule: OFF"}</span>
            </button>
          </div>

          {/* Satellite Map Container */}
          <div className="relative w-full aspect-[2/1] my-3 rounded-2xl overflow-hidden border border-slate-700/60 shadow-inner select-none bg-slate-900">
            {/* Real NASA Satellite Earth Texture */}
            <Image
              src="/images/world-satellite-map.jpg"
              alt="NASA Blue Marble Real Satellite World Map"
              fill
              priority
              className="object-cover brightness-95 contrast-105"
              sizes="(max-width: 1024px) 100vw, 60vw"
            />

            {/* Subtle atmospheric vignette & ocean depth overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-slate-950/30 pointer-events-none" />

            {/* Optional SVG Graticule & Parallels / Meridians Overlay */}
            {showGraticule && (
              <svg
                viewBox="0 0 1000 500"
                className="absolute inset-0 w-full h-full pointer-events-none opacity-60"
              >
                {/* Tropic of Cancer 23.5°N */}
                <line x1="0" y1="184.7" x2="1000" y2="184.7" stroke="#38bdf8" strokeWidth="0.8" strokeDasharray="3 3" opacity="0.6" />
                <text x="10" y="180" fill="#38bdf8" fontSize="8" fontFamily="monospace" opacity="0.8">23.5°N TROPIC OF CANCER</text>

                {/* Equator 0° */}
                <line x1="0" y1="250" x2="1000" y2="250" stroke="#f43f5e" strokeWidth="1" strokeDasharray="4 2" opacity="0.75" />
                <text x="10" y="246" fill="#f43f5e" fontSize="9" fontFamily="monospace" fontWeight="bold" opacity="0.9">0° EQUATOR</text>

                {/* Tropic of Capricorn 23.5°S */}
                <line x1="0" y1="315.3" x2="1000" y2="315.3" stroke="#38bdf8" strokeWidth="0.8" strokeDasharray="3 3" opacity="0.6" />
                <text x="10" y="324" fill="#38bdf8" fontSize="8" fontFamily="monospace" opacity="0.8">23.5°S TROPIC OF CAPRICORN</text>

                {/* Prime Meridian 0° */}
                <line x1="500" y1="0" x2="500" y2="500" stroke="#94a3b8" strokeWidth="0.6" strokeDasharray="3 3" opacity="0.4" />
                <text x="504" y="18" fill="#94a3b8" fontSize="7.5" fontFamily="monospace" opacity="0.7">0° PRIME MERIDIAN</text>
              </svg>
            )}

            {/* SVG Leader Lines & Callout Brackets */}
            <svg viewBox="0 0 1000 500" className="absolute inset-0 w-full h-full pointer-events-none z-10">
              {/* Hawaii Keck Leader line */}
              <g>
                <circle cx="68.1" cy="195" r="4.5" fill="#0284c7" stroke="#ffffff" strokeWidth="1.5" />
                <circle cx="68.1" cy="195" r="9" fill="#0284c7" opacity="0.3" className="animate-ping" />
                <path d="M 68.1 195 L 68.1 140 L 98 140" fill="none" stroke="#38bdf8" strokeWidth="1.2" strokeDasharray="2 2" />
              </g>

              {/* Chile Atacama Desert Cluster Leader lines */}
              <g>
                {/* Geographic ground pinpoint in Chile */}
                <circle cx="306" cy="324" r="5" fill="#A51C30" stroke="#ffffff" strokeWidth="1.5" />
                <circle cx="306" cy="324" r="12" fill="#A51C30" opacity="0.4" className="animate-pulse" />

                {/* Expanding Leader branches to 3 separate readable chips */}
                <path d="M 306 324 L 240 330 L 175 305" fill="none" stroke="#fb7185" strokeWidth="1.2" strokeDasharray="2 2" />
                <path d="M 240 330 L 175 350" fill="none" stroke="#fb7185" strokeWidth="1.2" strokeDasharray="2 2" />
                <path d="M 240 330 L 175 395" fill="none" stroke="#fb7185" strokeWidth="1.2" strokeDasharray="2 2" />

                {/* Region Tag */}
                <rect x="55" y="262" width="116" height="18" rx="4" fill="#0f172a" stroke="#475569" strokeWidth="0.8" opacity="0.9" />
                <text x="63" y="274" fill="#fda4af" fontSize="8" fontFamily="monospace" fontWeight="bold">
                  ATACAMA DESERT (CHILE)
                </text>
              </g>

              {/* Chandra Orbital Space Trajectory */}
              <g>
                <path d="M 760 30 Q 860 50 900 110" fill="none" stroke="#fbbf24" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.8" />
                <circle cx="900" cy="110" r="16" fill="#f59e0b" opacity="0.2" className="animate-pulse" />
                <text x="770" y="24" fill="#fde047" fontSize="8" fontFamily="monospace" fontWeight="bold">
                  HIGH EARTH ORBIT (HEO: 133,000 km)
                </text>
              </g>
            </svg>

            {/* INTERACTIVE MARKERS */}

            {/* 1. KECK OBSERVATORY (Hawaii) */}
            <div
              className="absolute left-[10%] top-[24%] -translate-y-1/2 z-30 cursor-pointer group"
              onClick={() => setSelectedObs(observatoriesData.find(o => o.id === "keck")!)}
              onMouseEnter={() => setHoveredObs("keck")}
              onMouseLeave={() => setHoveredObs(null)}
            >
              <div
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11px] font-mono font-bold transition-all backdrop-blur-md shadow-lg ${
                  selectedObs.id === "keck"
                    ? "bg-[#A51C30] text-white border-rose-300 ring-2 ring-rose-400/60 scale-105"
                    : "bg-slate-900/90 text-sky-200 border-sky-500/50 hover:bg-slate-800 hover:border-sky-300"
                }`}
              >
                <Mountain className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                <span>W. M. Keck (4,145m)</span>
              </div>
            </div>

            {/* 2. CHILE HUB - ALMA */}
            <div
              className="absolute left-[14%] top-[57%] -translate-y-1/2 z-30 cursor-pointer group"
              onClick={() => setSelectedObs(observatoriesData.find(o => o.id === "alma")!)}
              onMouseEnter={() => setHoveredObs("alma")}
              onMouseLeave={() => setHoveredObs(null)}
            >
              <div
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11px] font-mono font-bold transition-all backdrop-blur-md shadow-lg ${
                  selectedObs.id === "alma"
                    ? "bg-[#A51C30] text-white border-rose-300 ring-2 ring-rose-400/60 scale-105"
                    : "bg-slate-900/90 text-rose-200 border-rose-500/50 hover:bg-slate-800 hover:border-rose-300"
                }`}
              >
                <Radio className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                <span>ALMA (5,058m)</span>
              </div>
            </div>

            {/* 3. CHILE HUB - ESO VLT */}
            <div
              className="absolute left-[14%] top-[66%] -translate-y-1/2 z-30 cursor-pointer group"
              onClick={() => setSelectedObs(observatoriesData.find(o => o.id === "vlt")!)}
              onMouseEnter={() => setHoveredObs("vlt")}
              onMouseLeave={() => setHoveredObs(null)}
            >
              <div
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11px] font-mono font-bold transition-all backdrop-blur-md shadow-lg ${
                  selectedObs.id === "vlt"
                    ? "bg-[#A51C30] text-white border-rose-300 ring-2 ring-rose-400/60 scale-105"
                    : "bg-slate-900/90 text-rose-200 border-rose-500/50 hover:bg-slate-800 hover:border-rose-300"
                }`}
              >
                <Eye className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                <span>ESO VLT (2,635m)</span>
              </div>
            </div>

            {/* 4. CHILE HUB - VERA C. RUBIN */}
            <div
              className="absolute left-[14%] top-[75%] -translate-y-1/2 z-30 cursor-pointer group"
              onClick={() => setSelectedObs(observatoriesData.find(o => o.id === "rubin")!)}
              onMouseEnter={() => setHoveredObs("rubin")}
              onMouseLeave={() => setHoveredObs(null)}
            >
              <div
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11px] font-mono font-bold transition-all backdrop-blur-md shadow-lg ${
                  selectedObs.id === "rubin"
                    ? "bg-[#A51C30] text-white border-rose-300 ring-2 ring-rose-400/60 scale-105"
                    : "bg-slate-900/90 text-rose-200 border-rose-500/50 hover:bg-slate-800 hover:border-rose-300"
                }`}
              >
                <Activity className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                <span>Vera C. Rubin (2,682m)</span>
              </div>
            </div>

            {/* 5. CHANDRA X-RAY (Space High Earth Orbit) */}
            <div
              className="absolute right-[6%] top-[19%] -translate-y-1/2 z-30 cursor-pointer group"
              onClick={() => setSelectedObs(observatoriesData.find(o => o.id === "chandra")!)}
              onMouseEnter={() => setHoveredObs("chandra")}
              onMouseLeave={() => setHoveredObs(null)}
            >
              <div
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11px] font-mono font-bold transition-all backdrop-blur-md shadow-lg ${
                  selectedObs.id === "chandra"
                    ? "bg-[#A51C30] text-white border-amber-300 ring-2 ring-amber-400/60 scale-105"
                    : "bg-slate-900/90 text-amber-200 border-amber-500/60 hover:bg-slate-800 hover:border-amber-300"
                }`}
              >
                <Satellite className="w-3.5 h-3.5 text-amber-400 shrink-0 animate-pulse" />
                <span>Chandra (133k km HEO)</span>
              </div>
            </div>
          </div>

          {/* Bottom Telemetry Readout */}
          <div className="relative z-20 flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono text-slate-400 pt-3 border-t border-slate-800/80">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5 text-sky-300">
                <span className="w-2.5 h-2.5 rounded-full bg-sky-500 inline-block border border-sky-200" />
                Hawaii Node ({pinDetails.keck.latStr}, {pinDetails.keck.lonStr})
              </span>
              <span className="flex items-center gap-1.5 text-rose-300">
                <span className="w-2.5 h-2.5 rounded-full bg-[#A51C30] inline-block border border-rose-200" />
                Chile Hub (Atacama Plateau)
              </span>
              <span className="flex items-center gap-1.5 text-amber-300">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block border border-amber-200" />
                Space Apogee ({pinDetails.chandra.elevation})
              </span>
            </div>
            <span className="text-slate-400 text-[10px]">
              Selected: <strong className="text-white">{selectedObs.name.split("(")[0].trim()}</strong>
            </span>
          </div>
        </div>

        {/* Right Column: Selected Observatory Detailed Dossier */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200 space-y-5">
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-[#A51C30] block">
                  {selectedObs.type}
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-800 font-bold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
                  Online
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-slate-900 leading-tight">
                {selectedObs.name}
              </h3>
              <p className="text-xs text-slate-600 font-mono flex items-center gap-1.5 pt-1">
                <MapPin className="w-3.5 h-3.5 text-[#A51C30] shrink-0" />
                <span>{selectedObs.location}</span>
              </p>
            </div>

            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-serif">
              {selectedObs.description}
            </p>

            {/* Key Optical & Aperture Specs */}
            <div className="grid grid-cols-2 gap-2 text-xs font-mono">
              <div className="p-2.5 rounded-xl bg-white border border-slate-200 shadow-2xs">
                <span className="text-[10px] text-slate-500 block">Primary Aperture</span>
                <span className="text-slate-900 font-bold truncate block">{selectedObs.aperture.split("(")[0]}</span>
              </div>
              <div className="p-2.5 rounded-xl bg-white border border-slate-200 shadow-2xs">
                <span className="text-[10px] text-slate-500 block">Elevation / Orbit</span>
                <span className="text-sky-700 font-bold truncate block">{selectedObs.elevationOrOrbit}</span>
              </div>
              <div className="p-2.5 rounded-xl bg-white border border-slate-200 shadow-2xs col-span-2">
                <span className="text-[10px] text-slate-500 block">Wavelength Coverage</span>
                <span className="text-amber-800 font-bold">{selectedObs.wavelength}</span>
              </div>
            </div>

            {/* Key Discoveries */}
            <div className="space-y-2 pt-2 border-t border-slate-200">
              <span className="text-[11px] font-mono text-slate-600 uppercase tracking-wider block font-bold">
                Hallmark Scientific Breakthroughs:
              </span>
              <ul className="space-y-1.5 text-xs text-slate-700 font-serif">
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
