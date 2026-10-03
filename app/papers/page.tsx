import React from "react";
import Link from "next/link";
import SafeImage from "@/components/SafeImage";
import { Metadata } from "next";
import { BookOpen, FileText, ArrowRight, Sparkles, ShieldCheck, Download, ExternalLink, ChevronRight } from "lucide-react";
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
    "name": "Center for Astrophysics Scientific Papers Archive",
    "description": "Peer-reviewed astrophysical treatises and open research preprints.",
    "url": "https://divanshutora.in/papers"
  };

  return (
    <div className="py-10 bg-slate-50 min-h-screen">
      <JsonLd schema={jsonLd} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <Breadcrumbs items={[{ label: "Publications & Papers", href: "/papers" }]} />

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-slate-200">
          <div className="space-y-3 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-xs font-mono font-bold text-[#A51C30] uppercase">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Peer-Reviewed Open Access Repository</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
              Astrophysics Publications &amp; Preprints
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Open-access astrophysical treatises published across The Astrophysical Journal Letters, Nature Astronomy, and Physical Review D. All figures, equations, BibTeX citations, and calibrated datasets are freely accessible.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs text-center">
              <div className="text-2xl font-black font-mono text-[#A51C30]">300+</div>
              <div className="text-[11px] text-slate-500 font-medium">Total Citations</div>
            </div>
            <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs text-center">
              <div className="text-2xl font-black font-mono text-emerald-600">100%</div>
              <div className="text-[11px] text-slate-500 font-medium">CC-BY 4.0 Open Access</div>
            </div>
          </div>
        </div>

        {/* Papers List */}
        <div className="space-y-8">
          {papersData.map((paper) => (
            <div
              key={paper.slug}
              className="bg-white rounded-3xl border border-slate-200/90 overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 group"
            >
              {/* Paper Thumbnail / Figure Stamp Col */}
              <div className="lg:col-span-4 relative min-h-[260px] lg:min-h-full bg-slate-100 overflow-hidden">
                <SafeImage
                  src={paper.heroImage}
                  alt={paper.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 1024px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-slate-950/80 via-slate-950/20 to-transparent"></div>

                <div className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-mono font-bold bg-white/95 text-slate-900 shadow-sm">
                  {paper.category}
                </div>

                <div className="absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-mono font-bold bg-emerald-500 text-white shadow-sm">
                  {paper.citationsCount} Citations
                </div>

                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-rose-200 block font-semibold">
                    {paper.journal}
                  </span>
                  <span className="text-xs text-slate-300 font-mono block mt-0.5">
                    Vol. {paper.volume} &bull; {paper.publishedDate}
                  </span>
                </div>
              </div>

              {/* Paper Info Col */}
              <div className="lg:col-span-8 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[11px] font-mono text-rose-700 bg-rose-50 px-2.5 py-0.5 rounded-md font-semibold">
                      DOI: {paper.doi}
                    </span>
                    <span className="text-[11px] font-mono text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md">
                      {paper.arxivId}
                    </span>
                  </div>

                  <div>
                    <h2 className="text-xl sm:text-2xl font-bold font-serif text-slate-900 leading-snug group-hover:text-[#A51C30] transition">
                      <Link href={`/papers/${paper.slug}`}>
                        {paper.title}
                      </Link>
                    </h2>
                    <p className="text-xs text-slate-600 font-serif italic mt-1.5">
                      {paper.authors.join(", ")} &bull; {paper.institution}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-serif line-clamp-3">
                      {paper.abstract}
                    </p>
                  </div>

                  {/* Keywords */}
                  <div className="flex flex-wrap items-center gap-1.5 pt-1">
                    {paper.keywords.slice(0, 4).map((kw, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[11px] font-medium"
                      >
                        {kw}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Footer Action Links */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-100">
                  <div className="flex items-center gap-3 text-xs font-mono text-slate-500">
                    <span>{paper.figures.length} Figures</span>
                    <span>&bull;</span>
                    <span>{paper.fullSections.length} Sections</span>
                  </div>

                  <Link
                    href={`/papers/${paper.slug}`}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#A51C30] hover:bg-[#821424] text-white font-semibold text-xs transition shadow-2xs group/btn"
                  >
                    <span>Read Full Preprint &amp; Math</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
