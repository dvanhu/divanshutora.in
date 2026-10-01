"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  Telescope, 
  Search, 
  Menu, 
  X, 
  ChevronDown, 
  Rocket, 
  Atom, 
  Database, 
  BookOpen, 
  Activity, 
  Sparkles,
  Compass,
  Cpu
} from "lucide-react";
import SearchModal from "./SearchModal";

export default function Navbar() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-200/90 transition-all shadow-2xs">
        {/* Top Mini Banner / Live Status */}
        <div className="bg-slate-950 text-slate-300 text-xs py-1.5 px-4 sm:px-8 flex justify-between items-center border-b border-slate-800">
          <div className="flex items-center gap-2 overflow-hidden">
            <span className="flex h-2 w-2 relative shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="font-mono text-[11px] text-slate-200 truncate">
              ASTROPHYSICS TELEMETRY: ALL 18 GLOBAL OBSERVATORY NODES NOMINAL
            </span>
          </div>
          <div className="hidden md:flex items-center gap-4 text-[11px] font-mono text-slate-400">
            <span>JWST: SUN-EARTH L2 (1.5M KM)</span>
            <span>VOYAGER 1: 163.2 AU</span>
            <Link href="/api-reference" className="text-rose-300 hover:text-white transition">
              PUBLIC API v2.4 →
            </Link>
          </div>
        </div>

        {/* Main Navbar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          {/* Logo with Crest */}
          <Link href="/" className="flex items-center gap-3 group shrink-0 py-1">
            <div className="relative w-11 h-11 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-300">
              <Image
                src="/harvard-logo.svg"
                alt="Astrophysics Research Crest"
                width={44}
                height={44}
                priority
                className="object-contain drop-shadow-sm"
              />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-serif font-black tracking-tight text-xl text-slate-900 leading-none">
                  ASTROPHYSICS
                </span>
              </div>
              <p className="text-[11px] tracking-wide text-slate-600 font-serif mt-0.5">
                Center for Deep Space Research
              </p>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 text-sm font-medium text-slate-700">
            {/* Missions Dropdown */}
            <div 
              className="relative group"
              onMouseEnter={() => setOpenDropdown("missions")}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button className="flex items-center gap-1 px-3 py-2 rounded-lg hover:text-[#A51C30] hover:bg-rose-50/60 transition">
                <span>Missions</span>
                <ChevronDown className="w-4 h-4 text-slate-400 group-hover:text-[#A51C30] transition" />
              </button>

              {openDropdown === "missions" && (
                <div className="absolute top-full left-0 w-80 bg-white rounded-2xl shadow-xl border border-slate-200/80 p-3 grid gap-1 animate-in fade-in slide-in-from-top-2 duration-150">
                  <div className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Active &amp; Upcoming Campaigns
                  </div>
                  <Link href="/missions/james-webb" className="flex items-start gap-2.5 p-2 rounded-xl hover:bg-rose-50 transition">
                    <Sparkles className="w-4 h-4 text-[#A51C30] mt-1 shrink-0" />
                    <div>
                      <div className="text-xs font-semibold text-slate-900">James Webb Space Telescope</div>
                      <div className="text-[11px] text-slate-500">Deep infrared early universe survey</div>
                    </div>
                  </Link>
                  <Link href="/missions/artemis" className="flex items-start gap-2.5 p-2 rounded-xl hover:bg-rose-50 transition">
                    <Rocket className="w-4 h-4 text-[#A51C30] mt-1 shrink-0" />
                    <div>
                      <div className="text-xs font-semibold text-slate-900">Artemis Lunar Program</div>
                      <div className="text-[11px] text-slate-500">Crewed Lunar South Pole exploration</div>
                    </div>
                  </Link>
                  <Link href="/missions/mars-perseverance" className="flex items-start gap-2.5 p-2 rounded-xl hover:bg-rose-50 transition">
                    <Atom className="w-4 h-4 text-rose-700 mt-1 shrink-0" />
                    <div>
                      <div className="text-xs font-semibold text-slate-900">Mars Perseverance &amp; Sample Return</div>
                      <div className="text-[11px] text-slate-500">Ancient Jezero lake astrobiology</div>
                    </div>
                  </Link>
                  <Link href="/missions/europa-clipper" className="flex items-start gap-2.5 p-2 rounded-xl hover:bg-rose-50 transition">
                    <Activity className="w-4 h-4 text-[#A51C30] mt-1 shrink-0" />
                    <div>
                      <div className="text-xs font-semibold text-slate-900">Europa Clipper</div>
                      <div className="text-[11px] text-slate-500">Jupiter ocean world habitability</div>
                    </div>
                  </Link>
                  <Link href="/missions/voyager" className="flex items-start gap-2.5 p-2 rounded-xl hover:bg-rose-50 transition">
                    <Compass className="w-4 h-4 text-rose-800 mt-1 shrink-0" />
                    <div>
                      <div className="text-xs font-semibold text-slate-900">Voyager 1 &amp; 2 Interstellar</div>
                      <div className="text-[11px] text-slate-500">Beyond the heliopause into deep galaxy</div>
                    </div>
                  </Link>
                  <Link href="/missions/roman-space-telescope" className="flex items-start gap-2.5 p-2 rounded-xl hover:bg-rose-50 transition">
                    <Telescope className="w-4 h-4 text-[#A51C30] mt-1 shrink-0" />
                    <div>
                      <div className="text-xs font-semibold text-slate-900">Nancy Grace Roman Telescope</div>
                      <div className="text-[11px] text-slate-500">300MP wide-field dark energy survey</div>
                    </div>
                  </Link>
                  <div className="pt-2 mt-1 border-t border-slate-100 px-2">
                    <Link href="/missions" className="text-xs font-semibold text-[#A51C30] hover:text-[#821424] flex items-center justify-between">
                      <span>View All Space Missions</span>
                      <span>&rarr;</span>
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Research Dropdown */}
            <div 
              className="relative group"
              onMouseEnter={() => setOpenDropdown("research")}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button className="flex items-center gap-1 px-3 py-2 rounded-lg hover:text-[#A51C30] hover:bg-rose-50/60 transition">
                <span>Research Fields</span>
                <ChevronDown className="w-4 h-4 text-slate-400 group-hover:text-[#A51C30] transition" />
              </button>

              {openDropdown === "research" && (
                <div className="absolute top-full left-0 w-88 bg-white rounded-2xl shadow-xl border border-slate-200/80 p-3 grid gap-1 animate-in fade-in slide-in-from-top-2 duration-150">
                  <div className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Core Astrophysics Tracks
                  </div>
                  <Link href="/research/exoplanets" className="p-2 rounded-xl hover:bg-rose-50 transition">
                    <div className="text-xs font-semibold text-slate-900">Exoplanetary Atmospheres</div>
                    <div className="text-[11px] text-slate-500">Transmission spectroscopy &amp; biosignatures</div>
                  </Link>
                  <Link href="/research/black-holes" className="p-2 rounded-xl hover:bg-rose-50 transition">
                    <div className="text-xs font-semibold text-slate-900">Black Holes &amp; Extreme Spacetime</div>
                    <div className="text-[11px] text-slate-500">Event Horizon Telescope &amp; photon subrings</div>
                  </Link>
                  <Link href="/research/dark-matter-energy" className="p-2 rounded-xl hover:bg-rose-50 transition">
                    <div className="text-xs font-semibold text-slate-900">Dark Matter &amp; Dark Energy</div>
                    <div className="text-[11px] text-slate-500">Cosmic microwave background &amp; cosmic expansion</div>
                  </Link>
                  <Link href="/research/astrobiology" className="p-2 rounded-xl hover:bg-rose-50 transition">
                    <div className="text-xs font-semibold text-slate-900">Astrobiology &amp; Ocean Worlds</div>
                    <div className="text-[11px] text-slate-500">Hydrothermal kinetics on Europa &amp; Enceladus</div>
                  </Link>
                  <Link href="/research/gravitational-waves" className="p-2 rounded-xl hover:bg-rose-50 transition">
                    <div className="text-xs font-semibold text-slate-900">Gravitational Waves (LIGO/Virgo)</div>
                    <div className="text-[11px] text-slate-500">Multi-messenger compact binary mergers</div>
                  </Link>
                  <Link href="/research/solar-physics" className="p-2 rounded-xl hover:bg-rose-50 transition">
                    <div className="text-xs font-semibold text-slate-900">Solar Physics &amp; Heliophysics</div>
                    <div className="text-[11px] text-slate-500">Parker Solar Probe coronal heating physics</div>
                  </Link>
                  <Link href="/research/quantum-cosmology" className="p-2 rounded-xl hover:bg-rose-50 transition">
                    <div className="text-xs font-semibold text-slate-900">Quantum Cosmology &amp; Inflation</div>
                    <div className="text-[11px] text-slate-500">Origins of spacetime &amp; Planck scale physics</div>
                  </Link>
                  <div className="pt-2 mt-1 border-t border-slate-100 px-2">
                    <Link href="/research" className="text-xs font-semibold text-[#A51C30] hover:text-[#821424] flex items-center justify-between">
                      <span>Explore All Research Disciplines</span>
                      <span>&rarr;</span>
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Observatories */}
            <Link href="/observatories" className="px-3 py-2 rounded-lg hover:text-[#A51C30] hover:bg-rose-50/60 transition">
              Observatories
            </Link>

            {/* Interactive Tools */}
            <div 
              className="relative group"
              onMouseEnter={() => setOpenDropdown("tools")}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button className="flex items-center gap-1 px-3 py-2 rounded-lg hover:text-[#A51C30] hover:bg-rose-50/60 transition">
                <span className="flex items-center gap-1">
                  <span>Interactive</span>
                  <span className="bg-[#A51C30] text-white text-[9px] font-bold px-1.5 py-0.2 rounded-full">3D</span>
                </span>
                <ChevronDown className="w-4 h-4 text-slate-400 group-hover:text-[#A51C30] transition" />
              </button>

              {openDropdown === "tools" && (
                <div className="absolute top-full left-0 w-72 bg-white rounded-2xl shadow-xl border border-slate-200/80 p-3 grid gap-1 animate-in fade-in slide-in-from-top-2 duration-150">
                  <div className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Scientific Simulators
                  </div>
                  <Link href="/interactive/solar-system" className="flex items-start gap-2 p-2 rounded-xl hover:bg-rose-50 transition">
                    <Compass className="w-4 h-4 text-[#A51C30] mt-1 shrink-0" />
                    <div>
                      <div className="text-xs font-semibold text-slate-900">Solar System Orbit Lab</div>
                      <div className="text-[11px] text-slate-500">Real orbital mechanics &amp; AU simulator</div>
                    </div>
                  </Link>
                  <Link href="/interactive/spectral-analyzer" className="flex items-start gap-2 p-2 rounded-xl hover:bg-rose-50 transition">
                    <Sparkles className="w-4 h-4 text-[#A51C30] mt-1 shrink-0" />
                    <div>
                      <div className="text-xs font-semibold text-slate-900">Atmospheric Spectral Analyzer</div>
                      <div className="text-[11px] text-slate-500">Simulate molecular gas absorption lines</div>
                    </div>
                  </Link>
                  <Link href="/interactive/exoplanet-hunter" className="flex items-start gap-2 p-2 rounded-xl hover:bg-rose-50 transition">
                    <Cpu className="w-4 h-4 text-[#A51C30] mt-1 shrink-0" />
                    <div>
                      <div className="text-xs font-semibold text-slate-900">Exoplanet Transit Hunter</div>
                      <div className="text-[11px] text-slate-500">Calculate transit depths &amp; habitable zones</div>
                    </div>
                  </Link>
                </div>
              )}
            </div>

            {/* Data & Papers */}
            <div 
              className="relative group"
              onMouseEnter={() => setOpenDropdown("resources")}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button className="flex items-center gap-1 px-3 py-2 rounded-lg hover:text-[#A51C30] hover:bg-rose-50/60 transition">
                <span>Data &amp; Papers</span>
                <ChevronDown className="w-4 h-4 text-slate-400 group-hover:text-[#A51C30] transition" />
              </button>

              {openDropdown === "resources" && (
                <div className="absolute top-full right-0 w-72 bg-white rounded-2xl shadow-xl border border-slate-200/80 p-3 grid gap-1 animate-in fade-in slide-in-from-top-2 duration-150">
                  <div className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Open Science Hub
                  </div>
                  <Link href="/datasets" className="flex items-start gap-2 p-2 rounded-xl hover:bg-rose-50 transition">
                    <Database className="w-4 h-4 text-[#A51C30] mt-1 shrink-0" />
                    <div>
                      <div className="text-xs font-semibold text-slate-900">Open Space Datasets</div>
                      <div className="text-[11px] text-slate-500">NASA PDS, Gaia DR3, STScI MAST</div>
                    </div>
                  </Link>
                  <Link href="/papers" className="flex items-start gap-2 p-2 rounded-xl hover:bg-rose-50 transition">
                    <BookOpen className="w-4 h-4 text-[#A51C30] mt-1 shrink-0" />
                    <div>
                      <div className="text-xs font-semibold text-slate-900">Research Publications</div>
                      <div className="text-[11px] text-slate-500">Peer-reviewed preprints &amp; DOIs</div>
                    </div>
                  </Link>
                  <Link href="/news" className="flex items-start gap-2 p-2 rounded-xl hover:bg-rose-50 transition">
                    <Sparkles className="w-4 h-4 text-amber-600 mt-1 shrink-0" />
                    <div>
                      <div className="text-xs font-semibold text-slate-900">Research News &amp; APOD</div>
                      <div className="text-[11px] text-slate-500">Daily discoveries and launch reports</div>
                    </div>
                  </Link>
                  <Link href="/glossary" className="flex items-start gap-2 p-2 rounded-xl hover:bg-rose-50 transition">
                    <Compass className="w-4 h-4 text-emerald-600 mt-1 shrink-0" />
                    <div>
                      <div className="text-xs font-semibold text-slate-900">Astrophysics Glossary</div>
                      <div className="text-[11px] text-slate-500">A-Z scientific terminology &amp; equations</div>
                    </div>
                  </Link>
                </div>
              )}
            </div>

            {/* About Link */}
            <Link href="/about" className="px-3 py-2 rounded-lg hover:text-[#A51C30] hover:bg-rose-50/60 transition">
              About
            </Link>
          </nav>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-2">
            {/* Search Trigger */}
            <button
              onClick={() => setIsSearchOpen(true)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-rose-50 text-slate-600 hover:text-[#A51C30] transition text-xs font-medium border border-slate-200/60 hover:border-rose-200"
              aria-label="Open search modal"
            >
              <Search className="w-3.5 h-3.5 text-[#A51C30]" />
              <span className="hidden sm:inline">Search portal...</span>
              <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] font-mono bg-white rounded border border-slate-200 shadow-2xs text-slate-400">
                ⌘K
              </kbd>
            </button>

            {/* Data API Link button */}
            <Link
              href="/api-reference"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#A51C30] hover:bg-[#821424] text-white font-medium text-xs shadow-sm shadow-rose-950/20 transition"
            >
              <span>Data API</span>
            </Link>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-slate-600 hover:bg-rose-50 hover:text-[#A51C30]"
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-6 space-y-3 shadow-lg max-h-[85vh] overflow-y-auto">
            <div className="font-semibold text-xs text-slate-400 uppercase tracking-wider px-2">Navigation</div>
            <Link href="/missions" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 rounded-lg text-slate-800 hover:bg-rose-50 hover:text-[#A51C30] font-medium">
              🚀 Space Missions (Artemis, JWST, Perseverance, Clipper)
            </Link>
            <Link href="/research" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 rounded-lg text-slate-800 hover:bg-rose-50 hover:text-[#A51C30] font-medium">
              🔬 Research Tracks (Exoplanets, Black Holes, Dark Matter)
            </Link>
            <Link href="/observatories" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 rounded-lg text-slate-800 hover:bg-rose-50 hover:text-[#A51C30] font-medium">
              🔭 Global Observatories (ALMA, Keck, VLT, Rubin)
            </Link>
            <Link href="/interactive/solar-system" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 rounded-lg text-slate-800 hover:bg-rose-50 hover:text-[#A51C30] font-medium">
              🪐 Interactive Solar System Orbit Simulator
            </Link>
            <Link href="/interactive/spectral-analyzer" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 rounded-lg text-slate-800 hover:bg-rose-50 hover:text-[#A51C30] font-medium">
              🌈 Atmospheric Spectral Analyzer
            </Link>
            <Link href="/interactive/exoplanet-hunter" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 rounded-lg text-slate-800 hover:bg-rose-50 hover:text-[#A51C30] font-medium">
              ✨ Exoplanet Transit Hunter
            </Link>
            <Link href="/datasets" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 rounded-lg text-slate-800 hover:bg-rose-50 hover:text-[#A51C30] font-medium">
              📊 Open Space Datasets (NASA PDS, MAST, Gaia)
            </Link>
            <Link href="/papers" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 rounded-lg text-slate-800 hover:bg-rose-50 hover:text-[#A51C30] font-medium">
              📄 Scientific Papers &amp; Preprints
            </Link>
            <Link href="/news" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 rounded-lg text-slate-800 hover:bg-rose-50 hover:text-[#A51C30] font-medium">
              📰 Space News &amp; APOD Highlights
            </Link>
            <Link href="/glossary" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 rounded-lg text-slate-800 hover:bg-rose-50 hover:text-[#A51C30] font-medium">
              📖 Astrophysics Glossary (A-Z)
            </Link>
            <Link href="/about" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 rounded-lg text-slate-800 hover:bg-rose-50 hover:text-[#A51C30] font-medium">
              🏛️ About Institute &amp; Advisory Board
            </Link>
            <Link href="/team" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 rounded-lg text-slate-800 hover:bg-rose-50 hover:text-[#A51C30] font-medium">
              👥 Scientific Team &amp; Investigators
            </Link>
            <Link href="/contact" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 rounded-lg text-slate-800 hover:bg-rose-50 hover:text-[#A51C30] font-medium">
              📬 Contact &amp; Research Inquiries
            </Link>
            <div className="pt-2 border-t border-slate-100">
              <Link
                href="/api-reference"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full flex items-center justify-center py-2.5 rounded-xl bg-[#A51C30] hover:bg-[#821424] text-white font-semibold text-sm shadow-md shadow-rose-950/20"
              >
                Access Space Data API
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Global Command Palette / Search Modal */}
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
}
