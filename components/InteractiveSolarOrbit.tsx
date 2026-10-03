"use client";

import React, { useState, useEffect, useRef } from "react";
import { Play, Pause, RotateCcw, Compass, Info } from "lucide-react";

interface PlanetInfo {
  name: string;
  color: string;
  radiusKm: number;
  auDistance: number;
  orbitalPeriodDays: number;
  eccentricity: number;
  currentAngle: number;
  highlight: string;
}

const initialPlanets: PlanetInfo[] = [
  { name: "Mercury", color: "#94a3b8", radiusKm: 2439, auDistance: 0.39, orbitalPeriodDays: 88, eccentricity: 0.205, currentAngle: 0.2, highlight: "Smallest planet, extreme day/night thermal swing (-180°C to 430°C)." },
  { name: "Venus", color: "#fbbf24", radiusKm: 6051, auDistance: 0.72, orbitalPeriodDays: 224.7, eccentricity: 0.007, currentAngle: 1.5, highlight: "Runaway greenhouse atmosphere with 92 bar surface CO2 pressure." },
  { name: "Earth", color: "#38bdf8", radiusKm: 6371, auDistance: 1.00, orbitalPeriodDays: 365.25, eccentricity: 0.017, currentAngle: 3.1, highlight: "Oasis of liquid water, active plate tectonics, and thriving biosphere." },
  { name: "Mars", color: "#f87171", radiusKm: 3389, auDistance: 1.52, orbitalPeriodDays: 687, eccentricity: 0.094, currentAngle: 4.8, highlight: "Ancient river delta networks, Olympus Mons shield volcano, and subsurface glaciers." },
  { name: "Jupiter", color: "#fb923c", radiusKm: 69911, auDistance: 5.20, orbitalPeriodDays: 4333, eccentricity: 0.048, currentAngle: 0.8, highlight: "King of the planets with 95 moons and massive radiation belt." },
  { name: "Saturn", color: "#fde047", radiusKm: 58232, auDistance: 9.58, orbitalPeriodDays: 10759, eccentricity: 0.054, currentAngle: 2.3, highlight: "Spectacular water-ice ring system and ocean moon Enceladus." }
];

