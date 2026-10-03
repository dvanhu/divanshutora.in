"use client";

import React, { useState, useEffect, useRef } from "react";
import { Globe2, Sparkles, Sun, Eye, RotateCw, Layers, ShieldCheck, Thermometer, Radio } from "lucide-react";

interface PlanetClass {
  id: string;
  name: string;
  prototype: string;
  type: string;
  description: string;
  colorBase: string; // Hex
  colorAtmosphere: string;
  colorSecondary: string;
  temperature: string;
  surfacePressure: string;
  atmosphericComposition: string[];
  habitabilityIndex: string;
  radiusEarth: number;
}

const PLANET_CLASSES: PlanetClass[] = [
  {
    id: "hycean",
    name: "Hycean Ocean Planet",
    prototype: "K2-18b",
    type: "Sub-Neptune / Water World",
    description: "A vast global liquid water ocean underneath a thick, hydrogen-rich atmosphere. JWST detected methane and carbon dioxide with potential prebiotic sulfur signatures.",
    colorBase: "#0c4a6e",
    colorSecondary: "#0284c7",
    colorAtmosphere: "rgba(56, 189, 248, 0.4)",
    temperature: "255 K (-18 °C)",
    surfacePressure: "10 - 100 bar",
    atmosphericComposition: ["H₂ (85%)", "He (12%)", "CH₄ (1.5%)", "CO₂ (0.5%)", "H₂O vapor"],
    habitabilityIndex: "0.73 (Candidate)",
    radiusEarth: 2.61,
  },
  {
    id: "lava-world",
    name: "Ultra-Hot Magma Super-Earth",
    prototype: "55 Cancri e (Janssen)",
    type: "Tidally Locked Magma Ocean",
    description: "Orbits dangerously close to its host star. The dayside surface is an incandescent global magma ocean exceeding 2,500 K, with rock vapor raining down on the nightside.",
    colorBase: "#450a0a",
    colorSecondary: "#ea580c",
    colorAtmosphere: "rgba(249, 115, 22, 0.5)",
    temperature: "2,573 K (2,300 °C)",
    surfacePressure: "Carbon-rich mineral vapor",
    atmosphericComposition: ["CO / CO₂ (70%)", "SiO gas", "Sodium vapor", "Silicates"],
    habitabilityIndex: "0.00 (Sterile Extreme)",
    radiusEarth: 1.88,
  },
  {
    id: "hot-jupiter",
    name: "Irradiated Hot Jupiter",
    prototype: "WASP-39b",
    type: "Gas Giant with High-Speed Winds",
    description: "Puffed-up gas giant with silicate cloud decks and intense ultraviolet photochemistry. First exoplanet with definitive sulfur dioxide (SO₂) smog detected by JWST.",
    colorBase: "#7c2d12",
    colorSecondary: "#f59e0b",
    colorAtmosphere: "rgba(251, 191, 36, 0.35)",
    temperature: "1,166 K (893 °C)",
    surfacePressure: "> 1,000 bar (No solid surface)",
    atmosphericComposition: ["H₂ / He (95%)", "H₂O vapor", "SO₂ (Photochemical)", "CO₂"],
    habitabilityIndex: "0.00 (Gas Giant)",
    radiusEarth: 14.2,
  },
  {
    id: "terrestrial-habitable",
    name: "Temperate Terrestrial Earth-Analog",
    prototype: "TRAPPIST-1e",
    type: "Rocky Habitable-Zone World",
    description: "Earth-mass rocky world orbiting within the conservative habitable zone of an M-dwarf star. Possesses a compact rocky core, liquid surface water, and potential nitrogen-oxygen atmosphere.",
    colorBase: "#064e3b",
    colorSecondary: "#0284c7",
    colorAtmosphere: "rgba(167, 243, 208, 0.4)",
    temperature: "246 K (-27 °C)",
    surfacePressure: "1.0 - 1.5 bar",
    atmosphericComposition: ["N₂ (78%)", "O₂ / CO₂", "H₂O vapor", "Argon"],
    habitabilityIndex: "0.85 (High Priority)",
    radiusEarth: 0.92,
  },
];

