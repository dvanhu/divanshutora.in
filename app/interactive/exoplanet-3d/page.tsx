import React from "react";
import type { Metadata } from "next";
import Exoplanet3DVisualizer from "@/components/Exoplanet3DVisualizer";
import Breadcrumbs from "@/components/Breadcrumbs";
import { Globe2 } from "lucide-react";

export const metadata: Metadata = {
  title: "3D Exoplanetary Atmosphere Visualizer",
  description: "Interactive procedural 3D exoplanet atmosphere simulation for Hycean ocean worlds, lava planets, hot Jupiters, and habitable Earth analogs.",
};

export default function Exoplanet3DPage() {
  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <Breadcrumbs
          items={[
            { label: "Interactive Tools", href: "/interactive/calculators" },
            { label: "3D Exoplanet Atmosphere Visualizer", href: "/interactive/exoplanet-3d" },
          ]}
        />

        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-xs font-mono font-bold text-[#A51C30] uppercase">
            <Globe2 className="w-3.5 h-3.5" />
            <span>Interactive 3D Atmospheric Simulator</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            3D Exoplanetary Atmosphere Engine
          </h1>
          <p className="text-slate-600 max-w-3xl text-base sm:text-lg">
            Interact with procedural 3D planetary atmospheres, adjust day-night illumination terminators, and inspect chemical molecular spectral fingerprints.
          </p>
        </div>

        <Exoplanet3DVisualizer />
      </div>
    </div>
  );
}
