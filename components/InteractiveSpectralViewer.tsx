"use client";

import React, { useState } from "react";
import { Sparkles, Info, RefreshCw, BarChart2 } from "lucide-react";

interface ChemicalCompound {
  id: string;
  name: string;
  formula: string;
  category: "Stellar Atmosphere" | "Volatile / Biosignature" | "Greenhouse Gas";
  primaryLines: { wavelength: number; label: string; depth: number }[];
  description: string;
  significance: string;
}

const compounds: ChemicalCompound[] = [
  {
    id: "h2o",
    name: "Water Vapor",
    formula: "H₂O",
    category: "Volatile / Biosignature",
    primaryLines: [
      { wavelength: 940, label: "940 nm (NIR)", depth: 65 },
      { wavelength: 1150, label: "1.15 μm (J-Band)", depth: 75 },
      { wavelength: 1400, label: "1.40 μm (H-Band)", depth: 90 },
      { wavelength: 1900, label: "1.90 μm (K-Band)", depth: 85 },
      { wavelength: 2600, label: "2.60 μm (MIR)", depth: 95 }
    ],
    description: "Key indicator of liquid surface oceans or steam atmospheric envelopes in temperate terrestrial exoplanets and hot Jupiters.",
    significance: "Detected in WASP-96b, K2-18b, and Jupiter's icy moons."
  },
  {
    id: "co2",
    name: "Carbon Dioxide",
    formula: "CO₂",
    category: "Greenhouse Gas",
    primaryLines: [
      { wavelength: 2000, label: "2.00 μm (NIR)", depth: 55 },
      { wavelength: 2700, label: "2.70 μm (MIR)", depth: 80 },
      { wavelength: 4300, label: "4.30 μm (Fundamental)", depth: 98 },
      { wavelength: 15000, label: "15.0 μm (Thermal)", depth: 92 }
    ],
    description: "Ubiquitous secondary atmosphere greenhouse gas produced by volcanic outgassing and carbonate-silicate weathering cycles.",
    significance: "First definitive JWST exoplanet discovery on WASP-39b."
  },
  {
    id: "ch4",
    name: "Methane",
    formula: "CH₄",
    category: "Volatile / Biosignature",
    primaryLines: [
      { wavelength: 1660, label: "1.66 μm (NIR)", depth: 70 },
      { wavelength: 2300, label: "2.30 μm (K-Band)", depth: 85 },
      { wavelength: 3300, label: "3.30 μm (C-H stretch)", depth: 95 },
      { wavelength: 7700, label: "7.70 μm (MIR)", depth: 88 }
    ],
    description: "Strong greenhouse molecule with short photochemical lifetime; presence with CO2 and lack of CO indicates disequilibrium and potential biological methanogenesis.",
    significance: "Abundant on Titan, detected on candidate Hycean world K2-18b."
  },
  {
    id: "h_alpha",
    name: "Hydrogen-Balmer (H-α & H-β)",
    formula: "H (n=3 → n=2)",
    category: "Stellar Atmosphere",
    primaryLines: [
      { wavelength: 486.1, label: "486.1 nm (H-β Cyan)", depth: 80 },
      { wavelength: 656.3, label: "656.3 nm (H-α Deep Red)", depth: 98 }
    ],
    description: "Characteristic electronic transition of excited neutral atomic hydrogen in stellar photospheres, accretion disks, and emission nebulae.",
    significance: "Defines stellar spectral classifications O, B, A, F, G, K, M."
  },
  {
    id: "o3",
    name: "Ozone",
    formula: "O₃",
    category: "Volatile / Biosignature",
    primaryLines: [
      { wavelength: 255, label: "255 nm (Hartley band)", depth: 95 },
      { wavelength: 600, label: "600 nm (Chappuis band)", depth: 40 },
      { wavelength: 9600, label: "9.60 μm (IR absorption)", depth: 92 }
    ],
    description: "Photolytic byproduct of molecular oxygen (O2) produced by oxygenic photosynthesis; serves as a robust ultraviolet-shielding biomarker.",
    significance: "Key target for future flagship observatories like Habitable Worlds Observatory (HWO)."
  }
];