export default function Exoplanet3DVisualizer() {
  const [selectedPlanet, setSelectedPlanet] = useState<PlanetClass>(PLANET_CLASSES[0]);
  const [rotationSpeed, setRotationSpeed] = useState<number>(1.0);
  const [lightAngle, setLightAngle] = useState<number>(0.5); // 0 to 1 (day-night terminator)
  const [hazeIntensity, setHazeIntensity] = useState<number>(0.6);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let rotationAngle = 0;

    const render = () => {
      const width = canvas.width;
      const height = canvas.height;
      const cx = width / 2;
      const cy = height / 2;
      const radius = Math.min(width, height) * 0.36;

      ctx.clearRect(0, 0, width, height);

      // Deep space backdrop
      ctx.fillStyle = "#030712";
      ctx.fillRect(0, 0, width, height);

      // Background Starfield
      ctx.fillStyle = "rgba(255, 255, 255, 0.6)";
      for (let i = 0; i < 60; i++) {
        const sx = (Math.sin(i * 47) * 50000) % width;
        const sy = (Math.cos(i * 19) * 50000) % height;
        if (Math.hypot(sx - cx, sy - cy) > radius + 20) {
          ctx.beginPath();
          ctx.arc(Math.abs(sx), Math.abs(sy), i % 3 === 0 ? 1.2 : 0.7, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Outer Atmospheric Glow (Rayleigh scattering halo)
      const glowGrad = ctx.createRadialGradient(cx, cy, radius * 0.85, cx, cy, radius * 1.25);
      glowGrad.addColorStop(0, selectedPlanet.colorAtmosphere);
      glowGrad.addColorStop(1, "transparent");
      ctx.fillStyle = glowGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.25, 0, Math.PI * 2);
      ctx.fill();

      // Planet Sphere Base (Clip Path)
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.clip();

      // 1. Base Planet Color Fill
      ctx.fillStyle = selectedPlanet.colorBase;
      ctx.fillRect(0, 0, width, height);

      // 2. Procedural Dynamic Cloud / Surface Bands (Rotated across sphere)
      rotationAngle += 0.008 * rotationSpeed;
      const bands = 12;
      for (let i = 0; i < bands; i++) {
        const bandY = cy - radius + (radius * 2 * (i / bands));
        const bandH = (radius * 2) / bands;
        const offset = Math.sin(rotationAngle + i * 0.8) * (radius * 0.4);

        const bandGrad = ctx.createLinearGradient(cx - radius + offset, bandY, cx + radius + offset, bandY);
        bandGrad.addColorStop(0, selectedPlanet.colorSecondary);
        bandGrad.addColorStop(0.5, selectedPlanet.colorBase);
        bandGrad.addColorStop(1, selectedPlanet.colorSecondary);

        ctx.fillStyle = bandGrad;
        ctx.globalAlpha = 0.65;
        ctx.fillRect(cx - radius, bandY, radius * 2, bandH * 0.9);
      }
      ctx.globalAlpha = 1.0;

      // 3. Dynamic Atmospheric Haze Swirls
      if (hazeIntensity > 0) {
        ctx.fillStyle = selectedPlanet.colorAtmosphere;
        ctx.globalAlpha = hazeIntensity * 0.5;
        for (let j = 0; j < 6; j++) {
          const swirlX = cx + Math.sin(rotationAngle * 1.5 + j) * (radius * 0.7);
          const swirlY = cy + Math.cos(rotationAngle + j * 1.2) * (radius * 0.5);
          ctx.beginPath();
          ctx.ellipse(swirlX, swirlY, radius * 0.35, radius * 0.15, rotationAngle + j, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1.0;
      }

      // 4. 3D Spherical Shading & Day/Night Terminator Shadow
      const lightX = cx - radius * (1.2 - lightAngle * 2.4);
      const lightY = cy - radius * 0.6;
      const sphereShade = ctx.createRadialGradient(lightX, lightY, radius * 0.2, cx, cy, radius * 1.05);
      sphereShade.addColorStop(0, "rgba(255, 255, 255, 0.45)");
      sphereShade.addColorStop(0.4, "rgba(255, 255, 255, 0.05)");
      sphereShade.addColorStop(0.8, "rgba(0, 0, 0, 0.75)");
      sphereShade.addColorStop(1, "rgba(0, 0, 0, 0.98)");

      ctx.fillStyle = sphereShade;
      ctx.fillRect(0, 0, width, height);

      ctx.restore();

      // Atmospheric Rim Limb Highlight
      ctx.strokeStyle = selectedPlanet.colorAtmosphere;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.stroke();

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => cancelAnimationFrame(animationFrameId);
  }, [selectedPlanet, rotationSpeed, lightAngle, hazeIntensity]);

  return (
    <div className="bg-slate-950 text-white rounded-3xl border border-slate-800 shadow-2xl p-6 sm:p-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-950/70 border border-rose-800 text-xs font-mono font-bold text-rose-300 uppercase mb-2">
            <Globe2 className="w-3.5 h-3.5" />
            <span>Interactive 3D Planetary Atmosphere Engine</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Exoplanetary Archetype Atmospheric Visualizer
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Simulate 3D rotating planetary atmospheres, Rayleigh scattering halos, day-night terminators, and chemical compositions.
          </p>
        </div>

        {/* Planet Archetype Selector */}
        <div className="flex flex-wrap gap-2 p-1.5 bg-slate-900 border border-slate-800 rounded-2xl">
          {PLANET_CLASSES.map((p) => (
            <button
              key={p.id}
              onClick={() => setSelectedPlanet(p)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
                selectedPlanet.id === p.id
                  ? "bg-white text-slate-950 shadow-2xs font-bold"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              {p.prototype}
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid: 3D Visualizer Canvas + Atmospheric Science Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Col: 3D Canvas + Sliders */}
        <div className="lg:col-span-7 space-y-4">
          <div className="relative rounded-3xl overflow-hidden border border-slate-800 bg-slate-950 flex items-center justify-center shadow-inner">
            <canvas
              ref={canvasRef}
              width={560}
              height={400}
              className="w-full h-[320px] sm:h-[400px] block"
            />

            {/* Prototype Overlay Badge */}
            <div className="absolute top-4 left-4 p-3 rounded-2xl bg-slate-900/80 backdrop-blur-md border border-slate-800">
              <span className="text-[10px] uppercase font-mono text-rose-300 block font-bold">{selectedPlanet.type}</span>
              <span className="text-base font-black text-white">{selectedPlanet.name}</span>
              <span className="text-xs text-slate-400 font-mono block">Benchmark: {selectedPlanet.prototype}</span>
            </div>
          </div>

          {/* Controls Sliders */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 rounded-2xl bg-slate-900 border border-slate-800 text-xs">
            <div>
              <div className="flex justify-between font-mono text-slate-300 mb-1">
                <span>Rotation Velocity</span>
                <span className="text-rose-400">{rotationSpeed.toFixed(1)}x</span>
              </div>
              <input
                type="range"
                min="0.0"
                max="3.0"
                step="0.1"
                value={rotationSpeed}
                onChange={(e) => setRotationSpeed(parseFloat(e.target.value))}
                className="w-full accent-[#A51C30] cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between font-mono text-slate-300 mb-1">
                <span>Day/Night Terminator</span>
                <span className="text-cyan-400">{(lightAngle * 100).toFixed(0)}%</span>
              </div>
              <input
                type="range"
                min="0.0"
                max="1.0"
                step="0.05"
                value={lightAngle}
                onChange={(e) => setLightAngle(parseFloat(e.target.value))}
                className="w-full accent-cyan-500 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between font-mono text-slate-300 mb-1">
                <span>Atmospheric Haze</span>
                <span className="text-amber-400">{(hazeIntensity * 100).toFixed(0)}%</span>
              </div>
              <input
                type="range"
                min="0.0"
                max="1.0"
                step="0.05"
                value={hazeIntensity}
                onChange={(e) => setHazeIntensity(parseFloat(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Right Col: Atmospheric Composition & Science Parameters */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-rose-400" />
              <span>Atmospheric Spectroscopy Profile</span>
            </h3>

            <p className="text-xs text-slate-300 leading-relaxed font-serif">
              {selectedPlanet.description}
            </p>

            {/* Metrics */}
            <div className="grid grid-cols-2 gap-2 text-xs font-mono">
              <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800">
                <span className="text-[10px] text-slate-500 block">Equilibrium Temp</span>
                <span className="text-rose-400 font-bold">{selectedPlanet.temperature}</span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800">
                <span className="text-[10px] text-slate-500 block">Surface Pressure</span>
                <span className="text-cyan-400 font-bold truncate block">{selectedPlanet.surfacePressure}</span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800">
                <span className="text-[10px] text-slate-500 block">Earth Similarity / Hab</span>
                <span className="text-emerald-400 font-bold">{selectedPlanet.habitabilityIndex}</span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800">
                <span className="text-[10px] text-slate-500 block">Planetary Radius</span>
                <span className="text-amber-300 font-bold">{selectedPlanet.radiusEarth} R⊕</span>
              </div>
            </div>

            {/* Molecular Species */}
            <div className="space-y-2 pt-2 border-t border-slate-800">
              <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider block">
                Detected Molecular Atmospheric Species:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {selectedPlanet.atmosphericComposition.map((gas, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-slate-200 text-xs font-mono font-medium"
                  >
                    {gas}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
