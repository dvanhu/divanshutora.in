"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Activity, Clock, Radio, Zap, ChevronRight, Compass } from "lucide-react";

export default function LiveTelemetryHeader() {
  const [timeState, setTimeState] = useState({
    utc: "",
    julianDate: "",
    siderealTime: "",
  });

  const [voyagerKm, setVoyagerKm] = useState(24420195000); // ~163.23 AU in km
  const [voyagerAu, setVoyagerAu] = useState(163.238491);

  useEffect(() => {
    const updateTimes = () => {
      const now = new Date();
      const timeMs = now.getTime();
      const jd = (timeMs / 86400000.0) + 2440587.5;

      const d = jd - 2451545.0;
      let gmstHours = (18.697374558 + 24.06570982441908 * d) % 24;
      if (gmstHours < 0) gmstHours += 24;
      const gmstH = Math.floor(gmstHours);
      const gmstM = Math.floor((gmstHours - gmstH) * 60);
      const gmstS = Math.floor(((gmstHours - gmstH) * 60 - gmstM) * 60);
      const gmstStr = `${String(gmstH).padStart(2, "0")}:${String(gmstM).padStart(2, "0")}:${String(gmstS).padStart(2, "0")} GMST`;

      setTimeState({
        utc: now.toISOString().slice(11, 19) + " UTC",
        julianDate: `JD ${jd.toFixed(4)}`,
        siderealTime: gmstStr,
      });

      setVoyagerKm((prev) => prev + 15.2);
      setVoyagerAu((prev) => prev + (15.2 / 149597870.7));
    };

    updateTimes();
    const interval = setInterval(updateTimes, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-slate-100/90 text-slate-700 text-xs border-b border-slate-200 select-none">
      {/* Upper ticker for Mobile / Desktop */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-1.5 flex flex-col sm:flex-row justify-between items-center gap-2">
        {/* Live Network & Clock */}
        <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-start">
          <div className="flex items-center gap-2 shrink-0">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600"></span>
            </span>
            <span className="font-mono text-[11px] font-bold text-slate-900 tracking-wider uppercase">
              DEEP SPACE NETWORK
            </span>
          </div>

          <div className="flex items-center gap-2 font-mono text-[11px] text-slate-700 bg-white px-2.5 py-0.5 rounded-full border border-slate-200 shadow-2xs">
            <Clock className="w-3 h-3 text-[#A51C30] shrink-0" />
            <span className="font-semibold text-slate-900">{timeState.utc || "00:00:00 UTC"}</span>
            <span className="hidden md:inline text-slate-300">|</span>
            <span className="hidden md:inline text-slate-600">{timeState.julianDate}</span>
            <span className="hidden lg:inline text-slate-300">|</span>
            <span className="hidden lg:inline text-[#A51C30] font-medium">{timeState.siderealTime}</span>
          </div>
        </div>

        {/* Spacecraft Telemetry Feed */}
        <div className="flex items-center gap-4 text-[11px] font-mono w-full sm:w-auto justify-between sm:justify-end overflow-x-auto no-scrollbar">
          <div className="flex items-center gap-1.5 text-slate-700 shrink-0">
            <Radio className="w-3 h-3 text-cyan-600 animate-pulse" />
            <span className="font-medium text-slate-600">VOYAGER 1:</span>
            <span className="text-slate-900 font-bold">{voyagerAu.toFixed(5)} AU</span>
            <span className="text-[10px] text-slate-500 hidden xl:inline">
              ({(voyagerKm / 1e9).toFixed(3)}B km)
            </span>
          </div>

          <div className="hidden md:flex items-center gap-1.5 text-slate-700 shrink-0">
            <Zap className="w-3 h-3 text-amber-600" />
            <span className="font-medium text-slate-600">JWST:</span>
            <span className="text-slate-900 font-semibold">L2 HALO ORBIT</span>
          </div>

          <Link
            href="/interactive/calculators"
            className="inline-flex items-center gap-1 text-[#A51C30] hover:text-[#821424] transition text-[11px] shrink-0 font-sans font-bold"
          >
            <span>Calculators</span>
            <ChevronRight className="w-3 h-3" />
          </Link>
        </div>
      </div>
    </div>
  );
}