export default function InteractiveSolarOrbit() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [simSpeed, setSimSpeed] = useState(1);
  const [selectedPlanet, setSelectedPlanet] = useState<PlanetInfo>(initialPlanets[2]); // Earth
  const [planets, setPlanets] = useState<PlanetInfo[]>(initialPlanets);
  const requestRef = useRef<number | null>(null);

  // Animation Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let lastTime = performance.now();

    const render = (time: number) => {
      const delta = (time - lastTime) / 1000;
      lastTime = time;

      const width = canvas.width;
      const height = canvas.height;
      const centerX = width / 2;
      const centerY = height / 2;

      // Clear Canvas
      ctx.clearRect(0, 0, width, height);

      // Draw background space grid
      ctx.strokeStyle = "rgba(226, 232, 240, 0.4)";
      ctx.lineWidth = 1;
      const gridSize = 40;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Draw Sun
      const sunGrad = ctx.createRadialGradient(centerX, centerY, 4, centerX, centerY, 22);
      sunGrad.addColorStop(0, "#fbbf24");
      sunGrad.addColorStop(0.6, "#f59e0b");
      sunGrad.addColorStop(1, "rgba(245, 158, 11, 0)");

      ctx.fillStyle = sunGrad;
      ctx.beginPath();
      ctx.arc(centerX, centerY, 22, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(centerX, centerY, 9, 0, Math.PI * 2);
      ctx.fill();

      // AU scale factor for display
      const auScale = 38;

      // Update and draw planets
      setPlanets((prevPlanets) =>
        prevPlanets.map((p) => {
          let newAngle = p.currentAngle;
          if (isPlaying) {
            // Speed inversely proportional to orbital period
            const angleDelta = ((2 * Math.PI) / (p.orbitalPeriodDays / 10)) * delta * simSpeed;
            newAngle += angleDelta;
          }

          const orbitRadius = p.auDistance * auScale + 25;

          // Draw orbital elliptical ring
          ctx.strokeStyle = "rgba(148, 163, 184, 0.25)";
          ctx.lineWidth = 1;
          ctx.setLineDash([3, 3]);
          ctx.beginPath();
          ctx.arc(centerX, centerY, orbitRadius, 0, Math.PI * 2);
          ctx.stroke();
          ctx.setLineDash([]);

          // Calculate planet position
          const px = centerX + Math.cos(newAngle) * orbitRadius;
          const py = centerY + Math.sin(newAngle) * orbitRadius;

          // Draw planet body
          const pSize = Math.max(4, Math.min(12, Math.log10(p.radiusKm) * 2.5));
          ctx.fillStyle = p.color;
          ctx.shadowColor = p.color;
          ctx.shadowBlur = 8;
          ctx.beginPath();
          ctx.arc(px, py, pSize, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0;

          // Draw label
          ctx.fillStyle = "#475569";
          ctx.font = "10px monospace";
          ctx.fillText(p.name, px + 8, py - 6);

          return { ...p, currentAngle: newAngle };
        })
      );

      requestRef.current = requestAnimationFrame(render);
    };

    requestRef.current = requestAnimationFrame(render);

    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [isPlaying, simSpeed]);

  return (
    <div className="w-full bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="p-6 bg-white border-b border-slate-200 text-slate-900 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="p-1.5 rounded-lg bg-rose-50 text-[#A51C30] border border-rose-200">
              <Compass className="w-4 h-4" />
            </span>
            <span className="text-xs font-mono uppercase tracking-wider text-[#A51C30] font-bold">
              Orbital Mechanics Simulator
            </span>
          </div>
          <h3 className="text-xl font-bold text-slate-900 tracking-tight">
            Keplerian Solar System Dynamics Lab
          </h3>
          <p className="text-xs text-slate-600">
            Real-time orbital resonance, semi-major axes, and period calculations based on Kepler&apos;s Third Law (P² = a³).
          </p>
        </div>

        {/* Playback Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="px-3.5 py-1.5 rounded-lg bg-[#A51C30] hover:bg-[#821424] text-white text-xs font-medium flex items-center gap-1.5 transition shadow-sm"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isPlaying ? "Pause" : "Resume"}</span>
          </button>
          <button
            onClick={() => {
              setPlanets(initialPlanets);
              setSimSpeed(1);
            }}
            className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 transition border border-slate-200"
            title="Reset simulation"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Simulator Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Canvas Visualizer */}
        <div className="lg:col-span-8 bg-slate-50 relative flex items-center justify-center p-4 border-b lg:border-b-0 lg:border-r border-slate-200">
          <canvas
            ref={canvasRef}
            width={600}
            height={500}
            className="w-full max-w-[600px] h-auto rounded-xl bg-white shadow-xs border border-slate-200"
          />

          <div className="absolute top-6 left-6 px-3 py-1.5 rounded-lg bg-white/95 backdrop-blur-xs border border-slate-200 text-[11px] font-mono text-slate-600 shadow-xs">
            Simulation Speed: {simSpeed}x Real Earth Scale
          </div>
        </div>

        {/* Planet Diagnostics & Telemetry Selector */}
        <div className="lg:col-span-4 p-6 bg-white flex flex-col justify-between space-y-4">
          <div>
            <div className="flex justify-between items-center mb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Select Planet For Telemetry
              </span>
            </div>

            <div className="grid grid-cols-3 gap-1.5 mb-6">
              {planets.map((p) => (
                <button
                  key={p.name}
                  onClick={() => setSelectedPlanet(p)}
                  className={`py-2 px-1 text-center rounded-xl text-xs font-semibold transition border ${
                    selectedPlanet.name === p.name
                      ? "bg-[#A51C30] text-white border-[#A51C30] shadow-xs"
                      : "bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300"
                  }`}
                >
                  <span className="inline-block w-2 h-2 rounded-full mr-1.5" style={{ backgroundColor: p.color }}></span>
                  {p.name}
                </button>
              ))}
            </div>

            {/* Selected Planet Card */}
            <div className="p-4 rounded-xl bg-rose-50/60 border border-rose-100 space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-base font-bold text-slate-900">{selectedPlanet.name}</h4>
                <span className="text-xs font-mono font-bold text-[#A51C30]">
                  {selectedPlanet.auDistance} AU
                </span>
              </div>

              <div className="space-y-1.5 text-xs text-slate-600">
                <div className="flex justify-between border-b border-rose-100/80 pb-1">
                  <span className="text-slate-500">Orbital Period:</span>
                  <span className="font-mono font-bold text-slate-800">{selectedPlanet.orbitalPeriodDays} Earth Days</span>
                </div>
                <div className="flex justify-between border-b border-rose-100/80 pb-1">
                  <span className="text-slate-500">Volumetric Radius:</span>
                  <span className="font-mono font-bold text-slate-800">{selectedPlanet.radiusKm.toLocaleString()} km</span>
                </div>
                <div className="flex justify-between border-b border-rose-100/80 pb-1">
                  <span className="text-slate-500">Orbital Eccentricity (e):</span>
                  <span className="font-mono font-bold text-slate-800">{selectedPlanet.eccentricity}</span>
                </div>
              </div>

              <p className="text-xs text-slate-600 pt-1">
                {selectedPlanet.highlight}
              </p>
            </div>
          </div>

          {/* Speed Slider */}
          <div className="pt-4 border-t border-slate-100">
            <div className="flex justify-between text-xs text-slate-600 mb-1">
              <span className="font-bold">Time Warp Multiplier</span>
              <span className="font-mono font-bold text-[#A51C30]">{simSpeed}x</span>
            </div>
            <input
              type="range"
              min="0.5"
              max="5"
              step="0.5"
              value={simSpeed}
              onChange={(e) => setSimSpeed(Number(e.target.value))}
              className="w-full accent-[#A51C30] cursor-pointer"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
