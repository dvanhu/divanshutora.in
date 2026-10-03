import React from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  Telescope, 
  Rocket, 
  Sparkles, 
  BookOpen, 
  Database, 
  Activity, 
  ArrowRight, 
  Compass, 
  Globe2, 
  CircleDot, 
  Sun,
  Layers,
  ChevronRight,
  ShieldCheck,
  Zap,
  Radio,
  Clock,
  Calculator,
  Cpu,
  FileCode
} from "lucide-react";
import { missionsData } from "@/data/missionsData";
import { researchData } from "@/data/researchData";
import { papersData } from "@/data/papersData";
import { newsData } from "@/data/newsData";
import InteractiveSpectralViewer from "@/components/InteractiveSpectralViewer";
import SpaceWeatherWidget from "@/components/SpaceWeatherWidget";
import MissionCountdownHub from "@/components/MissionCountdownHub";
import JsonLd from "@/components/JsonLd";

export default function HomePage() {
  const jsonLdOrg = {
    "@context": "https://schema.org",
    "@type": "ResearchOrganization",
    "name": "Center for Astrophysics & Deep Space Research",
    "alternateName": "Astrophysics Research Portal",
    "url": "https://divanshutora.in",
    "logo": "https://divanshutora.in/favicon.svg",
    "sameAs": [
      "https://twitter.com/NASA",
      "https://www.esa.int"
    ],
    "description": "Center for Astrophysics platform synthesizing deep space mission telemetry, exoplanetary transmission spectrometry, and cosmological datasets."
  };

  return (
    <>
      <JsonLd schema={jsonLdOrg} />

      {/* Hero Section — Refined Academic & Cosmic Horizon */}
      <section className="relative overflow-hidden bg-radial from-rose-50/40 via-white to-slate-50 pt-8 sm:pt-12 pb-14 sm:pb-18 border-b border-slate-200/80">
        {/* Subtle background cosmic grid overlay */}
        <div className="absolute inset-0 cosmic-grid opacity-60 pointer-events-none"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Top Pill / Active Bulletin */}
          <div className="flex justify-center mb-5 sm:mb-6">
            <Link
              href="/papers/deep-field-early-galaxies"
              className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-full bg-white border border-rose-200/80 shadow-2xs text-xs text-slate-700 hover:border-[#A51C30] hover:text-[#A51C30] transition group"
            >
              <span className="flex h-2 w-2 relative shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#A51C30] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#A51C30]"></span>
              </span>
              <span className="font-semibold text-[#A51C30]">JWST Discovery:</span>
              <span className="text-slate-600 truncate max-w-[200px] sm:max-w-none">
                Confirmed early galaxy at redshift <span className="font-mono font-medium text-slate-900">z = 14.32</span> (290 Myr post-Big Bang)
              </span>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:translate-x-0.5 group-hover:text-[#A51C30] transition shrink-0" />
            </Link>
          </div>

          {/* Main Title & Subhead */}
          <div className="text-center max-w-4xl mx-auto space-y-4 sm:space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rose-50 border border-rose-200 text-[11px] font-mono font-bold tracking-widest text-[#A51C30] uppercase">
              Astrophysics &bull; Center for Deep Space Research
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.14]">
              Deciphering the Fundamental <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#A51C30] via-[#821424] to-slate-900">
                Architecture of the Cosmos
              </span>
            </h1>

            <p className="text-sm sm:text-base lg:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
              Pioneering deep space exploration, exoplanetary atmospheric spectroscopy, black hole physics, and open astronomical data science.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 pt-2 sm:pt-3">
              <Link
                href="/missions"
                className="px-4 sm:px-5 py-2.5 rounded-xl bg-[#A51C30] hover:bg-[#821424] text-white font-semibold text-xs sm:text-sm shadow-md shadow-rose-950/20 transition flex items-center gap-2 group"
              >
                <Rocket className="w-4 h-4 group-hover:-translate-y-0.5 transition" />
                <span>Explore Space Missions</span>
              </Link>
              <Link
                href="/interactive/celestial-map"
                className="px-4 sm:px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs sm:text-sm shadow-2xs transition flex items-center gap-2"
              >
                <Compass className="w-4 h-4 text-rose-300" />
                <span>Interactive Sky Map</span>
              </Link>
              <Link
                href="/interactive/calculators"
                className="px-4 sm:px-5 py-2.5 rounded-xl bg-white hover:bg-rose-50/60 text-slate-800 font-semibold text-xs sm:text-sm border border-slate-300 hover:border-rose-300 shadow-2xs transition flex items-center gap-2"
              >
                <Calculator className="w-4 h-4 text-[#A51C30]" />
                <span>Astrophysics Calculators</span>
              </Link>
              <Link
                href="/papers"
                className="px-4 sm:px-5 py-2.5 rounded-xl bg-white hover:bg-rose-50/60 text-slate-800 font-semibold text-xs sm:text-sm border border-slate-300 hover:border-rose-300 shadow-2xs transition flex items-center gap-2"
              >
                <BookOpen className="w-4 h-4 text-slate-700" />
                <span>Peer-Reviewed Papers</span>
              </Link>
            </div>
          </div>

          {/* Hero Rich Visual Showcase: Real NASA Deep Space Observation Canvas Banner */}
          <div className="mt-8 sm:mt-12 relative rounded-3xl overflow-hidden bg-slate-950 border border-slate-800 shadow-2xl group">
            <div className="relative h-64 sm:h-80 lg:h-96 w-full">
              <Image
                src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1600&q=80"
                alt="Cosmic Deep Space Infrared Survey"
                fill
                priority
                className="object-cover opacity-85 group-hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 1280px) 100vw, 1200px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent"></div>

              {/* Floating Telemetry Glass Badges */}
              <div className="absolute top-3 sm:top-4 left-3 sm:left-4 right-3 sm:right-4 flex flex-wrap justify-between items-center gap-2">
                <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/95 backdrop-blur-md text-slate-900 text-[11px] sm:text-xs font-mono font-bold shadow-sm">
                  <Radio className="w-3.5 h-3.5 text-emerald-600 animate-pulse" />
                  <span>DSN 70m Goldstone Downlink: 32.4 Mbps</span>
                </div>
                <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/80 backdrop-blur-md text-rose-200 text-xs font-mono border border-slate-700">
                  <Clock className="w-3.5 h-3.5 text-[#ff7088]" />
                  <span>UTC Telemetry Synchronized</span>
                </div>
              </div>

              {/* Bottom Showcase Caption */}
              <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6 text-white flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4">
                <div className="space-y-1 max-w-xl">
                  <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-widest text-rose-300 font-bold">
                    Observational Target: SMACS J0723.3-7327
                  </span>
                  <h3 className="text-lg sm:text-2xl font-black">
                    Gravitational Lensing &amp; Ultra-Deep Cosmic Horizons
                  </h3>
                  <p className="text-xs text-slate-300 line-clamp-2">
                    Magnifying early galaxies that formed less than 300 million years after the Big Bang using the massive gravitational curvature of foreground galaxy clusters.
                  </p>
                </div>

                <Link
                  href="/interactive/spectral-analyzer"
                  className="px-4 py-2 rounded-xl bg-[#A51C30] hover:bg-[#821424] text-white font-semibold text-xs backdrop-blur-md transition flex items-center gap-1.5 shrink-0 shadow-lg shadow-rose-950/40 self-start sm:self-auto"
                >
                  <span>Analyze Spectra Live</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Scientific Telemetry Metric Strip */}
          <div className="mt-6 sm:mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 max-w-5xl mx-auto">
            <div className="p-3.5 sm:p-4 rounded-2xl bg-white/95 backdrop-blur-xs border border-slate-200 shadow-xs text-center hover:shadow-md transition">
              <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-slate-500 block">Cosmic Age</span>
              <span className="text-xl sm:text-3xl font-black text-slate-900 font-mono">13.787 Gy</span>
              <span className="text-[10px] sm:text-[11px] text-emerald-600 font-medium block mt-0.5">± 0.020 Gyr (Planck)</span>
            </div>

            <div className="p-3.5 sm:p-4 rounded-2xl bg-white/95 backdrop-blur-xs border border-slate-200 shadow-xs text-center hover:shadow-md transition">
              <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-slate-500 block">Confirmed Exoplanets</span>
              <span className="text-xl sm:text-3xl font-black text-[#A51C30] font-mono">5,680+</span>
              <span className="text-[10px] sm:text-[11px] text-slate-500 font-medium block mt-0.5">NASA NExScI Catalog</span>
            </div>

            <div className="p-3.5 sm:p-4 rounded-2xl bg-white/95 backdrop-blur-xs border border-slate-200 shadow-xs text-center hover:shadow-md transition">
              <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-slate-500 block">JWST Distance</span>
              <span className="text-xl sm:text-3xl font-black text-slate-900 font-mono">1.50M km</span>
              <span className="text-[10px] sm:text-[11px] text-rose-700 font-medium block mt-0.5">Sun-Earth L2 Halo</span>
            </div>

            <div className="p-3.5 sm:p-4 rounded-2xl bg-white/95 backdrop-blur-xs border border-slate-200 shadow-xs text-center hover:shadow-md transition">
              <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-slate-500 block">Voyager 1 Distance</span>
              <span className="text-xl sm:text-3xl font-black text-slate-900 font-mono">163.2 AU</span>
              <span className="text-[10px] sm:text-[11px] text-amber-600 font-medium block mt-0.5">24.4B km (Interstellar)</span>
            </div>
          </div>
        </div>
      </section>

      {/* Live Space Weather & Heliospheric Section */}
      <section className="py-12 bg-slate-100/70 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SpaceWeatherWidget />
        </div>
      </section>

      {/* Upcoming Flight Milestones Countdown Hub */}
      <section className="py-12 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <MissionCountdownHub />
        </div>
      </section>

      {/* Flagship Space Missions Section */}
      <section className="py-16 sm:py-20 bg-slate-50 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-12 gap-4">
            <div>
              <div className="flex items-center gap-2 text-[#A51C30] text-xs font-bold uppercase tracking-wider mb-2">
                <Rocket className="w-4 h-4" />
                <span>Deep Space Exploration Fleet</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                Vanguard Space Missions
              </h2>
              <p className="text-slate-600 text-xs sm:text-base mt-1 max-w-xl">
                Real-time operational status, scientific payloads, and telemetry from humanity&apos;s robotic explorers and crewed lunar campaigns.
              </p>
            </div>
            <Link
              href="/missions"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#A51C30] hover:text-[#821424] group shrink-0"
            >
              <span>View All 6 Flagship Missions</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
            </Link>
          </div>

          {/* Missions Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {missionsData.slice(0, 3).map((mission) => (
              <div
                key={mission.slug}
                className="group rounded-2xl bg-white border border-slate-200 hover:border-rose-200 overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Hero Image */}
                  <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-slate-950">
                    <Image
                      src={mission.heroImage}
                      alt={mission.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent"></div>
                    
                    {/* Status Badge */}
                    <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-bold font-mono tracking-wider bg-white/95 text-slate-900 shadow-sm flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                      {mission.status}
                    </div>

                    <div className="absolute bottom-3 left-3 right-3 text-white">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-rose-300 block">{mission.agency}</span>
                      <h3 className="text-base sm:text-lg font-bold truncate">{mission.title}</h3>
                    </div>
                  </div>

                  {/* Body Info */}
                  <div className="p-5 sm:p-6 space-y-4">
                    <p className="text-xs text-slate-600 line-clamp-2">
                      {mission.description}
                    </p>

                    {/* Key Telemetry Stats */}
                    <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100">
                      {mission.telemetry.slice(0, 2).map((t, idx) => (
                        <div key={idx} className="p-2 rounded-lg bg-slate-50 border border-slate-100">
                          <span className="text-[10px] text-slate-400 uppercase font-mono block">{t.label}</span>
                          <span className="text-xs font-bold text-slate-800 font-mono truncate block">{t.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-0">
                  <Link
                    href={`/missions/${mission.slug}`}
                    className="w-full py-2.5 rounded-xl bg-rose-50/60 hover:bg-[#A51C30] text-[#A51C30] hover:text-white font-semibold text-xs transition border border-rose-200/80 hover:border-[#A51C30] flex items-center justify-center gap-2 group/btn"
                  >
                    <span>Read Mission Dossier</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Computational Astrophysics & Calculators Feature Banner */}
      <section className="py-12 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 cosmic-grid-dark opacity-50 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="p-6 sm:p-10 rounded-3xl bg-gradient-to-r from-slate-950 via-slate-900 to-rose-950/40 border border-slate-800 flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="space-y-3 max-w-2xl text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-900/60 border border-rose-700 text-xs font-mono font-bold text-rose-300 uppercase">
                <Calculator className="w-3.5 h-3.5" />
                <span>Interactive Computation Suite</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Precision Observational Calculators &amp; FITS Suite
              </h2>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                Calculate exoplanet transit depths in ppm, atmospheric scale heights ($H$), cosmological lookback chronologies ($z \to t_L$), and Kerr black hole event horizons and ISCO radii in real time.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/interactive/celestial-map"
                className="px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs sm:text-sm border border-slate-700 transition flex items-center gap-2"
              >
                <Compass className="w-4 h-4 text-rose-300" />
                <span>Celestial Sky Map</span>
              </Link>
              <Link
                href="/interactive/calculators"
                className="px-5 py-3 rounded-xl bg-[#A51C30] hover:bg-[#821424] text-white font-semibold text-xs sm:text-sm shadow-xl shadow-rose-950/50 transition flex items-center gap-2"
              >
                <span>Launch Calculators</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Tool Feature Section */}
      <section className="py-16 sm:py-20 bg-slate-50 border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12 space-y-2">
            <span className="text-xs font-bold font-mono uppercase tracking-wider text-[#A51C30] bg-rose-100/70 border border-rose-200 px-3 py-1 rounded-full">
              Computational Astrophysics
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Interactive Atmospheric Transmission Spectrometer
            </h2>
            <p className="text-slate-600 text-xs sm:text-base">
              Test how light from distant stars is filtered by exoplanetary atmospheres. Observe real molecular absorption dips for water vapor, methane, carbon dioxide, and ozone.
            </p>
          </div>

          {/* Embedded Interactive Viewer */}
          <InteractiveSpectralViewer />
        </div>
      </section>

      {/* Core Research Disciplines Grid */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-12 gap-4">
            <div>
              <div className="flex items-center gap-2 text-[#A51C30] text-xs font-bold uppercase tracking-wider mb-2">
                <Compass className="w-4 h-4" />
                <span>Astrophysics Disciplines</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                Core Research Programs
              </h2>
              <p className="text-slate-600 text-xs sm:text-base mt-1 max-w-xl">
                Explore dedicated divisions probing fundamental physics, extreme cosmic environments, and the search for prebiotic chemistry.
              </p>
            </div>
            <Link
              href="/research"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#A51C30] hover:text-[#821424] group shrink-0"
            >
              <span>Explore All 7 Research Fields</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
            </Link>
          </div>

          {/* Research Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {researchData.map((topic) => (
              <div
                key={topic.slug}
                className="group rounded-2xl bg-white border border-slate-200 hover:border-rose-200 overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* High-res Image Header */}
                  <div className="relative h-44 w-full overflow-hidden bg-slate-950">
                    <Image
                      src={topic.heroImage}
                      alt={topic.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent"></div>

                    <div className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full text-[10px] font-bold font-mono tracking-wider bg-white/95 text-slate-900 shadow-sm">
                      {topic.category}
                    </div>

                    <div className="absolute bottom-3 left-3 right-3 text-white">
                      <h3 className="text-base font-bold truncate">{topic.title}</h3>
                    </div>
                  </div>

                  <div className="p-5 sm:p-6 space-y-3">
                    <p className="text-xs text-[#A51C30] font-semibold line-clamp-1">
                      {topic.subtitle}
                    </p>
                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                      {topic.summary}
                    </p>

                    {/* Key Metrics Strip */}
                    <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100">
                      {topic.metrics.slice(0, 2).map((m, idx) => (
                        <div key={idx} className="p-2 rounded-lg bg-slate-50 border border-slate-100">
                          <span className="text-[9px] uppercase font-mono text-slate-400 block">{m.label}</span>
                          <span className="text-xs font-bold text-slate-800 font-mono truncate block">{m.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-0">
                  <Link
                    href={`/research/${topic.slug}`}
                    className="w-full py-2.5 rounded-xl bg-rose-50/60 hover:bg-[#A51C30] text-[#A51C30] hover:text-white font-semibold text-xs transition border border-rose-200/80 hover:border-[#A51C30] flex items-center justify-center gap-2"
                  >
                    <span>View Research &amp; Datasets</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Peer-Reviewed Publications Spotlight */}
      <section className="py-16 sm:py-20 bg-slate-50 border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-12 gap-4">
            <div>
              <div className="flex items-center gap-2 text-[#A51C30] text-xs font-bold uppercase tracking-wider mb-2">
                <BookOpen className="w-4 h-4" />
                <span>Publications &amp; Pre-prints</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                Recent Scientific Papers
              </h2>
              <p className="text-slate-600 text-xs sm:text-base mt-1 max-w-xl">
                Open access astrophysical treatises, spectroscopic reductions, and theoretical modeling with complete figures and citations.
              </p>
            </div>
            <Link
              href="/papers"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#A51C30] hover:text-[#821424] group shrink-0"
            >
              <span>Browse Full Publications Archive</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
            </Link>
          </div>

          {/* Papers Cards with High-Res Image Stamps */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
            {papersData.map((paper) => (
              <div
                key={paper.slug}
                className="bg-white rounded-2xl border border-slate-200 hover:border-rose-200 overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  {/* High-res Image Banner */}
                  <div className="relative h-48 w-full overflow-hidden bg-slate-950">
                    <Image
                      src={paper.heroImage}
                      alt={paper.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                      sizes="(max-width: 1024px) 100vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent"></div>

                    <div className="absolute top-3 left-3 px-2 py-0.5 rounded text-[10px] font-bold font-mono bg-white/95 text-slate-900 shadow-sm">
                      {paper.journal.split(",")[0]}
                    </div>

                    <div className="absolute top-3 right-3 px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-500 text-white shadow-sm">
                      Citations: {paper.citationsCount}
                    </div>

                    <div className="absolute bottom-3 left-3 right-3 text-white">
                      <span className="text-[10px] font-mono text-rose-300 block">{paper.publishedDate}</span>
                      <h3 className="text-sm font-bold leading-snug line-clamp-2">{paper.title}</h3>
                    </div>
                  </div>

                  <div className="p-5 sm:p-6 space-y-3">
                    <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed font-serif">
                      {paper.abstract}
                    </p>

                    <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] font-mono text-slate-500">
                      <span>DOI: {paper.doi}</span>
                    </div>
                  </div>
                </div>

                <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-0 flex gap-2">
                  <Link
                    href={`/papers/${paper.slug}`}
                    className="flex-1 py-2 rounded-xl bg-rose-50/60 hover:bg-[#A51C30] text-[#A51C30] hover:text-white font-semibold text-xs transition border border-rose-200/80 hover:border-[#A51C30] flex items-center justify-center gap-1.5"
                  >
                    <span>Read Preprint</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
