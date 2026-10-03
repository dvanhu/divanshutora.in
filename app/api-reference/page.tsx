import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { Terminal, Database, Code, ShieldCheck, ArrowRight, Copy } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Public Space Science REST API & Ephemeris Reference",
  description: "Comprehensive documentation for Harvard Astrophysics open REST and GraphQL endpoints for exoplanetary catalogs, real-time mission telemetry, and JWST spectra.",
};

export default function ApiReferencePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    "headline": "Harvard Astrophysics Public Space Science REST API Documentation",
    "description": "Developer API reference for planetary orbits, JWST spectra, and exoplanet archives.",
    "url": "https://divanshutora.in/api-reference"
  };

  return (
    <div className="py-10 bg-slate-50 min-h-screen">
      <JsonLd schema={jsonLd} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Developer API Reference" }]} />

        {/* Header */}
        <div className="mb-12 space-y-4 max-w-3xl">
          <div className="flex items-center gap-2 text-[#A51C30] text-xs font-bold uppercase tracking-wider">
            <Terminal className="w-4 h-4" />
            <span>Developer Documentation</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
            Space Data REST API Reference
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">
            Programmatic access to calibrated exoplanet parameters, JWST transmission spectra, high-energy X-ray events, and real-time celestial coordinates. Rate limits: 10,000 requests/hour unauthenticated.
          </p>
        </div>

        {/* API Endpoints Catalog */}
        <div className="space-y-10">
          {/* Endpoint 1 */}
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xs space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 rounded-xl bg-emerald-100 text-emerald-800 font-mono font-bold text-xs">
                  GET
                </span>
                <span className="font-mono text-sm sm:text-base font-bold text-slate-900">
                  /api/v2/exoplanets
                </span>
              </div>
              <span className="text-xs font-mono text-slate-400">Content-Type: application/json</span>
            </div>

            <p className="text-xs sm:text-sm text-slate-600">
              Query confirmed exoplanets from the NASA Exoplanet Archive with support for filtering by equilibrium temperature, planetary radius, and host star spectral type.
            </p>

            {/* Query Parameters Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border border-slate-200 rounded-xl overflow-hidden">
                <thead className="bg-slate-50 text-slate-700 font-bold uppercase font-mono">
                  <tr>
                    <th className="p-3 border-b border-slate-200">Parameter</th>
                    <th className="p-3 border-b border-slate-200">Type</th>
                    <th className="p-3 border-b border-slate-200">Required</th>
                    <th className="p-3 border-b border-slate-200">Description</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-mono text-slate-600">
                  <tr>
                    <td className="p-3 text-[#A51C30] font-semibold">habitable_zone</td>
                    <td className="p-3">boolean</td>
                    <td className="p-3 text-slate-400">false</td>
                    <td className="p-3">Filters worlds within conservative stellar habitable boundary</td>
                  </tr>
                  <tr>
                    <td className="p-3 text-[#A51C30] font-semibold">star_class</td>
                    <td className="p-3">string</td>
                    <td className="p-3 text-slate-400">false</td>
                    <td className="p-3">Spectral class (e.g., G, K, M)</td>
                  </tr>
                  <tr>
                    <td className="p-3 text-[#A51C30] font-semibold">min_radius_earth</td>
                    <td className="p-3">float</td>
                    <td className="p-3 text-slate-400">false</td>
                    <td className="p-3">Minimum radius in Earth Radii units (R_⊕)</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Response Code Block */}
            <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 text-xs font-mono text-slate-800">
              <div className="text-[10px] text-slate-500 border-b border-slate-200 pb-2 mb-2 font-bold">
                Sample JSON Response (200 OK)
              </div>
              <pre className="text-slate-800 overflow-x-auto">
{`{
  "status": "success",
  "count": 1,
  "data": [
    {
      "pl_name": "K2-18 b",
      "hostname": "K2-18",
      "pl_orbper": 32.9396,
      "pl_rade": 2.61,
      "pl_masse": 8.63,
      "pl_eqt": 255.0,
      "disc_year": 2015,
      "spectra_available": true,
      "atmospheric_molecules": ["H2O", "CH4", "CO2"]
    }
  ]
}`}
              </pre>
            </div>
          </div>

          {/* Endpoint 2 */}
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xs space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 font-mono font-bold text-xs">
                  GET
                </span>
                <span className="font-mono text-sm sm:text-base font-bold text-slate-900">
                  /api/v2/telemetry/active-fleet
                </span>
              </div>
              <span className="text-xs font-mono text-slate-500 font-medium">Real-time DSN Streams</span>
            </div>

            <p className="text-xs sm:text-sm text-slate-600">
              Returns instantaneous heliocentric positions, signal latency, and downlink data rates for NASA and ESA active probes (Voyager 1/2, JWST, Perseverance, Europa Clipper).
            </p>

            <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 text-xs font-mono text-slate-800">
              <pre className="text-slate-800 overflow-x-auto">
{`curl -X GET "https://divanshutora.in/api/v2/telemetry/active-fleet" \\
  -H "Accept: application/json"`}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
