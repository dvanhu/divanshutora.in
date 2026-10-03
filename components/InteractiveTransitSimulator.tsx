"use client";

import React, { useState } from "react";
import { Sparkles, Info, Eye, Sliders } from "lucide-react";

export default function InteractiveTransitSimulator() {
  const [planetRadiusEarth, setPlanetRadiusEarth] = useState<number>(2.4); // Earth radii
  const [stellarRadiusSun, setStellarRadiusSun] = useState<number>(1.0); // Solar radii
  const [orbitalPeriodDays, setOrbitalPeriodDays] = useState<number>(12.5); // days
  const [impactParameter, setImpactParameter] = useState<number>(0.2); // 0 to 1

  // Transit depth = (Rp / R*)^2 * (R_earth / R_sun)^2
  // R_sun / R_earth ≈ 109.2
  const ratio = (planetRadiusEarth / (stellarRadiusSun * 109.2));
  const transitDepthPercent = Math.pow(ratio, 2) * 100;
  const transitDepthPpm = transitDepthPercent * 10000;

  // Approximate transit duration in hours
  // T_dur ≈ (P / pi) * (R* / a)
  // a = P^(2/3) in AU for Solar mass star
  const semiMajorAu = Math.pow(orbitalPeriodDays / 365.25, 2 / 3);
  const transitDurationHours = Math.min(
    14,
    Math.max(1, ((orbitalPeriodDays * 24) / Math.PI) * ((stellarRadiusSun * 0.00465) / semiMajorAu))
  );

  return (
    <div className="w-full bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="p-6 bg-white border-b border-slate-200 text-slate-900 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="p-1.5 rounded-lg bg-rose-50 text-[#A51C30] border border-rose-200">
              <Sparkles className="w-4 h-4" />
            </span>
            <span className="text-xs font-mono uppercase tracking-wider text-[#A51C30] font-bold">
              Photometric Light Curve Laboratory
            </span>
          </div>
          <h3 className="text-xl font-bold text-slate-900 tracking-tight">
            Exoplanet Transit Light Curve &amp; Radius Estimator
          </h3>
          <p className="text-xs text-slate-600">
            Simulate Kepler &amp; TESS transit depth (ΔF/F ≈ (R_p / R_★)²) and calculate planetary volumetric classification.
          </p>
        </div>
      </div>

      {/* Control Grid */}
      <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 bg-slate-50/70 border-b border-slate-200">
        <div>
          <div className="flex justify-between text-xs text-slate-700 mb-1">
            <span className="font-bold">Planet Radius (R_⊕)</span>
            <span className="font-mono text-[#A51C30] font-bold">{planetRadiusEarth.toFixed(2)} Earths</span>
          </div>
          <input
            type="range"
            min="0.5"
            max="15.0"
            step="0.1"
            value={planetRadiusEarth}
            onChange={(e) => setPlanetRadiusEarth(Number(e.target.value))}
            className="w-full accent-[#A51C30] cursor-pointer"
          />
          <span className="text-[11px] text-slate-500">
            {planetRadiusEarth < 1.25
              ? "Terrestrial Rocky World"
              : planetRadiusEarth < 2.0
              ? "Super-Earth / Volatile"
              : planetRadiusEarth < 4.0
              ? "Sub-Neptune / Hycean"
              : "Gas Giant / Jovian"}
          </span>
        </div>

        <div>
          <div className="flex justify-between text-xs text-slate-700 mb-1">
            <span className="font-bold">Host Star Radius (R_☉)</span>
            <span className="font-mono text-[#A51C30] font-bold">{stellarRadiusSun.toFixed(2)} Sun</span>
          </div>
          <input
            type="range"
            min="0.2"
            max="2.5"
            step="0.05"
            value={stellarRadiusSun}
            onChange={(e) => setStellarRadiusSun(Number(e.target.value))}
            className="w-full accent-[#A51C30] cursor-pointer"
          />
          <span className="text-[11px] text-slate-500">
            {stellarRadiusSun < 0.5 ? "M-Dwarf Red Dwarf" : stellarRadiusSun < 1.15 ? "G-Type Sun-like Star" : "A/F-Type Hot Star"}
          </span>
        </div>

        <div>
          <div className="flex justify-between text-xs text-slate-700 mb-1">
            <span className="font-bold">Orbital Period (P)</span>
            <span className="font-mono text-[#A51C30] font-bold">{orbitalPeriodDays.toFixed(1)} Days</span>
          </div>
          <input
            type="range"
            min="1"
            max="120"
            step="1"
            value={orbitalPeriodDays}
            onChange={(e) => setOrbitalPeriodDays(Number(e.target.value))}
            className="w-full accent-[#A51C30] cursor-pointer"
          />
          <span className="text-[11px] text-slate-500 font-mono">Semi-major: ~{semiMajorAu.toFixed(3)} AU</span>
        </div>

        <div>
          <div className="flex justify-between text-xs text-slate-700 mb-1">
            <span className="font-bold">Impact Parameter (b)</span>
            <span className="font-mono text-[#A51C30] font-bold">{impactParameter.toFixed(2)}</span>
          </div>
          <input
            type="range"
            min="0.0"
            max="0.9"
            step="0.05"
            value={impactParameter}
            onChange={(e) => setImpactParameter(Number(e.target.value))}
            className="w-full accent-[#A51C30] cursor-pointer"
          />
          <span className="text-[11px] text-slate-500">Transit Latitude Cross-section</span>
        </div>
      </div>

      {/* Graphical Transit Output */}
      <div className="p-6 bg-white text-slate-900">
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center gap-2">
            <Eye className="w-4 h-4 text-[#A51C30]" />
            <span className="text-xs font-mono uppercase tracking-wider text-slate-700 font-bold">
              Photometric Light Curve Model
            </span>
          </div>
          <div className="flex items-center gap-4 text-xs font-mono">
            <span className="text-[#A51C30] font-bold">Transit Depth: {transitDepthPpm.toFixed(0)} ppm ({transitDepthPercent.toFixed(4)}%)</span>
            <span className="text-emerald-700 font-bold">Duration: ~{transitDurationHours.toFixed(1)} Hours</span>
          </div>
        </div>

        {/* Visualizer SVG */}
        <div className="relative h-48 w-full bg-slate-50 rounded-xl border border-slate-200 p-4 flex flex-col justify-between">
          <div className="flex justify-between text-[10px] font-mono text-slate-500 border-b border-slate-200 pb-1">
            <span>Flux = 1.0000 (Out of Transit)</span>
            <span>Relative Brightness Normalized</span>
          </div>

          <svg className="w-full h-32 overflow-visible" viewBox="0 0 500 100" preserveAspectRatio="none">
            {/* Grid */}
            <line x1="0" y1="20" x2="500" y2="20" stroke="#cbd5e1" strokeDasharray="3 3" strokeWidth="1" />
            <line x1="0" y1="50" x2="500" y2="50" stroke="#cbd5e1" strokeDasharray="3 3" strokeWidth="1" />
            <line x1="0" y1="80" x2="500" y2="80" stroke="#cbd5e1" strokeDasharray="3 3" strokeWidth="1" />

            {/* Dip depth mapped onto 20 to 85 px */}
            {(() => {
              const dipScale = Math.min(65, Math.max(8, transitDepthPercent * 35));
              const dipY = 20 + dipScale;
              return (
                <>
                  <path
                    d={`M 0 20 L 170 20 Q 200 20 215 ${dipY} L 285 ${dipY} Q 300 20 330 20 L 500 20`}
                    fill="none"
                    stroke="#ff7088"
                    strokeWidth="3"
                  />
                  <path
                    d={`M 0 20 L 170 20 Q 200 20 215 ${dipY} L 285 ${dipY} Q 300 20 330 20 L 500 20 L 500 100 L 0 100 Z`}
                    fill="rgba(165, 28, 48, 0.25)"
                  />
                </>
              );
            })()}
          </svg>

          <div className="flex justify-between text-[10px] font-mono text-slate-400 border-t border-slate-800 pt-1">
            <span>Ingress (T1)</span>
            <span>Central Transit (T_mid)</span>
            <span>Egress (T4)</span>
          </div>
        </div>

        {/* Calculated Astrophysics Metrics */}
        <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700/80">
            <span className="text-[10px] font-mono text-slate-400 uppercase">Transit Depth</span>
            <div className="text-base font-bold text-rose-300 font-mono">{transitDepthPpm.toFixed(1)} ppm</div>
          </div>
          <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700/80">
            <span className="text-[10px] font-mono text-slate-400 uppercase">Radius Ratio (Rp/R★)</span>
            <div className="text-base font-bold text-white font-mono">{ratio.toFixed(4)}</div>
          </div>
          <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700/80">
            <span className="text-[10px] font-mono text-slate-400 uppercase">Orbital Distance</span>
            <div className="text-base font-bold text-amber-400 font-mono">{semiMajorAu.toFixed(3)} AU</div>
          </div>
          <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700/80">
            <span className="text-[10px] font-mono text-slate-400 uppercase">Detection Feasibility</span>
            <div className="text-base font-bold text-emerald-400 font-mono">
              {transitDepthPpm > 100 ? "TESS / Ground Telescopes" : "JWST / Space Photometry"}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
