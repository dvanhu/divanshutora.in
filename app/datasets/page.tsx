"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Database, Search, Download, Terminal, ExternalLink, Filter, CheckCircle2, ArrowRight } from "lucide-react";
import { datasetsData } from "@/data/datasetsData";
import Breadcrumbs from "@/components/Breadcrumbs";

export default function DatasetsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const categories = ["All", "Exoplanets", "Infrared Astronomy", "Astrometry", "Gravitational Waves", "Planetary Geology"];

  const filtered = datasetsData.filter((d) => {
    const matchesCategory = selectedCategory === "All" || d.category === selectedCategory;
    const matchesSearch =
      d.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.provider.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="py-10 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Open Space Datasets" }]} />

        {/* Header */}
        <div className="mb-10 space-y-4 max-w-3xl">
          <div className="flex items-center gap-2 text-[#A51C30] text-xs font-bold uppercase tracking-wider">
            <Database className="w-4 h-4" />
            <span>Open Science Repositories</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
            Open Space Datasets
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">
            Free, unrestricted access to calibrated Level 2/3 astrophysics products, FITS imagery, transit photometry time-series, and gravitational wave strain catalogs under CC0 / NASA Open Data licenses.
          </p>
        </div>

        {/* Filter & Search Bar */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs mb-8 flex flex-col md:flex-row gap-4 justify-between items-center">
          {/* Category Chips */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition ${
                  selectedCategory === cat
                    ? "bg-[#A51C30] text-white shadow-xs"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search datasets, FITS, TAP..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#A51C30]"
            />
          </div>
        </div>

        {/* Datasets List */}
        <div className="space-y-8">
          {filtered.length === 0 ? (
            <div className="p-12 text-center bg-white rounded-2xl border border-slate-200 text-slate-500">
              <Database className="w-8 h-8 mx-auto text-slate-300 mb-2" />
              <p>No open datasets matching your criteria.</p>
            </div>
          ) : (
            filtered.map((dataset) => (
              <div
                key={dataset.id}
                id={dataset.id}
                className="p-6 sm:p-8 bg-white rounded-3xl border border-slate-200 shadow-xs hover:shadow-lg transition-all duration-300 space-y-6 scroll-mt-24"
              >
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-rose-50 text-[#A51C30] border border-rose-100">
                        {dataset.category}
                      </span>
                      <span className="text-[10px] font-mono text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                        Format: {dataset.format}
                      </span>
                      <span className="text-[10px] font-mono text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                        {dataset.license}
                      </span>
                    </div>
                    <h2 className="text-xl sm:text-2xl font-bold text-slate-900">{dataset.title}</h2>
                    <p className="text-xs text-slate-500 font-medium">Provider: {dataset.provider}</p>
                  </div>

                  <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100 text-right shrink-0">
                    <span className="text-[10px] font-mono text-slate-400 uppercase block">Dataset Volume</span>
                    <span className="text-xs sm:text-sm font-bold text-slate-800 font-mono">{dataset.size}</span>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {dataset.description}
                </p>

                {/* Key Schema Fields */}
                <div className="space-y-2 pt-2 border-t border-slate-100">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Core Queryable Schema Fields:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {dataset.keyFields.map((f, idx) => (
                      <span key={idx} className="px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200 font-mono text-[11px] text-slate-700">
                        {f}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Programmatic Query Block */}
                <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 text-xs font-mono text-slate-800 space-y-2">
                  <div className="flex justify-between items-center text-[10px] text-slate-500 border-b border-slate-200 pb-2">
                    <span className="text-[#A51C30] font-bold">API Endpoint &amp; Sample Query</span>
                    <span>REST / TAP protocol</span>
                  </div>
                  <pre className="text-slate-800 overflow-x-auto py-1 font-mono">
                    {dataset.sampleQuery}
                  </pre>
                </div>

                {/* Action Footer */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <span className="text-xs font-mono text-slate-400 truncate max-w-sm">
                    Endpoint: {dataset.apiEndpoint}
                  </span>
                  <div className="flex items-center gap-3">
                    <Link
                      href="/api-reference"
                      className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition"
                    >
                      API Documentation
                    </Link>
                    <a
                      href={dataset.apiEndpoint}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 rounded-xl bg-[#A51C30] hover:bg-[#A51C30] text-white text-xs font-semibold flex items-center gap-1.5 transition shadow-sm"
                    >
                      <span>Direct Archive Access</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
