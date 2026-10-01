"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Search, X, Telescope, Rocket, Sparkles, BookOpen, Database, ArrowRight } from "lucide-react";
import { missionsData } from "@/data/missionsData";
import { researchData } from "@/data/researchData";
import { observatoriesData } from "@/data/observatoriesData";
import { datasetsData } from "@/data/datasetsData";
import { papersData } from "@/data/papersData";
import { glossaryData } from "@/data/glossaryData";

interface SearchResult {
  title: string;
  category: string;
  href: string;
  description: string;
  icon: string;
}

export default function SearchModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        if (isOpen) {
          onClose();
        } else {
          // Open handled by parent or state
        }
      }
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  // Search items across all datasets
  const allItems: SearchResult[] = [
    // Static core pages
    { title: "Interactive Solar System Simulator", category: "Interactive Tool", href: "/interactive/solar-system", description: "Real-time planetary orbital mechanics and orbital resonance calculator.", icon: "tool" },
    { title: "Atmospheric Spectral Analyzer", category: "Interactive Tool", href: "/interactive/spectral-analyzer", description: "Simulate absorption and emission spectra for cosmic gases and exoplanets.", icon: "tool" },
    { title: "Exoplanet Transit Light Curve Simulator", category: "Interactive Tool", href: "/interactive/exoplanet-hunter", description: "Calculate transit depth and planetary radius light curve dips.", icon: "tool" },
    { title: "Astrophysics Lexicon & Glossary", category: "Reference", href: "/glossary", description: "Definitions and mathematical formulas for 40+ cosmological concepts.", icon: "glossary" },
    { title: "Space Science REST API & Ephemeris", category: "Developer API", href: "/api-reference", description: "Programmatic access to planetary ephemerides and telemetry streams.", icon: "database" },
    { title: "Scientific Staff & Principal Investigators", category: "About", href: "/team", description: "Meet the astrophysicists, cosmologists, and engineers at Harvard Center for Astrophysics.", icon: "about" },
    { title: "Global Observatory Network", category: "Observatories", href: "/observatories", description: "Keck, ALMA, VLT, Chandra, Vera C. Rubin, and orbital flagships.", icon: "telescope" },
    { title: "Open Space Datasets Catalog", category: "Datasets", href: "/datasets", description: "NASA PDS, STScI MAST, ESA Gaia, and GWOSC open science data.", icon: "database" },
    { title: "Space Research News & Press Releases", category: "News", href: "/news", description: "Latest astronomical breakthroughs, launches, and APOD analysis.", icon: "news" },
    { title: "Peer-Reviewed Scientific Papers", category: "Publications", href: "/papers", description: "Pre-prints, published journal articles, and open research data.", icon: "paper" },

    // Missions
    ...missionsData.map((m) => ({
      title: m.title,
      category: "Space Mission",
      href: `/missions/${m.slug}`,
      description: m.tagline,
      icon: "rocket",
    })),

    // Research topics
    ...researchData.map((r) => ({
      title: r.title,
      category: `Research: ${r.category}`,
      href: `/research/${r.slug}`,
      description: r.summary,
      icon: "research",
    })),

    // Observatories
    ...observatoriesData.map((obs) => ({
      title: obs.name,
      category: `Observatory: ${obs.type}`,
      href: `/observatories#${obs.id}`,
      description: obs.description,
      icon: "telescope",
    })),

    // Datasets
    ...datasetsData.map((d) => ({
      title: d.title,
      category: `Dataset: ${d.category}`,
      href: `/datasets#${d.id}`,
      description: d.description,
      icon: "database",
    })),

    // Papers
    ...papersData.map((p) => ({
      title: p.title,
      category: `Publication: ${p.journal}`,
      href: `/papers/${p.slug}`,
      description: p.abstract,
      icon: "paper",
    })),

    // Glossary
    ...glossaryData.map((g) => ({
      title: g.term,
      category: `Glossary: ${g.category}`,
      href: `/glossary#${encodeURIComponent(g.term)}`,
      description: g.definition,
      icon: "glossary",
    })),
  ];

  const filtered = query.trim() === ""
    ? allItems.slice(0, 7)
    : allItems.filter(
        (item) =>
          item.title.toLowerCase().includes(query.toLowerCase()) ||
          item.description.toLowerCase().includes(query.toLowerCase()) ||
          item.category.toLowerCase().includes(query.toLowerCase())
      );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[80vh]">
        {/* Search Input Bar */}
        <div className="flex items-center px-4 py-3.5 border-b border-slate-100 bg-slate-50/50">
          <Search className="w-5 h-5 text-[#A51C30] mr-3 shrink-0" />
          <input
            type="text"
            placeholder="Search missions, JWST spectra, exoplanets, datasets, papers..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
            className="w-full bg-transparent text-slate-800 text-base placeholder-slate-400 focus:outline-none"
          />
          <button
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition"
            aria-label="Close search"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results list */}
        <div className="overflow-y-auto p-3 space-y-1.5 flex-1">
          {filtered.length === 0 ? (
            <div className="py-12 text-center text-slate-500">
              <Search className="w-10 h-10 mx-auto text-slate-300 mb-2" />
              <p className="text-sm">No research entries or missions matching &ldquo;{query}&rdquo;</p>
              <p className="text-xs text-slate-400 mt-1">Try keywords like &ldquo;Artemis&rdquo;, &ldquo;JWST&rdquo;, &ldquo;Exoplanet&rdquo;, or &ldquo;Black Hole&rdquo;</p>
            </div>
          ) : (
            filtered.map((item, idx) => (
              <Link
                key={idx}
                href={item.href}
                onClick={onClose}
                className="group flex items-start justify-between p-3 rounded-xl hover:bg-rose-50/80 border border-transparent hover:border-rose-100 transition-all text-left"
              >
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-slate-100 text-[#A51C30] group-hover:bg-rose-100 group-hover:text-[#A51C30] transition shrink-0 mt-0.5">
                    {item.category.includes("Mission") ? (
                      <Rocket className="w-4 h-4" />
                    ) : item.category.includes("Telescope") || item.category.includes("Observatory") ? (
                      <Telescope className="w-4 h-4" />
                    ) : item.category.includes("Publication") || item.category.includes("Glossary") ? (
                      <BookOpen className="w-4 h-4" />
                    ) : item.category.includes("Dataset") ? (
                      <Database className="w-4 h-4" />
                    ) : (
                      <Sparkles className="w-4 h-4" />
                    )}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-slate-900 group-hover:text-[#A51C30] transition">
                        {item.title}
                      </span>
                      <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 group-hover:bg-rose-100 group-hover:text-[#A51C30]">
                        {item.category}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 line-clamp-1 mt-0.5">
                      {item.description}
                    </p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-[#A51C30] transition shrink-0 mt-2 opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0" />
              </Link>
            ))
          )}
        </div>

        {/* Footer shortcuts */}
        <div className="px-4 py-2.5 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
          <div className="flex items-center gap-4">
            <span><kbd className="px-1.5 py-0.5 rounded bg-white border border-slate-200 shadow-2xs font-mono text-[10px]">ESC</kbd> to close</span>
            <span><kbd className="px-1.5 py-0.5 rounded bg-white border border-slate-200 shadow-2xs font-mono text-[10px]">↑</kbd> <kbd className="px-1.5 py-0.5 rounded bg-white border border-slate-200 shadow-2xs font-mono text-[10px]">↓</kbd> to navigate</span>
          </div>
          <span className="text-slate-400">Astrophysics Research Index</span>
        </div>
      </div>
    </div>
  );
}
