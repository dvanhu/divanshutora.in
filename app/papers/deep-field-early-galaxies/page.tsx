import React from "react";
import Link from "next/link";
import Image from "next/image";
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
    "image": paper.heroImage,
    "author": paper.authors.map((a) => ({ "@type": "Person", "name": a })),
    "publisher": { "@type": "Organization", "name": "Harvard University Center for Astrophysics" },
    "datePublished": paper.publishedDate,
    "identifier": paper.doi
  };

  return (
    <div className="py-10 bg-slate-50 min-h-screen">
      <JsonLd schema={jsonLd} />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Publications", href: "/papers" }, { label: paper.title }]} />

        {/* Paper Hero Visual */}
        <div className="relative rounded-3xl overflow-hidden bg-slate-950 text-white shadow-2xl mb-10 border border-slate-800">
          <div className="relative h-64 sm:h-80 w-full">
            <Image
              src={paper.heroImage}
              alt={paper.title}
              fill
              priority
              className="object-cover opacity-80"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"></div>

            <div className="absolute top-6 left-6 flex items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-[#A51C30] text-white backdrop-blur-xs">
                {paper.category}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-mono bg-white/20 text-white backdrop-blur-xs">
                {paper.journal}
              </span>
            </div>

            <div className="absolute bottom-6 left-6 right-6">
              <h1 className="text-xl sm:text-3xl font-black tracking-tight leading-tight">{paper.title}</h1>
            </div>
          </div>
        </div>

        {/* Paper Body */}
        <div className="bg-white p-8 sm:p-12 rounded-3xl border border-slate-200 shadow-xl space-y-6 mb-10">
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1 text-xs">
            <div className="font-mono text-slate-700 font-semibold">{paper.authors.join("; ")}</div>
            <div className="text-slate-500">{paper.institution}</div>
            <div className="font-mono text-[#A51C30] pt-1">DOI: {paper.doi} • Published: {paper.publishedDate}</div>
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
                <div key={idx} className="flex items-start gap-3 p-3.5 rounded-xl bg-rose-50/50 border border-rose-100">
                  <CheckCircle2 className="w-4 h-4 text-[#A51C30] shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm text-slate-700">{f}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Figures & Illustrations Section with Real Images */}
          <div className="space-y-6 pt-6 border-t border-slate-100">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-400">Figures &amp; Spectral Reductions</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {paper.figures.map((fig, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                  <div className="relative h-40 w-full bg-slate-900 rounded-xl overflow-hidden border border-slate-800">
                    {fig.image ? (
                      <Image
                        src={fig.image}
                        alt={fig.label}
                        fill
                        className="object-cover opacity-90"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                    ) : (
                      <div className="flex items-center justify-center h-full text-slate-400 font-mono text-xs">
                        [{fig.label}]
                      </div>
                    )}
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
            <pre className="p-4 rounded-xl bg-slate-950 text-rose-200 font-mono text-[11px] overflow-x-auto leading-relaxed">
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
