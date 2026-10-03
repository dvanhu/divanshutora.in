"use client";

import React, { useState, useEffect, useRef } from "react";
import { Compass, ZoomIn, ZoomOut, RotateCcw, Sparkles, Telescope, Info, ExternalLink } from "lucide-react";

interface CelestialTarget {
  id: string;
  name: string;
  catalogName: string;
  raHours: number; // 0 - 24
  decDeg: number; // -90 to +90
  type: "Black Hole" | "Exoplanet System" | "Deep Field / Galaxy" | "Supernova Remnant" | "Active Star";
  distance: string;
  constellation: string;
  description: string;
  color: string;
  link?: string;
}

const TARGETS: CelestialTarget[] = [
  {
    id: "sgr-a",
    name: "Sagittarius A*",
    catalogName: "Galactic Center Singularity",
    raHours: 17.761,
    decDeg: -29.008,
    type: "Black Hole",
    distance: "26,670 light-years",
    constellation: "Sagittarius",
    description: "Supermassive black hole at the center of the Milky Way with a mass of 4.15 million solar masses.",
    color: "#e11d48",
    link: "/papers/black-hole-photon-rings",
  },
  {
    id: "m87",
    name: "Messier 87* (M87*)",
    catalogName: "Virgo A / NGC 4486",
    raHours: 12.514,
    decDeg: 12.391,
    type: "Black Hole",
    distance: "53.5 million light-years",
    constellation: "Virgo",
    description: "Supermassive black hole with relativistic plasma jet imaged by the Event Horizon Telescope.",
    color: "#ea580c",
    link: "/research/black-holes",
  },
  {
    id: "trappist-1",
    name: "TRAPPIST-1 System",
    catalogName: "2MASS J23062928-0502285",
    raHours: 23.108,
    decDeg: -5.041,
    type: "Exoplanet System",
    distance: "39.46 light-years",
    constellation: "Aquarius",
    description: "Ultra-cool red dwarf star hosting 7 terrestrial Earth-sized exoplanets, 3 in the habitable zone.",
    color: "#0284c7",
    link: "/research/exoplanets",
  },
  {
    id: "k2-18",
    name: "K2-18b",
    catalogName: "EPIC 201912552 b",
    raHours: 11.503,
    decDeg: 7.588,
    type: "Exoplanet System",
    distance: "124 light-years",
    constellation: "Leo",
    description: "Candidate Hycean world in habitable zone with JWST methane and carbon dioxide atmospheric detections.",
    color: "#2563eb",
    link: "/interactive/spectral-analyzer",
  },
  {
    id: "smacs-0723",
    name: "SMACS J0723.3-7327",
    catalogName: "JWST First Deep Field",
    raHours: 7.387,
    decDeg: -73.456,
    type: "Deep Field / Galaxy",
    distance: "4.6 billion light-years (Lens)",
    constellation: "Volans",
    description: "Massive galaxy cluster acting as a cosmic gravitational lens magnifying galaxies up to z > 14.",
    color: "#7c3aed",
    link: "/papers/deep-field-early-galaxies",
  },
  {
    id: "crab-nebula",
    name: "Crab Nebula (M1)",
    catalogName: "NGC 1952 / SN 1054",
    raHours: 5.575,
    decDeg: 22.014,
    type: "Supernova Remnant",
    distance: "6,500 light-years",
    constellation: "Taurus",
    description: "Pulsar wind nebula remnant of a historical supernova observed by astronomers in the year 1054 CE.",
    color: "#059669",
    link: "/observatories",
  },
  {
    id: "betelgeuse",
    name: "Betelgeuse (Alpha Orionis)",
    catalogName: "HR 2061 / HIP 27989",
    raHours: 5.919,
    decDeg: 7.407,
    type: "Active Star",
    distance: "642.5 light-years",
    constellation: "Orion",
    description: "Red supergiant star approaching core-collapse supernova stage; undergoes massive periodic dust ejections.",
    color: "#b91c1c",
    link: "/research/solar-physics",
  },
  {
    id: "andromeda",
    name: "Andromeda Galaxy (M31)",
    catalogName: "NGC 224",
    raHours: 0.712,
    decDeg: 41.269,
    type: "Deep Field / Galaxy",
    distance: "2.537 million light-years",
    constellation: "Andromeda",
    description: "Nearest major spiral galaxy to the Milky Way, containing over one trillion stars.",
    color: "#6d28d9",
    link: "/research/quantum-cosmology",
  },
];

