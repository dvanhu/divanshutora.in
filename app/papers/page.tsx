import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { BookOpen, FileText, ArrowRight, Quote, Sparkles } from "lucide-react";
import { papersData } from "@/data/papersData";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Peer-Reviewed Scientific Papers & Preprints Archive",
  description: "Explore open-access astrophysics research papers, spectroscopic redshift reductions, black hole photon ring analytics, and Enceladus cryovolcanic geochemical models.",
};

export default function PapersPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "AstroNova Scientific Papers Archive",
    "description": "Peer-reviewed astrophysical treatises and open research preprints.",
    "url": "https://astronova-research.org/papers"
  };

  return (
    <div className="py-10 bg-slate-50 min-h-screen">
      <JsonLd schema={jsonLd} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Publications & Papers" }]} />

        {/* Header */}
        <div className="mb-12 space-y-4 max-w-3xl">
          <div className="flex items-center gap-2 text-sky-600 text-xs font-bold uppercase tracking-wider">
            <BookOpen className="w-4 h-4" />
            <span>Open Access Repository</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
            Scientific Publications
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">
            Read peer-reviewed research papers produced by AstroNova fellows in collaboration with NASA, ESA, and international observatories. All figures, data reductions, and citations are fully open access.
          </p>
        </div>

        {/* Papers List */}
        <div className="space-y-8">
          {papersData.map((paper) => (
            <div
              key={paper.slug}
              className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xs hover:shadow-xl transition-all duration-300 space-y-6"
            >
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div className="space-y-1 max-w-3xl">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-sky-100 text-sky-800">
                      {paper.category}
                    </span>
                    <span className="text-[10px] font-mono text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                      {paper.journal}
                    </span>
                    <span className="text-[10px] font-mono text-slate-400">
                      DOI: {paper.doi}
                    </span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-900 leading-snug hover:text-sky-600 transition">
                    <Link href={`/papers/${paper.slug}`}>
                      {paper.title}
                    </Link>
                  </h2>
                  <p className="text-xs text-slate-500 font-mono pt-1">
                    Authors: {paper.authors.join(", ")} — {paper.institution}
                  </p>
                </div>

                <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100 text-right shrink-0">
                  <span className="text-[10px] font-mono text-slate-400 uppercase block">Citation Impact</span>
                  <span className="text-lg font-bold text-slate-900 font-mono">{paper.citationsCount}</span>
                </div>
              </div>

              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Abstract</span>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {paper.abstract}
                </p>
              </div>

              {/* Key Findings Preview */}
              <div className="space-y-2 pt-2 border-t border-slate-100">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Key Scientific Conclusions:</span>
                <ul className="space-y-1.5">
                  {paper.keyFindings.map((f, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                      <Sparkles className="w-3.5 h-3.5 text-sky-600 shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Footer CTA */}
              <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                <span className="text-xs font-mono text-slate-400">Published: {paper.publishedDate}</span>
                <Link
                  href={`/papers/${paper.slug}`}
                  className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-semibold text-xs transition flex items-center gap-1.5 shadow-sm"
                >
                  <span>Read Full Paper & Figures</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
