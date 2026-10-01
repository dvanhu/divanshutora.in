import React from "react";
import Link from "next/link";
import Image from "next/image";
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
    "name": "Harvard Astrophysics Scientific Papers Archive",
    "description": "Peer-reviewed astrophysical treatises and open research preprints.",
    "url": "https://divanshutora.in/papers"
  };

  return (
    <div className="py-10 bg-slate-50 min-h-screen">
      <JsonLd schema={jsonLd} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Publications & Papers" }]} />

        {/* Header */}
        <div className="mb-12 space-y-4 max-w-3xl">
          <div className="flex items-center gap-2 text-[#A51C30] text-xs font-bold uppercase tracking-wider">
            <BookOpen className="w-4 h-4" />
            <span>Open Access Repository</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
            Scientific Publications
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">
            Read peer-reviewed research papers produced by Harvard Astrophysics fellows in collaboration with NASA, ESA, and international observatories. All figures, data reductions, and citations are fully open access.
          </p>
        </div>

        {/* Papers List with High-Res Photographic Image Stamps */}
        <div className="space-y-10">
          {papersData.map((paper) => (
            <div
              key={paper.slug}
              className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 group"
            >
              {/* Paper Thumbnail / Figure Stamp Col */}
              <div className="lg:col-span-4 relative min-h-[260px] lg:min-h-full bg-slate-950 overflow-hidden">
                <Image
                  src={paper.heroImage}
                  alt={paper.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700 opacity-90"
                  sizes="(max-width: 1024px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-slate-950/85 via-slate-950/30 to-transparent"></div>

                <div className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-mono font-bold bg-white/95 text-slate-900 shadow-sm">
                  {paper.category}
                </div>

                <div className="absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-mono font-bold bg-emerald-500 text-white shadow-sm">
                  {paper.citationsCount} Citations
                </div>

                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-rose-200 block">{paper.journal}</span>
                  <span className="text-xs text-slate-300 font-mono block mt-0.5">Published: {paper.publishedDate}</span>
                </div>
              </div>

              {/* Paper Info Col */}
              <div className="lg:col-span-8 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div>
                    <h2 className="text-xl sm:text-2xl font-bold text-slate-900 leading-snug hover:text-[#A51C30] transition">
                      <Link href={`/papers/${paper.slug}`}>
                        {paper.title}
                      </Link>
                    </h2>
                    <p className="text-xs text-slate-500 font-mono mt-1">
                      Authors: {paper.authors.join(", ")} — {paper.institution}
                    </p>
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
                          <Sparkles className="w-3.5 h-3.5 text-[#A51C30] shrink-0 mt-0.5" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Footer CTA */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-100">
                  <span className="text-xs font-mono text-[#A51C30] bg-rose-50 px-2.5 py-1 rounded border border-rose-100 truncate max-w-xs sm:max-w-md">
                    DOI: {paper.doi}
                  </span>
                  <Link
                    href={`/papers/${paper.slug}`}
                    className="px-5 py-2.5 rounded-xl bg-[#A51C30] hover:bg-[#A51C30] text-white font-semibold text-xs transition flex items-center gap-1.5 shadow-sm"
                  >
                    <span>Read Full Paper &amp; Figures</span>
                    <ArrowRight className="w-3.5 h-3.5" />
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
