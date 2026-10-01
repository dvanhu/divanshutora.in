"use client";

import React from "react";
import Link from "next/link";
import { Telescope, Globe, Shield, Terminal, BookOpen, Sparkles, Send } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Newsletter & Open Data Callout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-slate-800 items-center">
          <div className="lg:col-span-6 space-y-2">
            <div className="flex items-center gap-2">
              <span className="p-1.5 rounded-lg bg-sky-500/20 text-sky-400">
                <Sparkles className="w-4 h-4" />
              </span>
              <span className="text-xs font-bold uppercase tracking-wider text-sky-400">
                AstroNova Research Dispatch
              </span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              Weekly Astrophysical Discoveries & Telemetry Logs
            </h3>
            <p className="text-sm text-slate-400 max-w-lg">
              Join over 48,000 astrophysicists, research fellows, and space enthusiasts receiving peer-reviewed paper syntheses, JWST early release spectra, and orbit tracking.
            </p>
          </div>
          <div className="lg:col-span-6">
            <form onSubmit={(e) => { e.preventDefault(); }} className="flex flex-col sm:flex-row gap-2 max-w-md lg:ml-auto">
              <input
                type="email"
                placeholder="Enter your institutional or personal email..."
                required
                className="px-4 py-3 rounded-xl bg-slate-800/90 border border-slate-700 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-sky-500 flex-1"
              />
              <button
                type="submit"
                className="px-5 py-3 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-medium text-sm transition flex items-center justify-center gap-2 shrink-0 shadow-lg shadow-sky-600/20"
              >
                <span>Subscribe</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
            <p className="text-[11px] text-slate-500 mt-2 lg:text-right">
              Zero spam. Unsubscribe at any time. Open Access CC-BY 4.0 guidelines.
            </p>
          </div>
        </div>

        {/* Multi-column Navigation Links */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 py-12 text-sm">
          {/* Col 1: Deep Space Missions */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Space Missions</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><Link href="/missions/james-webb" className="hover:text-sky-400 transition">James Webb (JWST)</Link></li>
              <li><Link href="/missions/artemis" className="hover:text-sky-400 transition">Artemis Lunar Program</Link></li>
              <li><Link href="/missions/mars-perseverance" className="hover:text-sky-400 transition">Mars 2020 Perseverance</Link></li>
              <li><Link href="/missions/europa-clipper" className="hover:text-sky-400 transition">Europa Clipper</Link></li>
              <li><Link href="/missions/voyager" className="hover:text-sky-400 transition">Voyager 1 & 2</Link></li>
              <li><Link href="/missions/roman-space-telescope" className="hover:text-sky-400 transition">Nancy Grace Roman</Link></li>
              <li><Link href="/missions" className="text-sky-400 font-semibold hover:underline">All Missions Directory →</Link></li>
            </ul>
          </div>

          {/* Col 2: Research Disciplines */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Research Fields</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><Link href="/research/exoplanets" className="hover:text-sky-400 transition">Exoplanet Atmospheres</Link></li>
              <li><Link href="/research/black-holes" className="hover:text-sky-400 transition">Black Hole Physics</Link></li>
              <li><Link href="/research/dark-matter-energy" className="hover:text-sky-400 transition">Dark Matter & Energy</Link></li>
              <li><Link href="/research/astrobiology" className="hover:text-sky-400 transition">Astrobiology & Oceans</Link></li>
              <li><Link href="/research/gravitational-waves" className="hover:text-sky-400 transition">Gravitational Waves</Link></li>
              <li><Link href="/research/solar-physics" className="hover:text-sky-400 transition">Solar Heliophysics</Link></li>
              <li><Link href="/research/quantum-cosmology" className="hover:text-sky-400 transition">Quantum Cosmology</Link></li>
            </ul>
          </div>

          {/* Col 3: Observatories */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Observatories</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><Link href="/observatories#alma" className="hover:text-sky-400 transition">ALMA Submillimeter Array</Link></li>
              <li><Link href="/observatories#keck" className="hover:text-sky-400 transition">W. M. Keck Observatory</Link></li>
              <li><Link href="/observatories#vlt" className="hover:text-sky-400 transition">VLT (Paranal, Chile)</Link></li>
              <li><Link href="/observatories#rubin" className="hover:text-sky-400 transition">Vera C. Rubin (LSST)</Link></li>
              <li><Link href="/observatories#chandra" className="hover:text-sky-400 transition">Chandra X-Ray</Link></li>
              <li><Link href="/observatories" className="text-sky-400 font-semibold hover:underline">Observatory Network →</Link></li>
            </ul>
          </div>

          {/* Col 4: Interactive Simulators */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Simulators & Tools</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><Link href="/interactive/solar-system" className="hover:text-sky-400 transition">Solar Orbit Mechanics</Link></li>
              <li><Link href="/interactive/spectral-analyzer" className="hover:text-sky-400 transition">Spectral Line Analyzer</Link></li>
              <li><Link href="/interactive/exoplanet-hunter" className="hover:text-sky-400 transition">Transit Curve Simulator</Link></li>
              <li><Link href="/glossary" className="hover:text-sky-400 transition">Astrophysics Glossary</Link></li>
              <li><Link href="/api-reference" className="hover:text-sky-400 transition">Ephemeris API Docs</Link></li>
            </ul>
          </div>

          {/* Col 5: Open Science Datasets */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Open Science</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><Link href="/datasets#nasa-exoplanet-archive" className="hover:text-sky-400 transition">NASA Exoplanet Archive</Link></li>
              <li><Link href="/datasets#mast-jwst-archive" className="hover:text-sky-400 transition">STScI MAST JWST Data</Link></li>
              <li><Link href="/datasets#esa-gaia-dr3" className="hover:text-sky-400 transition">ESA Gaia DR3 Catalog</Link></li>
              <li><Link href="/datasets#gwosc-gravitational-wave" className="hover:text-sky-400 transition">GWOSC LIGO Strain Data</Link></li>
              <li><Link href="/datasets#nasa-pds-mars2020" className="hover:text-sky-400 transition">NASA Planetary Data (PDS)</Link></li>
            </ul>
          </div>

          {/* Col 6: Organization & Legal */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Institute</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><Link href="/about" className="hover:text-sky-400 transition">About AstroNova</Link></li>
              <li><Link href="/team" className="hover:text-sky-400 transition">Principal Investigators</Link></li>
              <li><Link href="/papers" className="hover:text-sky-400 transition">Publications & DOIs</Link></li>
              <li><Link href="/news" className="hover:text-sky-400 transition">Research News & APOD</Link></li>
              <li><Link href="/contact" className="hover:text-sky-400 transition">Contact & Collab</Link></li>
              <li><Link href="/privacy" className="hover:text-sky-400 transition">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-sky-400 transition">Terms & Open Access</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar: Compliance & Copyright */}
        <div className="pt-8 border-t border-slate-800/80 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 rounded-lg bg-sky-600 flex items-center justify-center text-white font-bold text-xs">
              <Telescope className="w-3.5 h-3.5" />
            </div>
            <span>© 2026 AstroNova Institute for Deep Space Research. Open Access Knowledge Initiative.</span>
          </div>

          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1 text-slate-400">
              <Globe className="w-3.5 h-3.5" /> Data Sourced via NASA, ESA, JPL, STScI Public Archives
            </span>
            <Link href="/sitemap.xml" className="hover:text-slate-300 transition underline underline-offset-4">
              Sitemap.xml
            </Link>
            <Link href="/robots.txt" className="hover:text-slate-300 transition underline underline-offset-4">
              Robots.txt
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
