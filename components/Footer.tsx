"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Telescope, Globe, Shield, Terminal, BookOpen, Sparkles, Send } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-white text-slate-700 border-t border-slate-200 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Newsletter & Open Data Callout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-slate-200 items-center">
          <div className="lg:col-span-6 space-y-2">
            <div className="flex items-center gap-2">
              <span className="p-1.5 rounded-lg bg-rose-50 text-[#A51C30] border border-rose-200">
                <Sparkles className="w-4 h-4" />
              </span>
              <span className="text-xs font-bold uppercase tracking-wider text-[#A51C30]">
                Astrophysics Research Dispatch
              </span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              Weekly Astronomical Discoveries &amp; Telemetry Logs
            </h3>
            <p className="text-sm text-slate-600 max-w-lg">
              Join over 48,000 astrophysicists, research fellows, and space scholars receiving peer-reviewed paper syntheses, JWST early release spectra, and orbit tracking.
            </p>
          </div>
          <div className="lg:col-span-6">
            <form onSubmit={(e) => { e.preventDefault(); }} className="flex flex-col sm:flex-row gap-2 max-w-md lg:ml-auto">
              <input
                type="email"
                placeholder="Enter your academic email..."
                required
                className="px-4 py-3 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#A51C30] flex-1"
              />
              <button
                type="submit"
                className="px-5 py-3 rounded-xl bg-[#A51C30] hover:bg-[#821424] text-white font-semibold text-sm transition flex items-center justify-center gap-2 shrink-0 shadow-sm"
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
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">Space Missions</h4>
            <ul className="space-y-2 text-xs text-slate-600">
              <li><Link href="/missions/james-webb" className="hover:text-[#A51C30] transition">James Webb (JWST)</Link></li>
              <li><Link href="/missions/artemis" className="hover:text-[#A51C30] transition">Artemis Lunar Program</Link></li>
              <li><Link href="/missions/mars-perseverance" className="hover:text-[#A51C30] transition">Mars 2020 Perseverance</Link></li>
              <li><Link href="/missions/europa-clipper" className="hover:text-[#A51C30] transition">Europa Clipper</Link></li>
              <li><Link href="/missions/voyager" className="hover:text-[#A51C30] transition">Voyager 1 &amp; 2</Link></li>
              <li><Link href="/missions/roman-space-telescope" className="hover:text-[#A51C30] transition">Nancy Grace Roman</Link></li>
              <li><Link href="/missions" className="text-[#A51C30] font-semibold hover:underline">All Missions Directory &rarr;</Link></li>
            </ul>
          </div>

          {/* Col 2: Research Disciplines */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">Research Fields</h4>
            <ul className="space-y-2 text-xs text-slate-600">
              <li><Link href="/research/exoplanets" className="hover:text-[#A51C30] transition">Exoplanet Atmospheres</Link></li>
              <li><Link href="/research/black-holes" className="hover:text-[#A51C30] transition">Black Hole Physics</Link></li>
              <li><Link href="/research/dark-matter-energy" className="hover:text-[#A51C30] transition">Dark Matter &amp; Energy</Link></li>
              <li><Link href="/research/astrobiology" className="hover:text-[#A51C30] transition">Astrobiology &amp; Oceans</Link></li>
              <li><Link href="/research/gravitational-waves" className="hover:text-[#A51C30] transition">Gravitational Waves</Link></li>
              <li><Link href="/research/solar-physics" className="hover:text-[#A51C30] transition">Solar Heliophysics</Link></li>
              <li><Link href="/research/quantum-cosmology" className="hover:text-[#A51C30] transition">Quantum Cosmology</Link></li>
            </ul>
          </div>

          {/* Col 3: Observatories */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">Observatories</h4>
            <ul className="space-y-2 text-xs text-slate-600">
              <li><Link href="/observatories#alma" className="hover:text-[#A51C30] transition">ALMA Submillimeter Array</Link></li>
              <li><Link href="/observatories#keck" className="hover:text-[#A51C30] transition">W. M. Keck Observatory</Link></li>
              <li><Link href="/observatories#vlt" className="hover:text-[#A51C30] transition">VLT (Paranal, Chile)</Link></li>
              <li><Link href="/observatories#rubin" className="hover:text-[#A51C30] transition">Vera C. Rubin (LSST)</Link></li>
              <li><Link href="/observatories#chandra" className="hover:text-[#A51C30] transition">Chandra X-Ray</Link></li>
              <li><Link href="/observatories" className="text-[#A51C30] font-semibold hover:underline">Observatory Network &rarr;</Link></li>
            </ul>
          </div>

          {/* Col 4: Interactive Simulators */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">Simulators &amp; Tools</h4>
            <ul className="space-y-2 text-xs text-slate-600">
              <li><Link href="/interactive/celestial-map" className="hover:text-[#A51C30] transition">Celestial Sky Map</Link></li>
              <li><Link href="/interactive/exoplanet-3d" className="hover:text-[#A51C30] transition">3D Exoplanet Visualizer</Link></li>
              <li><Link href="/interactive/calculators" className="hover:text-[#A51C30] transition">Astrophysics Calculators</Link></li>
              <li><Link href="/interactive/quiz" className="hover:text-[#A51C30] transition">Fellowship Certification</Link></li>
              <li><Link href="/interactive/fits-inspector" className="hover:text-[#A51C30] transition">FITS Header &amp; Fitter</Link></li>
              <li><Link href="/interactive/spectral-analyzer" className="hover:text-[#A51C30] transition">Spectral Line Analyzer</Link></li>
              <li><Link href="/interactive/solar-system" className="hover:text-[#A51C30] transition">Solar Orbit Mechanics</Link></li>
            </ul>
          </div>

          {/* Col 5: Open Science Data */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">Open Data &amp; Preprints</h4>
            <ul className="space-y-2 text-xs text-slate-600">
              <li><Link href="/datasets#exoplanet-archive" className="hover:text-[#A51C30] transition">NASA Exoplanet Archive</Link></li>
              <li><Link href="/datasets#mast-jwst" className="hover:text-[#A51C30] transition">STScI JWST Data Portal</Link></li>
              <li><Link href="/datasets#gaia-dr3" className="hover:text-[#A51C30] transition">ESA Gaia DR3 Catalog</Link></li>
              <li><Link href="/datasets#lvk-gwosc" className="hover:text-[#A51C30] transition">GWOSC LIGO/Virgo Strain</Link></li>
              <li><Link href="/papers" className="hover:text-[#A51C30] transition">Peer-Reviewed Papers</Link></li>
              <li><Link href="/api-reference" className="text-[#A51C30] font-semibold hover:underline">REST &amp; TAP API v2.4 &rarr;</Link></li>
            </ul>
          </div>

          {/* Col 6: Institutional & Legal */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">Institute &amp; Legal</h4>
            <ul className="space-y-2 text-xs text-slate-600">
              <li><Link href="/about" className="hover:text-[#A51C30] transition">About Department</Link></li>
              <li><Link href="/team" className="hover:text-[#A51C30] transition">Principal Investigators</Link></li>
              <li><Link href="/news" className="hover:text-[#A51C30] transition">Press Room &amp; APOD</Link></li>
              <li><Link href="/glossary" className="hover:text-[#A51C30] transition">Astrophysics Glossary</Link></li>
              <li><Link href="/privacy" className="hover:text-[#A51C30] transition">Privacy &amp; Data Ethics</Link></li>
              <li><Link href="/terms" className="hover:text-[#A51C30] transition">Terms &amp; Open License</Link></li>
              <li><Link href="/contact" className="hover:text-[#A51C30] transition">Contact &amp; Inquiries</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar with Academic Disclaimers */}
        <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-3">
            <div className="relative w-7 h-7 shrink-0">
              <Image
                src="/harvard-logo.svg"
                alt="Astrophysics Crest"
                width={28}
                height={28}
                className="object-contain"
              />
            </div>
            <div>
              <p className="font-semibold text-slate-800">Center for Astrophysics &bull; Deep Space Research Platform</p>
              <p className="text-[11px] text-slate-500">Open Science Initiative &bull; All astronomical data published under CC-BY 4.0 / NASA Open Data Policy.</p>
            </div>
          </div>

          <div className="flex items-center gap-6 text-xs text-slate-600 font-medium">
            <Link href="/privacy" className="hover:text-[#A51C30] transition">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-[#A51C30] transition">Terms of Service</Link>
            <Link href="/sitemap.xml" className="hover:text-[#A51C30] transition">XML Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
