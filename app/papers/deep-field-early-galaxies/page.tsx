import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { BookOpen, Quote, Download, CheckCircle2, Sparkles, ArrowLeft, ArrowRight } from "lucide-react";
import { papersData } from "@/data/papersData";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";

const paper = papersData.find((p) => p.slug === "deep-field-early-galaxies")!;

export const metadata: Metadata = {
  title: `${paper.title} | Research Publication`,
  description: paper.abstract,
};

export default function DeepFieldEarlyGalaxiesPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ScholarlyArticle",
    "headline": paper.title,
    "description": paper.abstract,
    "author": paper.authors.map((a) => ({ "@type": "Person", "name": a })),
    "publisher": { "@type": "Organization", "name": "AstroNova Institute" },
    "datePublished": paper.publishedDate,
    "identifier": paper.doi
  };

  return (
    <div className="py-10 bg-slate-50 min-h-screen">
      <JsonLd schema={jsonLd} />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Publications", href: "/papers" }, { label: paper.title }]} />

        {/* Paper Header */}
        <div className="bg-white p-8 sm:p-12 rounded-3xl border border-slate-200 shadow-xl space-y-6 mb-10">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded bg-sky-100 text-sky-800">
              {paper.category}
            </span>
            <span className="text-[10px] font-mono text-slate-500 bg-slate-100 px-2.5 py-1 rounded">
              {paper.journal}
            </span>
            <span className="text-[10px] font-mono text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded">
              Open Access CC-BY 4.0
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight">
            {paper.title}
          </h1>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1 text-xs">
            <div className="font-mono text-slate-700 font-semibold">{paper.authors.join("; ")}</div>
            <div className="text-slate-500">{paper.institution}</div>
            <div className="font-mono text-sky-600 pt-1">DOI: {paper.doi} • Published: {paper.publishedDate}</div>
          </div>

          {/* Abstract */}
          <div className="space-y-3 pt-2">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-400">Abstract</h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-serif">
              {paper.abstract}
            </p>
          </div>

          {/* Key Findings */}
          <div className="space-y-3 pt-4 border-t border-slate-100">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-400">Key Scientific Findings</h2>
            <div className="space-y-2">
              {paper.keyFindings.map((f, idx) => (
                <div key={idx} className="flex items-start gap-3 p-3.5 rounded-xl bg-sky-50/50 border border-sky-100">
                  <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm text-slate-700">{f}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Figures & Illustrations Section */}
          <div className="space-y-6 pt-6 border-t border-slate-100">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-400">Figures & Spectral Reductions</h2>
            <div className="space-y-6">
              {paper.figures.map((fig, idx) => (
                <div key={idx} className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                  <div className="h-44 w-full bg-slate-900 rounded-xl border border-slate-800 flex items-center justify-center text-slate-400 font-mono text-xs">
                    [Spectroscopic Flux Diagram & SED Fitting Stamp — {fig.label}]
                  </div>
                  <div className="text-xs text-slate-600">
                    <strong className="text-slate-900 font-mono mr-2">{fig.label}:</strong>
                    {fig.caption}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* BibTeX Citation Box */}
          <div className="space-y-3 pt-6 border-t border-slate-100">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-400">BibTeX Citation</h2>
            <pre className="p-4 rounded-xl bg-slate-950 text-sky-300 font-mono text-[11px] overflow-x-auto leading-relaxed">
{`@article{Vance2025EarlyGalaxies,
  author = {Vance, E. and Thorne, M. and Chen, A.},
  title = {Spectroscopic Confirmation of Luminous High-Redshift Galaxies at z > 14 with JWST/NIRSpec},
  journal = {The Astrophysical Journal Letters},
  volume = {968},
  pages = {L14},
  year = {2025},
  doi = {10.3847/2041-8213/ad36e1}
}`}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
