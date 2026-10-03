"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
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
  Cpu,
  Calculator,
  Home,
  Layers,
  Flame,
  Radio,
  Clock,
  FileCode,
  Globe2
} from "lucide-react";
import SearchModal from "./SearchModal";
import LiveTelemetryHeader from "./LiveTelemetryHeader";

export default function Navbar() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const pathname = usePathname();

  // Instantly close all dropdowns and mobile menus when route changes
  useEffect(() => {
    setOpenDropdown(null);
    setIsMobileMenuOpen(false);
  }, [pathname]);

  const isActive = (path: string) => pathname === path || pathname.startsWith(`${path}/`);

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-200 transition-all shadow-2xs">
        {/* Real-time Astronomical Telemetry Bar in Clean Light Mode */}
        <LiveTelemetryHeader />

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
              <button className={`flex items-center gap-1 px-3 py-2 rounded-lg transition ${isActive("/missions") ? "text-[#A51C30] font-semibold bg-rose-50/50" : "hover:text-[#A51C30] hover:bg-rose-50/60"}`}>
                <span>Missions</span>
                <ChevronDown className="w-4 h-4 text-slate-400 group-hover:text-[#A51C30] transition" />
              </button>

              {openDropdown === "missions" && (
                <div className="absolute top-full left-0 w-84 bg-white rounded-2xl shadow-xl border border-slate-200/80 p-3 grid gap-1 animate-in fade-in slide-in-from-top-2 duration-150">
                  <div className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Active &amp; Upcoming Campaigns
                  </div>
                  <Link href="/interactive/mission-timeline" onClick={() => setOpenDropdown(null)} className="flex items-start gap-2.5 p-2 rounded-xl bg-rose-50/60 hover:bg-rose-100/70 transition">
                    <Clock className="w-4 h-4 text-[#A51C30] mt-1 shrink-0" />
                    <div>
                      <div className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                        <span>Mission Countdowns &amp; Windows</span>
                        <span className="text-[10px] bg-[#A51C30] text-white px-1.5 rounded-full font-bold">Live</span>
                      </div>
                      <div className="text-[11px] text-slate-500">Artemis II, Europa Clipper, Roman</div>
                    </div>
                  </Link>
                  <Link href="/missions/james-webb" onClick={() => setOpenDropdown(null)} className="flex items-start gap-2.5 p-2 rounded-xl hover:bg-rose-50 transition">
                    <Sparkles className="w-4 h-4 text-[#A51C30] mt-1 shrink-0" />
                    <div>
                      <div className="text-xs font-semibold text-slate-900">James Webb Space Telescope</div>
                      <div className="text-[11px] text-slate-500">Deep infrared early universe survey</div>
                    </div>
                  </Link>
                  <Link href="/missions/artemis" onClick={() => setOpenDropdown(null)} className="flex items-start gap-2.5 p-2 rounded-xl hover:bg-rose-50 transition">
                    <Rocket className="w-4 h-4 text-[#A51C30] mt-1 shrink-0" />
                    <div>
                      <div className="text-xs font-semibold text-slate-900">Artemis Lunar Program</div>
                      <div className="text-[11px] text-slate-500">Crewed Lunar South Pole exploration</div>
                    </div>
                  </Link>
                  <Link href="/missions/europa-clipper" onClick={() => setOpenDropdown(null)} className="flex items-start gap-2.5 p-2 rounded-xl hover:bg-rose-50 transition">
                    <Activity className="w-4 h-4 text-[#A51C30] mt-1 shrink-0" />
                    <div>
                      <div className="text-xs font-semibold text-slate-900">Europa Clipper</div>
                      <div className="text-[11px] text-slate-500">Jupiter ocean world habitability</div>
                    </div>
                  </Link>
                  <Link href="/missions/roman-space-telescope" onClick={() => setOpenDropdown(null)} className="flex items-start gap-2.5 p-2 rounded-xl hover:bg-rose-50 transition">
                    <Telescope className="w-4 h-4 text-[#A51C30] mt-1 shrink-0" />
                    <div>
                      <div className="text-xs font-semibold text-slate-900">Nancy Grace Roman Telescope</div>
                      <div className="text-[11px] text-slate-500">300MP wide-field dark energy survey</div>
                    </div>
                  </Link>
                  <div className="pt-2 mt-1 border-t border-slate-100 px-2">
                    <Link href="/missions" onClick={() => setOpenDropdown(null)} className="text-xs font-semibold text-[#A51C30] hover:text-[#821424] flex items-center justify-between">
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
              <button 
                onClick={() => setOpenDropdown(openDropdown === "research" ? null : "research")}
                className={`flex items-center gap-1 px-3 py-2 rounded-lg transition ${isActive("/research") ? "text-[#A51C30] font-semibold bg-rose-50/50" : "hover:text-[#A51C30] hover:bg-rose-50/60"}`}
              >
                <span>Research Fields</span>
                <ChevronDown className="w-4 h-4 text-slate-400 group-hover:text-[#A51C30] transition" />
              </button>

              {openDropdown === "research" && (
                <div className="absolute top-full left-0 w-88 bg-white rounded-2xl shadow-xl border border-slate-200/80 p-3 grid gap-1 animate-in fade-in slide-in-from-top-2 duration-150">
                  <div className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Core Astrophysics Tracks
                  </div>
                  <Link href="/research/exoplanets" onClick={() => setOpenDropdown(null)} className="p-2 rounded-xl hover:bg-rose-50 transition">
                    <div className="text-xs font-semibold text-slate-900">Exoplanetary Atmospheres</div>
                    <div className="text-[11px] text-slate-500">Transmission spectroscopy &amp; biosignatures</div>
                  </Link>
                  <Link href="/research/black-holes" onClick={() => setOpenDropdown(null)} className="p-2 rounded-xl hover:bg-rose-50 transition">
                    <div className="text-xs font-semibold text-slate-900">Black Holes &amp; Extreme Spacetime</div>
                    <div className="text-[11px] text-slate-500">Event Horizon Telescope &amp; photon subrings</div>
                  </Link>
                  <Link href="/research/dark-matter-energy" onClick={() => setOpenDropdown(null)} className="p-2 rounded-xl hover:bg-rose-50 transition">
                    <div className="text-xs font-semibold text-slate-900">Dark Matter &amp; Dark Energy</div>
                    <div className="text-[11px] text-slate-500">Cosmic microwave background &amp; expansion</div>
                  </Link>
                  <Link href="/research/astrobiology" onClick={() => setOpenDropdown(null)} className="p-2 rounded-xl hover:bg-rose-50 transition">
                    <div className="text-xs font-semibold text-slate-900">Astrobiology &amp; Ocean Worlds</div>
                    <div className="text-[11px] text-slate-500">Hydrothermal kinetics on Enceladus</div>
                  </Link>
                  <Link href="/research/gravitational-waves" onClick={() => setOpenDropdown(null)} className="p-2 rounded-xl hover:bg-rose-50 transition">
                    <div className="text-xs font-semibold text-slate-900">Gravitational Waves (LIGO/Virgo)</div>
                    <div className="text-[11px] text-slate-500">Multi-messenger compact binary mergers</div>
                  </Link>
                  <div className="pt-2 mt-1 border-t border-slate-100 px-2">
                    <Link href="/research" onClick={() => setOpenDropdown(null)} className="text-xs font-semibold text-[#A51C30] hover:text-[#821424] flex items-center justify-between">
                      <span>Explore All Research Disciplines</span>
                      <span>&rarr;</span>
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Observatories */}
            <Link href="/observatories" className={`px-3 py-2 rounded-lg transition ${isActive("/observatories") ? "text-[#A51C30] font-semibold bg-rose-50/50" : "hover:text-[#A51C30] hover:bg-rose-50/60"}`}>
              Observatories
            </Link>

            {/* Interactive Tools */}
            <div 
              className="relative group"
              onMouseEnter={() => setOpenDropdown("tools")}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button 
                onClick={() => setOpenDropdown(openDropdown === "tools" ? null : "tools")}
                className={`flex items-center gap-1 px-3 py-2 rounded-lg transition ${isActive("/interactive") ? "text-[#A51C30] font-semibold bg-rose-50/50" : "hover:text-[#A51C30] hover:bg-rose-50/60"}`}
              >
                <span className="flex items-center gap-1">
                  <span>Interactive</span>
                  <span className="bg-[#A51C30] text-white text-[9px] font-bold px-1.5 py-0.2 rounded-full">Suite</span>
                </span>
                <ChevronDown className="w-4 h-4 text-slate-400 group-hover:text-[#A51C30] transition" />
              </button>

              {openDropdown === "tools" && (
                <div className="absolute top-full left-0 w-84 bg-white rounded-2xl shadow-xl border border-slate-200/80 p-3 grid gap-1 animate-in fade-in slide-in-from-top-2 duration-150">
                  <div className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Scientific Simulators &amp; Tools
                  </div>
                  <Link href="/interactive/celestial-map" onClick={() => setOpenDropdown(null)} className="flex items-start gap-2.5 p-2 rounded-xl hover:bg-rose-50 transition">
                    <Compass className="w-4 h-4 text-[#A51C30] mt-1 shrink-0" />
                    <div>
                      <div className="text-xs font-semibold text-slate-900 flex items-center gap-1">
                        <span>Celestial Sky Map (RA/Dec)</span>
                        <span className="text-[10px] bg-rose-100 text-rose-800 px-1.5 rounded-full font-bold">New</span>
                      </div>
                      <div className="text-[11px] text-slate-500">Interactive star chart &amp; Sgr A*, M87* targets</div>
                    </div>
                  </Link>
                  <Link href="/interactive/exoplanet-3d" onClick={() => setOpenDropdown(null)} className="flex items-start gap-2.5 p-2 rounded-xl hover:bg-rose-50 transition">
                    <Globe2 className="w-4 h-4 text-[#A51C30] mt-1 shrink-0" />
                    <div>
                      <div className="text-xs font-semibold text-slate-900 flex items-center gap-1">
                        <span>3D Exoplanet Atmosphere</span>
                        <span className="text-[10px] bg-rose-100 text-rose-800 px-1.5 rounded-full font-bold">New</span>
                      </div>
                      <div className="text-[11px] text-slate-500">Procedural 3D planetary spheres &amp; shaders</div>
                    </div>
                  </Link>
                  <Link href="/interactive/quiz" onClick={() => setOpenDropdown(null)} className="flex items-start gap-2.5 p-2 rounded-xl hover:bg-rose-50 transition">
                    <Sparkles className="w-4 h-4 text-[#A51C30] mt-1 shrink-0" />
                    <div>
                      <div className="text-xs font-semibold text-slate-900 flex items-center gap-1">
                        <span>Fellowship Challenge &amp; Certificate</span>
                        <span className="text-[10px] bg-emerald-100 text-emerald-800 px-1.5 rounded-full font-bold">Quiz</span>
                      </div>
                      <div className="text-[11px] text-slate-500">Test knowledge &amp; earn verifiable certificate</div>
                    </div>
                  </Link>
                  <Link href="/interactive/calculators" onClick={() => setOpenDropdown(null)} className="flex items-start gap-2.5 p-2 rounded-xl hover:bg-rose-50 transition">
                    <Calculator className="w-4 h-4 text-[#A51C30] mt-1 shrink-0" />
                    <div>
                      <div className="text-xs font-semibold text-slate-900">Astrophysics Calculators</div>
                      <div className="text-[11px] text-slate-500">Transit depth, redshift lookback, Kerr BH</div>
                    </div>
                  </Link>
                  <Link href="/interactive/fits-inspector" onClick={() => setOpenDropdown(null)} className="flex items-start gap-2.5 p-2 rounded-xl hover:bg-rose-50 transition">
                    <FileCode className="w-4 h-4 text-[#A51C30] mt-1 shrink-0" />
                    <div>
                      <div className="text-xs font-semibold text-slate-900">FITS Header &amp; Light-Curve Fitter</div>
                      <div className="text-[11px] text-slate-500">JWST/Kepler metadata &amp; Mandel-Agol fitting</div>
                    </div>
                  </Link>
                  <Link href="/interactive/spectral-analyzer" onClick={() => setOpenDropdown(null)} className="flex items-start gap-2.5 p-2 rounded-xl hover:bg-rose-50 transition">
                    <Sparkles className="w-4 h-4 text-[#A51C30] mt-1 shrink-0" />
                    <div>
                      <div className="text-xs font-semibold text-slate-900">Atmospheric Spectral Analyzer</div>
                      <div className="text-[11px] text-slate-500">Simulate molecular gas absorption lines</div>
                    </div>
                  </Link>
                  <Link href="/interactive/solar-system" onClick={() => setOpenDropdown(null)} className="flex items-start gap-2.5 p-2 rounded-xl hover:bg-rose-50 transition">
                    <Compass className="w-4 h-4 text-[#A51C30] mt-1 shrink-0" />
                    <div>
                      <div className="text-xs font-semibold text-slate-900">Solar System Orbit Lab</div>
                      <div className="text-[11px] text-slate-500">Real orbital mechanics &amp; AU simulator</div>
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
              <button 
                onClick={() => setOpenDropdown(openDropdown === "resources" ? null : "resources")}
                className={`flex items-center gap-1 px-3 py-2 rounded-lg transition ${isActive("/papers") || isActive("/datasets") ? "text-[#A51C30] font-semibold bg-rose-50/50" : "hover:text-[#A51C30] hover:bg-rose-50/60"}`}
              >
                <span>Data &amp; Papers</span>
                <ChevronDown className="w-4 h-4 text-slate-400 group-hover:text-[#A51C30] transition" />
              </button>

              {openDropdown === "resources" && (
                <div className="absolute top-full right-0 w-72 bg-white rounded-2xl shadow-xl border border-slate-200/80 p-3 grid gap-1 animate-in fade-in slide-in-from-top-2 duration-150">
                  <div className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Open Science Hub
                  </div>
                  <Link href="/papers" onClick={() => setOpenDropdown(null)} className="flex items-start gap-2 p-2 rounded-xl hover:bg-rose-50 transition">
                    <BookOpen className="w-4 h-4 text-[#A51C30] mt-1 shrink-0" />
                    <div>
                      <div className="text-xs font-semibold text-slate-900">Research Publications</div>
                      <div className="text-[11px] text-slate-500">Peer-reviewed preprints &amp; DOIs</div>
                    </div>
                  </Link>
                  <Link href="/datasets" onClick={() => setOpenDropdown(null)} className="flex items-start gap-2 p-2 rounded-xl hover:bg-rose-50 transition">
                    <Database className="w-4 h-4 text-[#A51C30] mt-1 shrink-0" />
                    <div>
                      <div className="text-xs font-semibold text-slate-900">Open Space Datasets</div>
                      <div className="text-[11px] text-slate-500">NASA PDS, Gaia DR3, STScI MAST</div>
                    </div>
                  </Link>
                  <Link href="/news" onClick={() => setOpenDropdown(null)} className="flex items-start gap-2 p-2 rounded-xl hover:bg-rose-50 transition">
                    <Sparkles className="w-4 h-4 text-amber-600 mt-1 shrink-0" />
                    <div>
                      <div className="text-xs font-semibold text-slate-900">Research News &amp; APOD</div>
                      <div className="text-[11px] text-slate-500">Daily discoveries and launch reports</div>
                    </div>
                  </Link>
                  <Link href="/glossary" onClick={() => setOpenDropdown(null)} className="flex items-start gap-2 p-2 rounded-xl hover:bg-rose-50 transition">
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
            <Link href="/about" className={`px-3 py-2 rounded-lg transition ${isActive("/about") ? "text-[#A51C30] font-semibold bg-rose-50/50" : "hover:text-[#A51C30] hover:bg-rose-50/60"}`}>
              About
            </Link>
          </nav>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-2">
            {/* Search Trigger */}
            <button
              onClick={() => setIsSearchOpen(true)}
              className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-100 hover:bg-rose-50 text-slate-600 hover:text-[#A51C30] transition text-xs font-medium border border-slate-200/60 hover:border-rose-200"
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
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#A51C30] hover:bg-[#821424] text-white font-semibold text-xs shadow-sm shadow-rose-950/20 transition"
            >
              <span>Data API</span>
            </Link>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2.5 rounded-xl text-slate-700 hover:bg-rose-50 hover:text-[#A51C30] transition border border-slate-200"
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white px-4 pt-4 pb-8 space-y-4 shadow-xl max-h-[80vh] overflow-y-auto">
            <div className="font-semibold text-xs text-slate-400 uppercase tracking-wider px-2">
              Deep Space Exploration Portal
            </div>

            <div className="grid grid-cols-1 gap-1">
              <Link 
                href="/interactive/celestial-map" 
                onClick={() => setIsMobileMenuOpen(false)} 
                className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 font-semibold text-sm"
              >
                <Compass className="w-4 h-4 text-[#A51C30]" />
                <span>Celestial Sky Map (RA/Dec Target Finder)</span>
              </Link>
              <Link 
                href="/interactive/exoplanet-3d" 
                onClick={() => setIsMobileMenuOpen(false)} 
                className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 font-semibold text-sm"
              >
                <Globe2 className="w-4 h-4 text-[#A51C30]" />
                <span>3D Exoplanet Atmosphere Visualizer</span>
              </Link>
              <Link 
                href="/interactive/quiz" 
                onClick={() => setIsMobileMenuOpen(false)} 
                className="flex items-center gap-3 p-3 rounded-xl bg-rose-50/60 border border-rose-100 text-[#A51C30] font-semibold text-sm"
              >
                <Sparkles className="w-4 h-4 text-[#A51C30]" />
                <span>Fellowship Challenge &amp; Certificate</span>
              </Link>
              <Link 
                href="/interactive/calculators" 
                onClick={() => setIsMobileMenuOpen(false)} 
                className="flex items-center gap-3 p-3 rounded-xl text-slate-800 hover:bg-slate-50 font-medium text-sm"
              >
                <Calculator className="w-4 h-4 text-[#A51C30]" />
                <span>Astrophysics Calculators &amp; Space Weather</span>
              </Link>
              <Link 
                href="/interactive/mission-timeline" 
                onClick={() => setIsMobileMenuOpen(false)} 
                className="flex items-center gap-3 p-3 rounded-xl text-slate-800 hover:bg-slate-50 font-medium text-sm"
              >
                <Clock className="w-4 h-4 text-[#A51C30]" />
                <span>Mission Countdowns &amp; Windows</span>
              </Link>
              <Link 
                href="/missions" 
                onClick={() => setIsMobileMenuOpen(false)} 
                className="flex items-center gap-3 p-3 rounded-xl text-slate-800 hover:bg-slate-50 font-medium text-sm"
              >
                <Rocket className="w-4 h-4 text-[#A51C30]" />
                <span>Space Missions (Artemis, JWST, Clipper, Roman)</span>
              </Link>
              <Link 
                href="/papers" 
                onClick={() => setIsMobileMenuOpen(false)} 
                className="flex items-center gap-3 p-3 rounded-xl text-slate-800 hover:bg-slate-50 font-medium text-sm"
              >
                <BookOpen className="w-4 h-4 text-[#A51C30]" />
                <span>Peer-Reviewed Papers &amp; Preprints</span>
              </Link>
              <Link 
                href="/datasets" 
                onClick={() => setIsMobileMenuOpen(false)} 
                className="flex items-center gap-3 p-3 rounded-xl text-slate-800 hover:bg-slate-50 font-medium text-sm"
              >
                <Database className="w-4 h-4 text-[#A51C30]" />
                <span>Open Space Datasets (MAST, PDS, Gaia)</span>
              </Link>
            </div>

            <div className="pt-3 border-t border-slate-100 flex gap-2">
              <Link
                href="/api-reference"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex-1 text-center py-3 rounded-xl bg-[#A51C30] hover:bg-[#821424] text-white font-semibold text-sm shadow-md shadow-rose-950/20"
              >
                Open Data API
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Mobile Floating Bottom Bar in Clean White Light Mode */}
      <div className="lg:hidden fixed bottom-3 left-4 right-4 z-40 bg-white/95 backdrop-blur-md text-slate-700 rounded-2xl border border-slate-200 shadow-xl px-4 py-2.5 flex items-center justify-between text-[11px] font-medium">
        <Link href="/" className={`flex flex-col items-center gap-1 ${pathname === "/" ? "text-[#A51C30] font-bold" : "text-slate-500 hover:text-slate-900"}`}>
          <Home className="w-4 h-4" />
          <span>Home</span>
        </Link>
        <Link href="/interactive/celestial-map" className={`flex flex-col items-center gap-1 ${pathname === "/interactive/celestial-map" ? "text-[#A51C30] font-bold" : "text-slate-500 hover:text-slate-900"}`}>
          <Compass className="w-4 h-4" />
          <span>Sky Map</span>
        </Link>
        <Link href="/interactive/calculators" className={`flex flex-col items-center gap-1 ${pathname === "/interactive/calculators" ? "text-[#A51C30] font-bold" : "text-slate-500 hover:text-slate-900"}`}>
          <Calculator className="w-4 h-4" />
          <span>Calculators</span>
        </Link>
        <Link href="/papers" className={`flex flex-col items-center gap-1 ${isActive("/papers") ? "text-[#A51C30] font-bold" : "text-slate-500 hover:text-slate-900"}`}>
          <BookOpen className="w-4 h-4" />
          <span>Papers</span>
        </Link>
        <button onClick={() => setIsSearchOpen(true)} className="flex flex-col items-center gap-1 text-slate-500 hover:text-slate-900">
          <Search className="w-4 h-4" />
          <span>Search</span>
        </button>
      </div>

      {/* Global Command Palette / Search Modal */}
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
}
