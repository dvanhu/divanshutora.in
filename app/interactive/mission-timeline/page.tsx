import React from "react";
import type { Metadata } from "next";
import MissionCountdownHub from "@/components/MissionCountdownHub";
import Breadcrumbs from "@/components/Breadcrumbs";
import { Rocket, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Deep Space Flight Milestones & Mission Countdown Hub",
  description: "Live real-time ticking flight countdowns to Artemis II lunar orbit, Europa Clipper Jupiter arrival, and Nancy Grace Roman Space Telescope launch.",
};

export default function MissionTimelinePage() {
  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <Breadcrumbs
          items={[
            { label: "Missions", href: "/missions" },
            { label: "Mission Milestones & Countdowns", href: "/interactive/mission-timeline" },
          ]}
        />

        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-xs font-mono font-bold text-[#A51C30] uppercase">
            <Rocket className="w-3.5 h-3.5" />
            <span>Deep Space Telemetry Chronology</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            Flight Milestones &amp; Orbital Arrival Windows
          </h1>
          <p className="text-slate-600 max-w-3xl text-base sm:text-lg">
            Track humanity&apos;s active and upcoming deep-space spacecraft trajectories with sub-second precision countdown clocks.
          </p>
        </div>

        <MissionCountdownHub />
      </div>
    </div>
  );
}