export default function InteractiveSpectralViewer() {
  const [selectedCompound, setSelectedCompound] = useState<ChemicalCompound>(compounds[0]);
  const [stellarType, setStellarType] = useState<"G-Type (Sun-like)" | "M-Dwarf (Red Dwarf)" | "A-Type (Hot White)">("G-Type (Sun-like)");
  const [noiseLevel, setNoiseLevel] = useState<number>(10);

  return (
    <div className="w-full bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden">
      {/* Tool Header */}
      <div className="p-6 bg-gradient-to-r from-slate-950 via-rose-950/40 to-slate-950 text-white flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="p-1.5 rounded-lg bg-[#A51C30]/20 text-rose-300">
              <Sparkles className="w-4 h-4" />
            </span>
            <span className="text-xs font-mono uppercase tracking-wider text-rose-200">
              Interactive Astrophysics Lab
            </span>
          </div>
          <h3 className="text-xl font-bold text-white tracking-tight">
            Transmission Spectrometer &amp; Molecular Fingerprint Analyzer
          </h3>
          <p className="text-xs text-slate-300">
            Simulate JWST/NIRSpec transmission spectroscopy across exoplanetary atmospheres.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setSelectedCompound(compounds[Math.floor(Math.random() * compounds.length)])}
            className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-200 flex items-center gap-1.5 border border-slate-700 transition"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Random Compound</span>
          </button>
        </div>
      </div>

      {/* Control Grid */}
      <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6 border-b border-slate-200 bg-slate-50/60">
        {/* Compound Selector */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
            Target Molecule / Gas
          </label>
          <div className="grid grid-cols-1 gap-1.5">
            {compounds.map((c) => (
              <button
                key={c.id}
                onClick={() => setSelectedCompound(c)}
                className={`w-full text-left px-3 py-2 rounded-xl text-xs font-medium transition flex items-center justify-between border ${
                  selectedCompound.id === c.id
                    ? "bg-[#A51C30] text-white border-[#A51C30] shadow-sm"
                    : "bg-white text-slate-700 border-slate-200 hover:border-rose-300 hover:bg-rose-50/50"
                }`}
              >
                <span>{c.name} ({c.formula})</span>
                <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${
                  selectedCompound.id === c.id ? "bg-[#821424] text-white" : "bg-slate-100 text-slate-500"
                }`}>
                  {c.category}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Host Star Type & Noise */}
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
              Host Star Class
            </label>
            <select
              value={stellarType}
              onChange={(e) => setStellarType(e.target.value as any)}
              className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-[#A51C30]"
            >
              <option value="G-Type (Sun-like)">G2V Yellow Dwarf (T_eff = 5,780 K)</option>
              <option value="M-Dwarf (Red Dwarf)">M4V Red Dwarf (T_eff = 3,100 K)</option>
              <option value="A-Type (Hot White)">A0V Hot White Star (T_eff = 9,500 K)</option>
            </select>
          </div>

          <div>
            <div className="flex justify-between text-xs text-slate-600 mb-1">
              <span className="font-bold uppercase tracking-wider">Detector Instrumental Noise</span>
              <span className="font-mono text-[#A51C30] font-bold">{noiseLevel} ppm</span>
            </div>
            <input
              type="range"
              min="2"
              max="50"
              value={noiseLevel}
              onChange={(e) => setNoiseLevel(Number(e.target.value))}
              className="w-full accent-[#A51C30] cursor-pointer"
            />
          </div>
        </div>

        {/* Selected Compound Details */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-[#A51C30] mb-1">
              <Info className="w-4 h-4" />
              <span className="text-xs font-bold uppercase tracking-wider">Spectral Diagnostics</span>
            </div>
            <h4 className="text-sm font-bold text-slate-900">
              {selectedCompound.name} ({selectedCompound.formula})
            </h4>
            <p className="text-xs text-slate-600 mt-1">
              {selectedCompound.description}
            </p>
          </div>
          <div className="mt-3 pt-3 border-t border-slate-100 text-[11px] text-slate-500">
            <span className="font-semibold text-slate-700">Observational Note: </span>
            {selectedCompound.significance}
          </div>
        </div>
      </div>

      {/* Graphical Spectrum Output */}
      <div className="p-6 bg-white border-t border-slate-200 text-slate-900">
        <div className="flex justify-between items-center mb-3">
          <div className="flex items-center gap-2">
            <BarChart2 className="w-4 h-4 text-[#A51C30]" />
            <span className="text-xs font-mono uppercase tracking-wider text-slate-700 font-bold">
              Simulated Normalized Flux vs. Absorption Wavelength
            </span>
          </div>
          <span className="text-xs font-mono text-emerald-700 font-bold">
            SNR: ~{(1000 / noiseLevel).toFixed(1)}:1
          </span>
        </div>

        {/* Optical / Infrared Rainbow Band with Absorption Lines */}
        <div className="relative h-14 w-full rounded-xl overflow-hidden mb-6 border border-slate-200 shadow-xs flex items-center">
          {/* Continuous rainbow spectrum background */}
          <div className="absolute inset-0 bg-gradient-to-r from-violet-600 via-blue-500 via-emerald-400 via-amber-400 to-rose-600 opacity-90"></div>
          
          {/* Absorption Lines overlay */}
          {selectedCompound.primaryLines.map((line, idx) => {
            // Map wavelength into 0-100% position across spectrum
            const percent = ((line.wavelength % 1000) / 1000) * 80 + 10;
            return (
              <div
                key={idx}
                className="absolute top-0 bottom-0 bg-slate-900/90 shadow-md group cursor-pointer"
                style={{
                  left: `${percent}%`,
                  width: `${Math.max(4, line.depth / 15)}px`,
                }}
              >
                <div className="absolute bottom-full mb-1 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] font-mono px-2 py-0.5 rounded shadow whitespace-nowrap opacity-0 group-hover:opacity-100 transition z-10">
                  {line.label} (Abs: {line.depth}%)
                </div>
              </div>
            );
          })}
        </div>

        {/* Synthetic Photometric Curve Visualization */}
        <div className="relative h-44 w-full bg-slate-50 rounded-xl border border-slate-200 p-4 flex flex-col justify-between">
          <div className="flex justify-between text-[10px] font-mono text-slate-500 border-b border-slate-200 pb-1">
            <span>1.000 Flux (Continuum)</span>
            <span>Transmission Dip Depth ΔF/F (%)</span>
          </div>

          {/* SVG Spectral Waveform */}
          <svg className="w-full h-28 overflow-visible" viewBox="0 0 500 100" preserveAspectRatio="none">
            {/* Grid lines */}
            <line x1="0" y1="20" x2="500" y2="20" stroke="#cbd5e1" strokeDasharray="3 3" strokeWidth="1" />
            <line x1="0" y1="50" x2="500" y2="50" stroke="#cbd5e1" strokeDasharray="3 3" strokeWidth="1" />
            <line x1="0" y1="80" x2="500" y2="80" stroke="#cbd5e1" strokeDasharray="3 3" strokeWidth="1" />

            {/* Dynamic Curve with Dips */}
            <path
              d={`M 0 25 ${selectedCompound.primaryLines.map((l, i) => {
                const x = ((l.wavelength % 1000) / 1000) * 400 + 50;
                const dip = (l.depth / 100) * 55 + 20;
                return `L ${x - 20} 25 Q ${x} ${dip} ${x + 20} 25`;
              }).join(" ")} L 500 25`}
              fill="none"
              stroke="#A51C30"
              strokeWidth="2.5"
            />
            {/* Filled area */}
            <path
              d={`M 0 25 ${selectedCompound.primaryLines.map((l, i) => {
                const x = ((l.wavelength % 1000) / 1000) * 400 + 50;
                const dip = (l.depth / 100) * 55 + 20;
                return `L ${x - 20} 25 Q ${x} ${dip} ${x + 20} 25`;
              }).join(" ")} L 500 25 L 500 100 L 0 100 Z`}
              fill="rgba(165, 28, 48, 0.08)"
            />
          </svg>

          {/* Wavelength Scale */}
          <div className="flex justify-between text-[10px] font-mono text-slate-500 border-t border-slate-200 pt-1">
            <span>0.6 μm (Optical)</span>
            <span>1.5 μm (NIR)</span>
            <span>3.0 μm</span>
            <span>4.5 μm</span>
            <span>15.0 μm (Mid-IR)</span>
          </div>
        </div>

        {/* Detected Absorption Peaks Table */}
        <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2">
          {selectedCompound.primaryLines.map((line, idx) => (
            <div key={idx} className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
              <div className="text-[10px] text-slate-500 font-mono">{line.label}</div>
              <div className="text-sm font-bold text-[#A51C30] font-mono">{line.wavelength} nm</div>
              <div className="text-[11px] text-emerald-700 font-medium">Dip: -{line.depth}%</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
