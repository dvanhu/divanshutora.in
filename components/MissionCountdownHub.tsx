"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Rocket, Clock, Calendar, ChevronRight, ShieldCheck, Zap, Activity } from "lucide-react";

interface Milestone {
  id: string;
  name: string;
  agency: string;
  targetDate: string;
  displayDate: string;
  phase: string;
  description: string;
  destination: string;
  heroImage: string;
  link: string;
  metrics: { label: string; value: string }[];
}

const MILESTONES: Milestone[] = [
  {
    id: "artemis-2",
    name: "Artemis II: Crewed Lunar Orbit Flyby",
    agency: "NASA / ESA / CSA",
    targetDate: "2026-11-15T12:00:00Z",
    displayDate: "November 2026",
    phase: "Launch & Translunar Injection",
    description: "The first crewed voyage beyond low Earth orbit since Apollo 17 in 1972. Four astronauts will fly around the Moon's far side on a free-return trajectory.",
    destination: "Lunar Far Side / Deep Space",
    heroImage: "https://images.unsplash.com/photo-1541185933-ef5d8ed016c2?auto=format&fit=crop&w=1200&q=80",
    link: "/missions/artemis",
    metrics: [
      { label: "Crew", value: "4 Astronauts" },
      { label: "Vehicle", value: "SLS Block 1 + Orion" },
      { label: "Distance", value: "370,000 km" },
      { label: "Mission Duration", value: "10 Days" },
    ],
  },
  {
    id: "europa-clipper-arrival",
    name: "Europa Clipper: Jupiter Orbit Insertion",
    agency: "NASA JPL",
    targetDate: "2030-04-11T00:00:00Z",
    displayDate: "April 2030",
    phase: "Jovian Capture & Flybys",
    description: "Arrives at the Jovian system to conduct 49 close low-altitude flybys of ice moon Europa, measuring subsurface ocean depth, salinity, and plume ice vapor.",
    destination: "Jupiter & Moon Europa",
    heroImage: "https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?auto=format&fit=crop&w=1200&q=80",
    link: "/missions/europa-clipper",
    metrics: [
      { label: "Flybys", value: "49 Low Flybys" },
      { label: "Ice Penetrating Radar", value: "REASON Radar" },
      { label: "Ocean Salinity Probe", value: "PIMS Sensor" },
      { label: "Solar Array Span", value: "30.5 meters" },
    ],
  },
  {
    id: "roman-launch",
    name: "Nancy Grace Roman Space Telescope Launch",
    agency: "NASA GSFC / STScI",
    targetDate: "2027-05-01T00:00:00Z",
    displayDate: "May 2027",
    phase: "Launch to Sun-Earth L2",
    description: "Equipped with a 300-megapixel Wide-Field Instrument offering a field of view 100 times larger than Hubble, investigating dark energy and exoplanet microlensing.",
    destination: "Sun-Earth L2 (1.5M km)",
    heroImage: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80",
    link: "/missions/roman-space-telescope",
    metrics: [
      { label: "Camera Sensor", value: "300 Megapixels" },
      { label: "Field of View", value: "100x Hubble FOV" },
      { label: "Survey Capability", value: "Billions of Galaxies" },
      { label: "Coronagraph", value: "Direct Exoplanet Imager" },
    ],
  },
  {
    id: "artemis-3",
    name: "Artemis III: Lunar South Pole Surface Landing",
    agency: "NASA / Axiom / SpaceX",
    targetDate: "2027-09-30T00:00:00Z",
    displayDate: "September 2027",
    phase: "Starship HLS Moon Landing",
    description: "Humanity returns to the lunar surface at Shackleton Crater with the first woman and next man walking on the Moon, conducting water-ice sample extraction.",
    destination: "Lunar South Pole (89.9°S)",
    heroImage: "https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?auto=format&fit=crop&w=1200&q=80",
    link: "/missions/artemis",
    metrics: [
      { label: "Surface Stay", value: "6.5 Earth Days" },
      { label: "EVAs Planned", value: "4 Moonwalks" },
      { label: "Target Site", value: "Malapert Mountain" },
      { label: "Lander", value: "Starship HLS" },
    ],
  },
];

