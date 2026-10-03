"use client";

import React, { useState } from "react";
import { BookOpen, Search, Sparkles, Filter } from "lucide-react";
import { glossaryData } from "@/data/glossaryData";
import Breadcrumbs from "@/components/Breadcrumbs";

export default function GlossaryPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "Astrophysics", "Cosmology", "Orbital Mechanics", "Instrumentation", "Planetary Science"];

  const filtered = glossaryData.filter((item) => {
    const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
    const matchesQuery =
      item.term.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.definition.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.example.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  return (
    <div className="py-10 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Astrophysics Glossary" }]} />

        {/* Header */}
        <div className="mb-10 space-y-4 max-w-3xl">
          <div className="flex items-center gap-2 text-[#A51C30] text-xs font-bold uppercase tracking-wider">
            <BookOpen className="w-4 h-4" />
            <span>Scientific Reference</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
            Astrophysics & Cosmological Lexicon
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">
            Search foundational concepts, mathematical formulations, and observational terms across modern astronomy, astrophysics, and general relativity.
          </p>
        </div>

        {/* Search & Filter Controls */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs mb-8 flex flex-col md:flex-row gap-4 justify-between items-center">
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

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search glossary terms or formulas..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#A51C30]"
            />
          </div>
        </div>

        {/* Glossary Terms Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.length === 0 ? (
            <div className="col-span-2 p-12 text-center bg-white rounded-2xl border border-slate-200 text-slate-500">
              <BookOpen className="w-8 h-8 mx-auto text-slate-300 mb-2" />
              <p>No terms matching &ldquo;{searchQuery}&rdquo;</p>
            </div>
          ) : (
            filtered.map((item) => (
              <div
                key={item.term}
                id={encodeURIComponent(item.term)}
                className="p-6 bg-white rounded-3xl border border-slate-200 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between space-y-4 scroll-mt-24"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h2 className="text-xl font-bold text-slate-900">{item.term}</h2>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-rose-50 text-[#A51C30] border border-rose-100">
                      {item.category}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.definition}
                  </p>

                  {item.formula && (
                    <div className="p-3 rounded-xl bg-slate-50 text-[#A51C30] font-mono font-bold text-xs text-center border border-slate-200">
                      {item.formula}
                    </div>
                  )}
                </div>

                <div className="pt-3 border-t border-slate-100 text-xs text-slate-500">
                  <strong className="text-slate-700">Observational Example: </strong>
                  {item.example}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
