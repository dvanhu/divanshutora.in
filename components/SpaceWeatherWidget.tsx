"use client";

import React, { useState } from "react";
import { Sun, Activity, Zap, Radio, ShieldCheck, AlertTriangle, ChevronRight, Info } from "lucide-react";

export default function SpaceWeatherWidget() {
  const [activeTab, setActiveTab] = useState<"weather" | "transients">("weather");

  const weatherMetrics = [
    {
      label: "Planetary K-Index (Kp)",
      value: "2.33",
      status: "Quiet (G0)",
      color: "text-emerald-500",
      bg: "bg-emerald-50 border-emerald-200",
      description: "Low geomagnetic storm probability. Aurora limited to high latitudes.",
    },
    {
      label: "Solar Radio Flux (10.7 cm)",
      value: "184 sfu",
      status: "High Solar Cycle 25",
      color: "text-amber-500",
      bg: "bg-amber-50 border-amber-200",
      description: "Elevated ultraviolet ionization in the ionospheric F-layer.",
    },
    {
      label: "Solar Wind Speed",
      value: "418 km/s",
      status: "Nominal Stream",
      color: "text-blue-500",
      bg: "bg-blue-50 border-blue-200",
      description: "Coronal hole high-speed stream passing Earth magnetosphere.",
    },
    {
      label: "Sunspot Number (SSN)",
      value: "152 Active",
      status: "Solar Maximum",
      color: "text-rose-500",
      bg: "bg-rose-50 border-rose-200",
      description: "9 active magnetic bipolar regions facing Earth.",
    },
  ];

  const transientAlerts = [
    {
      id: "GCN-35421",
      type: "Gamma-Ray Burst (GRB)",
      source: "Fermi GBM / Swift-BAT",
      coords: "RA 14h 22m 10s, Dec +18° 12′ 04″",
      t0: "24 mins ago",
      duration: "T90 = 42.8 s",
      severity: "High Energy Alert",
    },
    {
      id: "LVK-S250328",
      type: "Gravitational Wave Candidate",
      source: "LIGO-Hanford / Virgo",
      coords: "90% Area: 124 sq deg (Centaurus)",
      t0: "2 hours ago",
      duration: "Binary Black Hole (~34 + 28 M☉)",
      severity: "G-Wave Trigger",
    },
    {
      id: "TNS-2025atq",
      type: "Supernova Type Ia",
      source: "Zwicky Transient Facility (ZTF)",
      coords: "Host: NGC 3898 (z = 0.0039)",
      t0: "5 hours ago",
      duration: "Mag = 14.8 (Rising)",
      severity: "Optical Transient",
    },
  ];

  return (
    <div className="rounded-2xl bg-white border border-slate-200/90 shadow-sm p-5 sm:p-6 overflow-hidden">
      {/* Header with Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-rose-50 border border-rose-100 text-[#A51C30]">
            <Sun className="w-5 h-5 animate-spin-slow" />
          </div>
          <div>
            <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
              <span>Space Weather &amp; Transient Observatory</span>
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
            </h3>
            <p className="text-xs text-slate-500">
              Live heliospheric conditions &amp; automated GCN transient triggers
            </p>
          </div>
        </div>

        {/* Tab Toggle */}
        <div className="flex rounded-xl bg-slate-100 p-1 text-xs font-semibold">
          <button
            onClick={() => setActiveTab("weather")}
            className={`px-3 py-1.5 rounded-lg transition ${
              activeTab === "weather"
                ? "bg-white text-slate-900 shadow-2xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Heliospheric Weather
          </button>
          <button
            onClick={() => setActiveTab("transients")}
            className={`px-3 py-1.5 rounded-lg transition flex items-center gap-1.5 ${
              activeTab === "transients"
                ? "bg-white text-slate-900 shadow-2xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <span>Live Transients</span>
            <span className="px-1.5 py-0.2 rounded-full bg-rose-100 text-[#A51C30] text-[10px]">
              3 Active
            </span>
          </button>
        </div>
      </div>

      {/* Tab 1: Weather Metrics */}
      {activeTab === "weather" ? (
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {weatherMetrics.map((item, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl border border-slate-200/70 bg-slate-50/50 hover:bg-white hover:border-slate-300 transition shadow-2xs flex flex-col justify-between"
            >
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-1">
                  {item.label}
                </div>
                <div className="text-2xl font-black font-mono text-slate-900 tracking-tight">
                  {item.value}
                </div>
                <div className="mt-1.5">
                  <span
                    className={`inline-block text-[11px] font-semibold px-2 py-0.5 rounded-md border ${item.bg} ${item.color}`}
                  >
                    {item.status}
                  </span>
                </div>
              </div>
              <p className="text-[11px] text-slate-500 mt-3 pt-2 border-t border-slate-200/60 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      ) : (
        /* Tab 2: Transient Triggers */
        <div className="mt-5 space-y-3">
          {transientAlerts.map((alert, idx) => (
            <div
              key={idx}
              className="p-3.5 sm:p-4 rounded-xl border border-slate-200 bg-slate-50/60 hover:bg-rose-50/30 transition flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-mono text-xs font-bold text-slate-900">{alert.id}</span>
                  <span className="px-2 py-0.5 rounded-full bg-rose-100 text-[#A51C30] text-[10px] font-bold">
                    {alert.type}
                  </span>
                  <span className="text-[11px] text-slate-400 font-mono">• {alert.t0}</span>
                </div>
                <div className="text-xs text-slate-600 flex items-center gap-2">
                  <span className="font-medium text-slate-700">Source: {alert.source}</span>
                  <span className="text-slate-300">|</span>
                  <span className="font-mono text-[11px] text-slate-500">{alert.coords}</span>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0 self-start sm:self-center">
                <div className="text-right hidden sm:block">
                  <div className="text-[11px] font-mono text-slate-500">{alert.duration}</div>
                  <div className="text-[10px] font-semibold text-emerald-600">CONFIRMED TRIGGER</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