export default function InteractiveCelestialMap() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [selectedTarget, setSelectedTarget] = useState<CelestialTarget>(TARGETS[0]);
  const [zoom, setZoom] = useState<number>(1.0);
  const [panX, setPanX] = useState<number>(0);
  const [panY, setPanY] = useState<number>(0);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [dragStart, setDragStart] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [showGrid, setShowGrid] = useState<boolean>(true);
  const [filterType, setFilterType] = useState<string>("All");

  const filteredTargets = filterType === "All" ? TARGETS : TARGETS.filter((t) => t.type === filterType);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;

    const render = () => {
      const width = canvas.width;
      const height = canvas.height;

      // Clean crisp light observatory chart background
      ctx.fillStyle = "#f8fafc";
      ctx.fillRect(0, 0, width, height);

      ctx.save();
      ctx.translate(width / 2 + panX, height / 2 + panY);
      ctx.scale(zoom, zoom);

      const mapWidth = width * 0.85;
      const mapHeight = height * 0.75;

      const raDecToXY = (raHours: number, decDeg: number) => {
        const x = ((raHours - 12) / 24) * mapWidth;
        const y = - (decDeg / 90) * (mapHeight / 2);
        return { x, y };
      };

      // 1. Starfield Background Dots (High-contrast slate/navy dots)
      ctx.fillStyle = "rgba(15, 23, 42, 0.25)";
      for (let i = 0; i < 200; i++) {
        const sx = ((Math.sin(i * 99) * 10000) % (mapWidth / 2));
        const sy = ((Math.cos(i * 33) * 10000) % (mapHeight / 2));
        const radius = (i % 3 === 0) ? 1.2 : 0.8;
        ctx.beginPath();
        ctx.arc(sx, sy, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Milky Way Galactic Band
      ctx.strokeStyle = "rgba(165, 28, 48, 0.10)";
      ctx.lineWidth = 36;
      ctx.beginPath();
      for (let i = 0; i <= 50; i++) {
        const t = (i / 50) * 24;
        const decVal = 25 * Math.sin((t / 24) * Math.PI * 2 - 1.2);
        const pt = raDecToXY(t, decVal);
        if (i === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      }
      ctx.stroke();

      // 3. Grid
      if (showGrid) {
        ctx.strokeStyle = "#cbd5e1";
        ctx.lineWidth = 1;

        for (let ra = 0; ra <= 24; ra += 2) {
          const top = raDecToXY(ra, 90);
          const bottom = raDecToXY(ra, -90);
          ctx.beginPath();
          ctx.moveTo(top.x, top.y);
          ctx.lineTo(bottom.x, bottom.y);
          ctx.stroke();

          ctx.fillStyle = "#64748b";
          ctx.font = "9px monospace";
          ctx.fillText(`${ra}h`, top.x - 6, bottom.y + 14);
        }

        for (let dec = -60; dec <= 60; dec += 30) {
          const left = raDecToXY(0, dec);
          const right = raDecToXY(24, dec);
          ctx.beginPath();
          ctx.moveTo(left.x, left.y);
          ctx.lineTo(right.x, right.y);
          ctx.stroke();

          ctx.fillStyle = "#64748b";
          ctx.font = "9px monospace";
          ctx.fillText(`${dec > 0 ? "+" : ""}${dec}°`, left.x - 28, left.y + 3);
        }

        ctx.strokeStyle = "#A51C30";
        ctx.lineWidth = 1.5;
        const eqLeft = raDecToXY(0, 0);
        const eqRight = raDecToXY(24, 0);
        ctx.beginPath();
        ctx.moveTo(eqLeft.x, eqLeft.y);
        ctx.lineTo(eqRight.x, eqRight.y);
        ctx.stroke();
      }

      // 4. Targets
      filteredTargets.forEach((target) => {
        const { x, y } = raDecToXY(target.raHours, target.decDeg);
        const isSelected = selectedTarget?.id === target.id;

        if (isSelected) {
          ctx.strokeStyle = target.color;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(x, y, 14, 0, Math.PI * 2);
          ctx.stroke();

          ctx.fillStyle = "rgba(165, 28, 48, 0.15)";
          ctx.beginPath();
          ctx.arc(x, y, 10, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.fillStyle = target.color;
        ctx.beginPath();
        ctx.arc(x, y, isSelected ? 5.5 : 4, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = isSelected ? "#A51C30" : "#0f172a";
        ctx.font = isSelected ? "bold 11px sans-serif" : "600 10px sans-serif";
        ctx.fillText(target.name, x + 8, y + 3);
      });

      ctx.restore();
    };

    render();
  }, [selectedTarget, zoom, panX, panY, showGrid, filterType, filteredTargets]);

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX - panX, y: e.clientY - panY });
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDragging) return;
    setPanX(e.clientX - dragStart.x);
    setPanY(e.clientY - dragStart.y);
  };

  const handleMouseUp = () => setIsDragging(false);

  return (
    <div className="bg-white text-slate-900 rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-100">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-xs font-mono font-bold text-[#A51C30] uppercase mb-2">
            <Compass className="w-3.5 h-3.5" />
            <span>Interactive Celestial Target Sphere</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Equatorial Coordinate Sky Map (RA &amp; Dec)
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Pan across the celestial sphere to track landmark black holes, exoplanetary systems, and JWST deep fields.
          </p>
        </div>

        {/* Map Controls */}
        <div className="flex items-center gap-2 flex-wrap">
          <div className="flex bg-slate-100 border border-slate-200 rounded-xl p-1 text-xs">
            <button
              onClick={() => setZoom((z) => Math.min(2.5, z + 0.25))}
              className="p-1.5 rounded-lg hover:bg-white transition text-slate-700"
              title="Zoom In"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <button
              onClick={() => setZoom((z) => Math.max(0.75, z - 0.25))}
              className="p-1.5 rounded-lg hover:bg-white transition text-slate-700"
              title="Zoom Out"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <button
              onClick={() => {
                setZoom(1.0);
                setPanX(0);
                setPanY(0);
              }}
              className="p-1.5 rounded-lg hover:bg-white transition text-slate-700"
              title="Reset View"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

          <button
            onClick={() => setShowGrid(!showGrid)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
              showGrid
                ? "bg-rose-50 border-rose-200 text-[#A51C30]"
                : "bg-slate-100 border-slate-200 text-slate-600"
            }`}
          >
            Grid ({showGrid ? "On" : "Off"})
          </button>
        </div>
      </div>

      {/* Filter Categories */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs no-scrollbar">
        <span className="text-slate-500 font-mono text-[11px] shrink-0">Filter Target:</span>
        {["All", "Black Hole", "Exoplanet System", "Deep Field / Galaxy", "Supernova Remnant", "Active Star"].map(
          (cat) => (
            <button
              key={cat}
              onClick={() => setFilterType(cat)}
              className={`px-3 py-1.5 rounded-xl whitespace-nowrap transition font-medium ${
                filterType === cat
                  ? "bg-[#A51C30] text-white font-bold shadow-2xs"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {cat}
            </button>
          )
        )}
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Canvas Sky Map */}
        <div className="lg:col-span-8 relative rounded-3xl overflow-hidden border border-slate-200 bg-slate-50 shadow-xs">
          <canvas
            ref={canvasRef}
            width={750}
            height={420}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            className="w-full h-[320px] sm:h-[420px] cursor-grab active:cursor-grabbing block"
          />

          <div className="absolute bottom-3 left-3 text-[10px] font-mono bg-white/95 text-slate-700 px-2.5 py-1 rounded-lg border border-slate-200 shadow-xs pointer-events-none">
            Drag to pan &bull; Zoom: {zoom.toFixed(2)}x &bull; Red line: Celestial Equator
          </div>
        </div>

        {/* Selected Target Dossier */}
        <div className="lg:col-span-4 space-y-4">
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
            <div>
              <span
                className="inline-block text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-full mb-1.5"
                style={{
                  backgroundColor: `${selectedTarget.color}15`,
                  color: selectedTarget.color,
                }}
              >
                {selectedTarget.type}
              </span>
              <h3 className="text-xl font-black text-slate-900">{selectedTarget.name}</h3>
              <p className="text-xs text-slate-500 font-mono">{selectedTarget.catalogName}</p>
            </div>

            <p className="text-xs text-slate-700 leading-relaxed font-serif">
              {selectedTarget.description}
            </p>

            {/* Coordinates Strip */}
            <div className="grid grid-cols-2 gap-2 text-xs font-mono">
              <div className="p-2.5 rounded-xl bg-white border border-slate-200">
                <span className="text-[10px] text-slate-500 block">Right Ascension</span>
                <span className="text-[#A51C30] font-bold">{selectedTarget.raHours}h J2000</span>
              </div>
              <div className="p-2.5 rounded-xl bg-white border border-slate-200">
                <span className="text-[10px] text-slate-500 block">Declination</span>
                <span className="text-sky-700 font-bold">{selectedTarget.decDeg > 0 ? "+" : ""}{selectedTarget.decDeg}°</span>
              </div>
              <div className="p-2.5 rounded-xl bg-white border border-slate-200">
                <span className="text-[10px] text-slate-500 block">Distance</span>
                <span className="text-slate-800 font-bold truncate block">{selectedTarget.distance}</span>
              </div>
              <div className="p-2.5 rounded-xl bg-white border border-slate-200">
                <span className="text-[10px] text-slate-500 block">Constellation</span>
                <span className="text-amber-800 font-bold">{selectedTarget.constellation}</span>
              </div>
            </div>

            {selectedTarget.link && (
              <a
                href={selectedTarget.link}
                className="w-full py-2.5 rounded-xl bg-[#A51C30] hover:bg-[#821424] text-white font-semibold text-xs transition flex items-center justify-center gap-2 shadow-2xs"
              >
                <span>Explore Research &amp; Spectra</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>

          {/* Quick Target Selector Pills */}
          <div className="space-y-1.5">
            <span className="text-[11px] font-mono text-slate-500 uppercase tracking-wider block px-1">
              Select Pointing Target:
            </span>
            <div className="grid grid-cols-2 gap-1.5">
              {filteredTargets.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setSelectedTarget(t)}
                  className={`p-2 rounded-xl text-left text-xs font-semibold transition border truncate ${
                    selectedTarget.id === t.id
                      ? "bg-rose-50 border-[#A51C30] text-[#A51C30] font-bold shadow-2xs"
                      : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {t.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
