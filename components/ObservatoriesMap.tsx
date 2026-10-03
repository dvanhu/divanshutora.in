"use client";

import React, { useState } from "react";
import { Telescope, MapPin, Eye, Zap, Compass, Activity, Radio, Satellite, Mountain, ExternalLink, ShieldCheck } from "lucide-react";
import { observatoriesData, Observatory } from "@/data/observatoriesData";

export default function ObservatoriesMap() {
  const [selectedObs, setSelectedObs] = useState<Observatory>(observatoriesData[0]);
  const [hoveredObs, setHoveredObs] = useState<string | null>(null);

  return (
    <div className="bg-white text-slate-900 rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-100">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-xs font-mono font-bold text-[#A51C30] uppercase mb-2">
            <Telescope className="w-3.5 h-3.5" />
            <span>Astronomical Telemetry Network</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Global Ground &amp; Space Observatory Array
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Real-world geographic and orbital coordinates of premier deep-space observational facilities.
          </p>
        </div>

        {/* Quick Observatory Switcher */}
        <div className="flex flex-wrap gap-1.5 p-1.5 bg-slate-100/80 rounded-2xl border border-slate-200/60">
          {observatoriesData.map((obs) => (
            <button
              key={obs.id}
              onClick={() => setSelectedObs(obs)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
                selectedObs.id === obs.id
                  ? "bg-[#A51C30] text-white font-bold shadow-xs"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/50"
              }`}
            >
              {obs.name.split("(")[0].trim()}
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Col: Accurate World Map Projection */}
        <div className="lg:col-span-7 relative rounded-3xl overflow-hidden border border-slate-200 bg-slate-900 text-white p-4 sm:p-6 min-h-[420px] flex flex-col justify-between shadow-inner">
          {/* Header Bar within Map */}
          <div className="relative z-10 flex justify-between items-center text-xs font-mono text-slate-300 pb-3 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <Compass className="w-4 h-4 text-rose-400" />
              <span className="font-semibold text-slate-100">Equirectangular Geodetic Projection (WGS84)</span>
            </div>
            <span className="text-emerald-400 font-bold flex items-center gap-1.5 text-[11px]">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              5 Active Telemetry Nodes
            </span>
          </div>

          {/* Map Surface Graphic & Accurate Continent Paths */}
          <div className="relative w-full aspect-[2/1] my-3 select-none flex items-center justify-center">
            <svg
              viewBox="0 0 1000 500"
              className="w-full h-full"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                {/* Background Grid Pattern */}
                <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
                  <path d="M 50 0 L 0 0 0 50" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="0.8" />
                </pattern>
                
                {/* Glowing gradients */}
                <radialGradient id="chileGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#A51C30" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#A51C30" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="orbitGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Map Background Graticule Grid */}
              <rect width="1000" height="500" fill="#0f172a" />
              <rect width="1000" height="500" fill="url(#grid)" />

              {/* Major Latitude Lines */}
              {/* Arctic Circle 66.5°N -> y = 65 */}
              <line x1="0" y1="65" x2="1000" y2="65" stroke="rgba(148, 163, 184, 0.15)" strokeDasharray="3 3" strokeWidth="0.8" />
              {/* Tropic of Cancer 23.5°N -> y = 185 */}
              <line x1="0" y1="185" x2="1000" y2="185" stroke="rgba(148, 163, 184, 0.2)" strokeDasharray="4 4" strokeWidth="0.8" />
              {/* Equator 0° -> y = 250 */}
              <line x1="0" y1="250" x2="1000" y2="250" stroke="rgba(244, 63, 94, 0.3)" strokeWidth="1" />
              <text x="12" y="246" fill="rgba(244, 63, 94, 0.6)" fontSize="9" fontFamily="monospace">0° EQUATOR</text>
              {/* Tropic of Capricorn 23.5°S -> y = 315 */}
              <line x1="0" y1="315" x2="1000" y2="315" stroke="rgba(148, 163, 184, 0.2)" strokeDasharray="4 4" strokeWidth="0.8" />
              <text x="12" y="311" fill="rgba(148, 163, 184, 0.4)" fontSize="8" fontFamily="monospace">23.5°S TROPIC OF CAPRICORN</text>
              {/* Antarctic Circle 66.5°S -> y = 435 */}
              <line x1="0" y1="435" x2="1000" y2="435" stroke="rgba(148, 163, 184, 0.15)" strokeDasharray="3 3" strokeWidth="0.8" />

              {/* Major Longitude Meridians */}
              {/* Prime Meridian 0° -> x = 500 */}
              <line x1="500" y1="0" x2="500" y2="500" stroke="rgba(148, 163, 184, 0.2)" strokeDasharray="4 4" strokeWidth="0.8" />
              {/* -90° (Americas) -> x = 250 */}
              <line x1="250" y1="0" x2="250" y2="500" stroke="rgba(148, 163, 184, 0.12)" strokeDasharray="2 4" strokeWidth="0.8" />
              {/* +90° (Asia) -> x = 750 */}
              <line x1="750" y1="0" x2="750" y2="500" stroke="rgba(148, 163, 184, 0.12)" strokeDasharray="2 4" strokeWidth="0.8" />

              {/* Realistic World Continents (SVG Polygons / Paths in Equirectangular Projection) */}
              <g fill="#1e293b" stroke="#334155" strokeWidth="1" strokeLinejoin="round">
                {/* North America */}
                <path d="M 120 70 L 145 65 L 180 60 L 215 58 L 245 70 L 270 65 L 295 85 L 275 105 L 255 100 L 240 115 L 250 135 L 235 155 L 255 170 L 250 195 L 235 210 L 230 235 L 245 250 L 240 260 L 225 240 L 210 220 L 195 200 L 175 180 L 160 160 L 140 145 L 125 120 L 110 95 Z" />
                {/* Alaska / Aleutians */}
                <path d="M 110 95 L 90 90 L 70 100 L 80 110 L 105 110 Z" />
                {/* Greenland */}
                <path d="M 360 40 L 400 45 L 420 65 L 410 95 L 380 110 L 355 90 L 350 60 Z" />
                {/* South America */}
                <path d="M 245 260 L 270 255 L 310 265 L 345 285 L 360 310 L 340 345 L 320 390 L 305 440 L 295 445 L 285 410 L 290 360 L 295 320 L 280 295 L 255 275 Z" />
                {/* Europe & Scandinavia */}
                <path d="M 480 90 L 515 80 L 530 65 L 545 75 L 535 110 L 555 125 L 530 145 L 500 155 L 475 160 L 460 145 L 470 120 L 490 115 Z" />
                {/* United Kingdom & Ireland */}
                <path d="M 460 115 L 472 110 L 470 130 L 458 132 Z" />
                {/* Africa */}
                <path d="M 465 175 L 510 165 L 565 180 L 585 215 L 610 240 L 580 280 L 560 330 L 535 375 L 510 375 L 485 320 L 470 265 L 450 220 L 455 190 Z" />
                {/* Madagascar */}
                <path d="M 600 320 L 610 325 L 605 355 L 595 350 Z" />
                {/* Asia (Russia, China, India, Middle East, SE Asia) */}
                <path d="M 545 75 L 600 65 L 680 55 L 760 60 L 850 70 L 890 85 L 860 120 L 820 135 L 800 165 L 840 185 L 820 225 L 785 240 L 760 270 L 740 240 L 710 230 L 690 265 L 670 220 L 635 205 L 610 235 L 585 215 L 565 180 L 555 125 Z" />
                {/* Japan */}
                <path d="M 865 145 L 880 155 L 870 180 L 855 170 Z" />
                {/* Indonesia & Philippines */}
                <path d="M 760 275 L 790 280 L 830 285 L 840 295 L 790 300 Z" />
                <path d="M 830 240 L 845 250 L 835 270 Z" />
                {/* Australia */}
                <path d="M 780 340 L 830 330 L 870 350 L 880 390 L 850 420 L 800 415 L 770 380 Z" />
                {/* New Zealand */}
                <path d="M 910 410 L 920 415 L 905 445 L 895 440 Z" />
                {/* Antarctica */}
                <path d="M 150 475 L 300 465 L 500 460 L 700 465 L 850 475 L 850 500 L 150 500 Z" />
                {/* Hawaii Archipelago */}
                <circle cx="68" cy="195" r="2.5" fill="#38bdf8" stroke="#0284c7" strokeWidth="0.8" />
                <circle cx="73" cy="193" r="1.8" fill="#38bdf8" stroke="#0284c7" strokeWidth="0.8" />
              </g>

              {/* High-Earth Orbit (HEO) Satellite Arc for Chandra */}
              <g>
                <path
                  d="M 820 40 Q 920 70 950 140"
                  fill="none"
                  stroke="#f59e0b"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                  className="opacity-70"
                />
                <circle cx="950" cy="140" r="30" fill="url(#orbitGlow)" />
                <text x="830" y="32" fill="#fbbf24" fontSize="9" fontFamily="monospace" fontWeight="bold">
                  HIGH EARTH ORBIT (HEO: 14k-133k km)
                </text>
              </g>

              {/* Ground Clustered Zone Callout for Chile (ALMA, VLT, Rubin) */}
              <g>
                {/* Chilean Ground Base Target Pulse */}
                <circle cx="298" cy="324" r="14" fill="url(#chileGlow)" className="animate-pulse" />
                <circle cx="298" cy="324" r="4.5" fill="#A51C30" stroke="#ffffff" strokeWidth="1.5" />

                {/* Callout Leader Lines branching into 3 clear separated nodes */}
                <path
                  d="M 298 324 L 230 330 L 170 320"
                  fill="none"
                  stroke="#fb7185"
                  strokeWidth="1.2"
                  strokeDasharray="2 2"
                />
                <path
                  d="M 230 330 L 170 355"
                  fill="none"
                  stroke="#fb7185"
                  strokeWidth="1.2"
                  strokeDasharray="2 2"
                />
                <path
                  d="M 230 330 L 170 390"
                  fill="none"
                  stroke="#fb7185"
                  strokeWidth="1.2"
                  strokeDasharray="2 2"
                />

                {/* Zone Bracket Label */}
                <rect x="50" y="280" width="120" height="20" rx="5" fill="#1e293b" stroke="#475569" strokeWidth="0.8" />
                <text x="60" y="294" fill="#fecdd3" fontSize="8.5" fontFamily="monospace" fontWeight="bold">
                  ATACAMA DESERT ARRAY
                </text>
              </g>

              {/* Hawaii Keck Leader line */}
              <g>
                <circle cx="68" cy="195" r="4.5" fill="#0284c7" stroke="#ffffff" strokeWidth="1.5" />
                <path
                  d="M 68 195 L 68 145 L 110 145"
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="1.2"
                  strokeDasharray="2 2"
                />
              </g>
            </svg>

            {/* Interactive HTML Markers Placed Precisely Above SVG */}

            {/* 1. KECK OBSERVATORY (Hawaii) */}
            <div
              className="absolute left-[11%] top-[25%] -translate-y-1/2 z-20 cursor-pointer group"
              onClick={() => setSelectedObs(observatoriesData.find(o => o.id === "keck")!)}
              onMouseEnter={() => setHoveredObs("keck")}
              onMouseLeave={() => setHoveredObs(null)}
            >
              <div
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11px] font-mono font-bold transition-all shadow-md ${
                  selectedObs.id === "keck"
                    ? "bg-[#A51C30] text-white border-rose-300 ring-2 ring-rose-400/50 scale-105"
                    : "bg-slate-800/95 text-sky-200 border-sky-500/40 hover:bg-slate-700 hover:border-sky-400"
                }`}
              >
                <Mountain className="w-3.5 h-3.5 text-sky-400" />
                <span>W. M. Keck (4,145m)</span>
              </div>
            </div>

            {/* 2. CHILE HUB - NODE 1: ALMA (Millimeter Array) */}
            <div
              className="absolute left-[14%] top-[60%] -translate-y-1/2 z-20 cursor-pointer group"
              onClick={() => setSelectedObs(observatoriesData.find(o => o.id === "alma")!)}
              onMouseEnter={() => setHoveredObs("alma")}
              onMouseLeave={() => setHoveredObs(null)}
            >
              <div
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11px] font-mono font-bold transition-all shadow-md ${
                  selectedObs.id === "alma"
                    ? "bg-[#A51C30] text-white border-rose-300 ring-2 ring-rose-400/50 scale-105"
                    : "bg-slate-800/95 text-rose-200 border-rose-500/40 hover:bg-slate-700 hover:border-rose-400"
                }`}
              >
                <Radio className="w-3.5 h-3.5 text-rose-400" />
                <span>ALMA (5,058m)</span>
              </div>
            </div>

            {/* 3. CHILE HUB - NODE 2: VLT (Paranal) */}
            <div
              className="absolute left-[14%] top-[68%] -translate-y-1/2 z-20 cursor-pointer group"
              onClick={() => setSelectedObs(observatoriesData.find(o => o.id === "vlt")!)}
              onMouseEnter={() => setHoveredObs("vlt")}
              onMouseLeave={() => setHoveredObs(null)}
            >
              <div
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11px] font-mono font-bold transition-all shadow-md ${
                  selectedObs.id === "vlt"
                    ? "bg-[#A51C30] text-white border-rose-300 ring-2 ring-rose-400/50 scale-105"
                    : "bg-slate-800/95 text-rose-200 border-rose-500/40 hover:bg-slate-700 hover:border-rose-400"
                }`}
              >
                <Eye className="w-3.5 h-3.5 text-rose-400" />
                <span>ESO VLT (2,635m)</span>
              </div>
            </div>

            {/* 4. CHILE HUB - NODE 3: RUBIN (Pachón) */}
            <div
              className="absolute left-[14%] top-[76%] -translate-y-1/2 z-20 cursor-pointer group"
              onClick={() => setSelectedObs(observatoriesData.find(o => o.id === "rubin")!)}
              onMouseEnter={() => setHoveredObs("rubin")}
              onMouseLeave={() => setHoveredObs(null)}
            >
              <div
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11px] font-mono font-bold transition-all shadow-md ${
                  selectedObs.id === "rubin"
                    ? "bg-[#A51C30] text-white border-rose-300 ring-2 ring-rose-400/50 scale-105"
                    : "bg-slate-800/95 text-rose-200 border-rose-500/40 hover:bg-slate-700 hover:border-rose-400"
                }`}
              >
                <Activity className="w-3.5 h-3.5 text-rose-400" />
                <span>Vera C. Rubin (2,682m)</span>
              </div>
            </div>

            {/* 5. CHANDRA X-RAY (Space / High Earth Orbit) */}
            <div
              className="absolute right-[6%] top-[23%] -translate-y-1/2 z-20 cursor-pointer group"
              onClick={() => setSelectedObs(observatoriesData.find(o => o.id === "chandra")!)}
              onMouseEnter={() => setHoveredObs("chandra")}
              onMouseLeave={() => setHoveredObs(null)}
            >
              <div
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11px] font-mono font-bold transition-all shadow-md ${
                  selectedObs.id === "chandra"
                    ? "bg-[#A51C30] text-white border-amber-300 ring-2 ring-amber-400/50 scale-105"
                    : "bg-slate-800/95 text-amber-200 border-amber-500/50 hover:bg-slate-700 hover:border-amber-400"
                }`}
              >
                <Satellite className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
                <span>Chandra (133k km HEO)</span>
              </div>
            </div>
          </div>

          {/* Map Footer Legend & Coordinate Tracker */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono text-slate-400 pt-3 border-t border-slate-800">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5 text-sky-300">
                <span className="w-2.5 h-2.5 rounded-full bg-sky-500 inline-block border border-sky-300" />
                Hawaii Node (19.82° N, 155.47° W)
              </span>
              <span className="flex items-center gap-1.5 text-rose-300">
                <span className="w-2.5 h-2.5 rounded-full bg-[#A51C30] inline-block border border-rose-300" />
                Chile Hub (23°-30° S, 67°-70° W)
              </span>
              <span className="flex items-center gap-1.5 text-amber-300">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block border border-amber-300" />
                Orbital Apogee (133,000 km)
              </span>
            </div>
            <span className="text-slate-500 text-[10px]">
              Click any node or button to inspect specifications
            </span>
          </div>
        </div>

        {/* Right Col: Selected Observatory Detailed Dossier */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200 space-y-5">
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-[#A51C30] block">
                  {selectedObs.type}
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-700 font-bold">
                  Active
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