export default function MissionCountdownHub() {
  const [selectedMilestone, setSelectedMilestone] = useState<Milestone>(MILESTONES[0]);
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date().getTime();
      const target = new Date(selectedMilestone.targetDate).getTime();
      const difference = target - now;

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);
        setTimeLeft({ days, hours, minutes, seconds });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, [selectedMilestone]);

  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-100">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-xs font-mono font-bold text-[#A51C30] uppercase mb-2">
            <Clock className="w-3.5 h-3.5" />
            <span>Deep Space Mission Countdown Hub</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Upcoming Flight Milestones &amp; Orbital Windows
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Real-time orbital propagation countdowns to the next frontier missions of humanity.
          </p>
        </div>

        {/* Milestone Selector Tabs */}
        <div className="flex flex-wrap gap-2 p-1.5 bg-slate-100 rounded-2xl">
          {MILESTONES.map((m) => (
            <button
              key={m.id}
              onClick={() => setSelectedMilestone(m)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
                selectedMilestone.id === m.id
                  ? "bg-white text-slate-900 shadow-2xs font-bold"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {m.name.split(":")[0]}
            </button>
          ))}
        </div>
      </div>

      {/* Main Countdown Display Card in Clean Light Theme */}
      <div className="rounded-3xl overflow-hidden bg-gradient-to-br from-rose-50/40 via-white to-slate-50 text-slate-900 border border-slate-200 shadow-sm grid grid-cols-1 lg:grid-cols-12">
        {/* Left Col: Image Banner */}
        <div className="lg:col-span-5 relative min-h-[240px] lg:min-h-full bg-slate-900 overflow-hidden">
          <Image
            src={selectedMilestone.heroImage}
            alt={selectedMilestone.name}
            fill
            unoptimized
            className="object-cover opacity-95 transition-opacity duration-500"
            sizes="(max-width: 1024px) 100vw, 40vw"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-slate-950/80 via-slate-950/30 to-transparent pointer-events-none" />
          <div className="absolute top-4 left-4 z-10">
            <span className="px-3 py-1 rounded-full bg-[#A51C30] text-white text-xs font-mono font-bold shadow-md">
              {selectedMilestone.agency}
            </span>
          </div>
          <div className="absolute bottom-4 left-4 right-4 text-xs font-mono text-white/90 font-medium z-10 drop-shadow-md">
            Destination: {selectedMilestone.destination}
          </div>
        </div>

        {/* Right Col: Live Countdown Digits & Details */}
        <div className="lg:col-span-7 p-6 sm:p-8 space-y-6 flex flex-col justify-between">
          <div className="space-y-2">
            <div className="text-xs font-mono text-[#A51C30] font-bold uppercase tracking-wider">
              {selectedMilestone.phase} &bull; {selectedMilestone.displayDate}
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-slate-900">{selectedMilestone.name}</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-serif">
              {selectedMilestone.description}
            </p>
          </div>

          {/* Ticking Numbers Grid */}
          <div className="grid grid-cols-4 gap-2 sm:gap-4 text-center">
            <div className="p-3 sm:p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs">
              <span className="text-2xl sm:text-4xl font-black font-mono text-[#A51C30] block">
                {String(timeLeft.days).padStart(2, "0")}
              </span>
              <span className="text-[10px] sm:text-xs font-mono text-slate-500 uppercase mt-1 block font-semibold">
                Days
              </span>
            </div>
            <div className="p-3 sm:p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs">
              <span className="text-2xl sm:text-4xl font-black font-mono text-slate-900 block">
                {String(timeLeft.hours).padStart(2, "0")}
              </span>
              <span className="text-[10px] sm:text-xs font-mono text-slate-500 uppercase mt-1 block font-semibold">
                Hours
              </span>
            </div>
            <div className="p-3 sm:p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs">
              <span className="text-2xl sm:text-4xl font-black font-mono text-slate-900 block">
                {String(timeLeft.minutes).padStart(2, "0")}
              </span>
              <span className="text-[10px] sm:text-xs font-mono text-slate-500 uppercase mt-1 block font-semibold">
                Mins
              </span>
            </div>
            <div className="p-3 sm:p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs">
              <span className="text-2xl sm:text-4xl font-black font-mono text-sky-700 block animate-pulse">
                {String(timeLeft.seconds).padStart(2, "0")}
              </span>
              <span className="text-[10px] sm:text-xs font-mono text-slate-500 uppercase mt-1 block font-semibold">
                Secs
              </span>
            </div>
          </div>

          {/* Technical Specs Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-slate-200 text-left">
            {selectedMilestone.metrics.map((m, idx) => (
              <div key={idx} className="p-2 rounded-xl bg-white border border-slate-200 shadow-2xs">
                <span className="text-[9px] uppercase font-mono text-slate-400 block">{m.label}</span>
                <span className="text-xs font-bold text-slate-800 font-mono block truncate">{m.value}</span>
              </div>
            ))}
          </div>

          <div className="pt-2">
            <Link
              href={selectedMilestone.link}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#A51C30] hover:bg-[#821424] text-white font-semibold text-xs transition shadow-md shadow-rose-950/20"
            >
              <span>Read Comprehensive Mission Dossier</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
