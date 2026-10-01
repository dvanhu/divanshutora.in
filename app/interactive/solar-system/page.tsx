import React from "react";
import { Metadata } from "next";
import { Compass, Info, CheckCircle2 } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import InteractiveSolarOrbit from "@/components/InteractiveSolarOrbit";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Solar System Orbit & Planetary Mechanics Simulator",
  description: "Interactive orbital mechanics simulator demonstrating Kepler's laws of planetary motion, semi-major axes, eccentricities, and orbital velocities for the Solar System.",
};

export default function SolarSystemInteractivePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "Solar System Orbit Simulator",
    "applicationCategory": "EducationalApplication",
    "operatingSystem": "Web",
    "description": "Interactive orbital simulator calculating planetary periods and AU distances."
  };

  return (
    <div className="py-10 bg-slate-50 min-h-screen">
      <JsonLd schema={jsonLd} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Interactive Tools" }, { label: "Solar System Orbit Simulator" }]} />

        {/* Header */}
        <div className="mb-8 space-y-3 max-w-3xl">
          <div className="flex items-center gap-2 text-[#A51C30] text-xs font-bold uppercase tracking-wider">
            <Compass className="w-4 h-4" />
            <span>Astrophysics Lab</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
            Solar System Orbit Simulator
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">
            Experiment with planetary orbital velocity, Keplerian resonance, and astronomical unit distances across the inner and outer Solar System.
          </p>
        </div>

        {/* Embedded Simulator */}
        <div className="mb-12">
          <InteractiveSolarOrbit />
        </div>

        {/* Scientific Context */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-8 bg-white rounded-3xl border border-slate-200 shadow-xs space-y-4">
            <h2 className="text-xl font-bold text-slate-900">Kepler&apos;s Laws of Planetary Motion</h2>
            <div className="space-y-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
              <p>
                <strong>1. Law of Ellipses:</strong> The orbit of a planet is an ellipse with the Sun located at one of the two focal points.
              </p>
              <p>
                <strong>2. Law of Equal Areas:</strong> A line segment joining a planet and the Sun sweeps out equal areas during equal intervals of time.
              </p>
              <p>
                <strong>3. Law of Harmonies:</strong> The square of the orbital period ($P^2$) is directly proportional to the cube of the semi-major axis ($a^3$) of its orbit:
              </p>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 font-mono text-center text-[#A51C30] font-bold">
                P² (years) = a³ (AU)
              </div>
            </div>
          </div>

          <div className="p-8 bg-white rounded-3xl border border-slate-200 shadow-xs space-y-4">
            <h2 className="text-xl font-bold text-slate-900">Orbital Eccentricity & Perturbations</h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              While Earth enjoys a nearly circular orbit ($e = 0.017$), Mercury ($e = 0.205$) exhibits pronounced perihelion precession driven by Einsteinian spacetime curvature. Gravitational interactions between giant outer planets (Jupiter and Saturn) create orbital resonances that govern asteroid belts and Kuiper belt structures.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
