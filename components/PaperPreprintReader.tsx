"use client";

import React, { useState } from "react";
import SafeImage from "./SafeImage";
import Link from "next/link";
import { ResearchPaper } from "@/data/papersData";
import MathFormula from "./MathFormula";
import { 
  BookOpen, 
  FileText, 
  Download, 
  Copy, 
  Check, 
  ExternalLink, 
  Columns, 
  Maximize2, 
  X, 
  Share2, 
  Sparkles,
  ShieldCheck,
  Tag,
  Database
} from "lucide-react";

interface PaperPreprintReaderProps {
  paper: ResearchPaper;
}

export default function PaperPreprintReader({ paper }: PaperPreprintReaderProps) {
  const [citationFormat, setCitationFormat] = useState<"bibtex" | "apa" | "ris">("bibtex");
  const [copied, setCopied] = useState(false);
  const [isTwoColumn, setIsTwoColumn] = useState(false);
  const [selectedFigure, setSelectedFigure] = useState<number | null>(null);
  const [showCitationModal, setShowCitationModal] = useState(false);

  const getCitationText = () => {
    switch (citationFormat) {
      case "bibtex":
        return paper.bibtex;
      case "apa":
        return paper.apaCitation;
      case "ris":
        return paper.risCitation;
    }
  };

  const handleCopyCitation = () => {
    navigator.clipboard.writeText(getCitationText());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <article className="space-y-8">
      {/* Top Academic Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 bg-white rounded-2xl border border-slate-200/90 shadow-2xs">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="px-2.5 py-1 rounded-lg bg-rose-50 text-[#A51C30] border border-rose-200/80 font-mono text-xs font-bold">
            {paper.journal}
          </span>
          <span className="text-xs text-slate-500 font-mono">
            Vol. {paper.volume}, {paper.pages} ({paper.publishedDate})
          </span>
          {paper.openAccess && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-semibold">
              <ShieldCheck className="w-3 h-3 text-emerald-600" />
              Open Access (CC-BY 4.0)
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {/* Two-Column Layout Toggle */}
          <button
            onClick={() => setIsTwoColumn(!isTwoColumn)}
            className={`hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
              isTwoColumn
                ? "bg-[#A51C30] text-white border-[#A51C30]"
                : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
            }`}
          >
            <Columns className="w-3.5 h-3.5" />
            <span>{isTwoColumn ? "Single Column" : "2-Column Journal View"}</span>
          </button>

          {/* Citation Button */}
          <button
            onClick={() => setShowCitationModal(true)}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-rose-50 border border-rose-200 text-[#A51C30] hover:bg-rose-100/70 transition"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Cite / Export</span>
          </button>

          {/* Print / PDF download */}
          <button
            onClick={() => window.print()}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-[#A51C30] hover:bg-[#821424] text-white transition shadow-2xs"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Print PDF</span>
          </button>
        </div>
      </div>

      {/* Title & Metadata Banner */}
      <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#A51C30]">
              Peer-Reviewed Research Article
            </span>
            <span className="text-slate-300">•</span>
            <span className="text-xs font-mono text-slate-500">DOI: {paper.doi}</span>
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-serif text-slate-900 tracking-tight leading-snug">
            {paper.title}
          </h1>

          {/* Authors with ORCID badges */}
          <div className="pt-2 flex flex-wrap gap-y-3 gap-x-6 items-center">
            {paper.authorDetails.map((author, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <div className="text-sm font-semibold text-slate-900">{author.name}</div>
                <a
                  href={`https://orcid.org/${author.orcid}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200 text-[10px] font-mono hover:bg-emerald-100 transition"
                  title={`ORCID: ${author.orcid}`}
                >
                  <span className="font-bold text-[#a6ce39]">iD</span>
                  <span>{author.orcid.slice(0, 9)}...</span>
                </a>
              </div>
            ))}
          </div>

          <div className="text-xs text-slate-500 font-serif italic border-b border-slate-100 pb-4">
            Primary Affiliation: {paper.institution}
          </div>

          {/* External Links: DOI & arXiv */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href={paper.doiUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-mono transition"
            >
              <span>doi.org/{paper.doi}</span>
              <ExternalLink className="w-3 h-3 text-slate-400" />
            </a>
            <a
              href={paper.arxivUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 text-[#A51C30] text-xs font-mono transition"
            >
              <span>{paper.arxivId}</span>
              <ExternalLink className="w-3 h-3 text-[#A51C30]" />
            </a>
          </div>
        </div>

        {/* Abstract Box */}
        <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
          <div className="text-xs font-mono font-bold tracking-wider text-slate-900 uppercase">
            Abstract
          </div>
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-serif">
            {paper.abstract}
          </p>

          {/* Keywords */}
          <div className="flex flex-wrap items-center gap-2 pt-2">
            <span className="text-xs font-semibold text-slate-500">Keywords:</span>
            {paper.keywords.map((kw, idx) => (
              <span
                key={idx}
                className="px-2.5 py-0.5 rounded-md bg-white border border-slate-200 text-slate-600 text-xs font-medium"
              >
                {kw}
              </span>
            ))}
          </div>
        </div>

        {/* Key Findings Grid */}
        <div className="space-y-3">
          <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-slate-900">
            Key Empirical Breakthroughs
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {paper.keyFindings.map((finding, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl border border-slate-200 bg-white hover:border-[#A51C30]/40 transition space-y-1.5 shadow-2xs"
              >
                <div className="text-xs font-mono font-bold text-[#A51C30]">
                  Result 0{idx + 1}
                </div>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {finding}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Full Paper Structured Content */}
        <div className={`pt-6 border-t border-slate-200 ${isTwoColumn ? "academic-columns" : "space-y-8"}`}>
          {paper.fullSections.map((section) => (
            <div key={section.id} className="space-y-3 mb-6 break-inside-avoid">
              <h2 className="text-lg sm:text-xl font-bold font-serif text-slate-900 tracking-tight">
                {section.title}
              </h2>
              {section.paragraphs.map((p, pIdx) => (
                <p key={pIdx} className="text-sm sm:text-base text-slate-700 leading-relaxed font-serif">
                  {p}
                </p>
              ))}

              {section.equationLatex && (
                <div className="my-4">
                  <MathFormula math={section.equationLatex} block allowCopy />
                  {section.equationCaption && (
                    <div className="text-[11px] font-mono text-center text-slate-500 italic mt-1">
                      {section.equationCaption}
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Scientific Figures & Spectra Lightbox */}
        <div className="pt-6 border-t border-slate-200 space-y-4">
          <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-slate-900">
            Observational Figures &amp; Spectroscopic Reductions
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {paper.figures.map((fig, idx) => (
              <div
                key={idx}
                onClick={() => setSelectedFigure(idx)}
                className="group cursor-pointer rounded-2xl overflow-hidden border border-slate-200 bg-slate-50 hover:shadow-md transition flex flex-col"
              >
                <div className="relative h-48 w-full overflow-hidden bg-slate-100">
                  <SafeImage
                    src={fig.image}
                    alt={fig.caption}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-slate-900/5 group-hover:bg-transparent transition" />
                  <div className="absolute top-2 right-2 p-1.5 rounded-lg bg-white/90 text-slate-700 border border-slate-200 opacity-0 group-hover:opacity-100 transition shadow-xs">
                    <Maximize2 className="w-3.5 h-3.5" />
                  </div>
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between space-y-2">
                  <span className="text-xs font-mono font-bold text-[#A51C30]">
                    {fig.label}
                  </span>
                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-3 font-serif">
                    {fig.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Data Availability & Acknowledgments */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-slate-200">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-slate-900 uppercase">
              <Database className="w-3.5 h-3.5 text-[#A51C30]" />
              <span>Data Availability Statement</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed font-serif">
              {paper.dataAvailability}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-slate-900 uppercase">
              <Sparkles className="w-3.5 h-3.5 text-[#A51C30]" />
              <span>Grants &amp; Acknowledgments</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed font-serif">
              {paper.acknowledgments}
            </p>
          </div>
        </div>
      </div>

      {/* Citation Modal */}
      {showCitationModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-2xl w-full p-6 sm:p-8 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-[#A51C30]" />
                <h3 className="font-bold text-slate-900 text-lg">Citation Export</h3>
              </div>
              <button
                onClick={() => setShowCitationModal(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Format Toggle */}
            <div className="flex rounded-xl bg-slate-100 p-1 text-xs font-semibold">
              <button
                onClick={() => setCitationFormat("bibtex")}
                className={`flex-1 py-1.5 rounded-lg transition ${
                  citationFormat === "bibtex"
                    ? "bg-white text-slate-900 shadow-2xs font-bold"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                BibTeX (.bib)
              </button>
              <button
                onClick={() => setCitationFormat("apa")}
                className={`flex-1 py-1.5 rounded-lg transition ${
                  citationFormat === "apa"
                    ? "bg-white text-slate-900 shadow-2xs font-bold"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                APA 7th
              </button>
              <button
                onClick={() => setCitationFormat("ris")}
                className={`flex-1 py-1.5 rounded-lg transition ${
                  citationFormat === "ris"
                    ? "bg-white text-slate-900 shadow-2xs font-bold"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                EndNote / RIS
              </button>
            </div>

            {/* Textarea */}
            <div className="relative">
              <pre className="p-4 bg-slate-50 text-slate-800 border border-slate-200 rounded-xl font-mono text-xs overflow-x-auto max-h-60 leading-relaxed whitespace-pre-wrap">
                {getCitationText()}
              </pre>
            </div>

            {/* Modal Actions */}
            <div className="flex justify-end gap-3 pt-2">
              <button
                onClick={() => setShowCitationModal(false)}
                className="px-4 py-2 rounded-xl border border-slate-200 text-slate-700 text-xs font-semibold hover:bg-slate-50 transition"
              >
                Close
              </button>
              <button
                onClick={handleCopyCitation}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#A51C30] text-white text-xs font-semibold hover:bg-[#821424] transition shadow-2xs"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-300" />
                    <span>Copied to Clipboard!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Copy Formatted Citation</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Lightbox Modal for Figures */}
      {selectedFigure !== null && (
        <div 
          onClick={() => setSelectedFigure(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-150"
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="bg-white border border-slate-200 rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl space-y-4 p-6 text-slate-900"
          >
            <div className="flex justify-between items-center pb-2 border-b border-slate-100">
              <span className="font-mono text-xs font-bold text-[#A51C30]">
                {paper.figures[selectedFigure].label}
              </span>
              <button
                onClick={() => setSelectedFigure(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative h-80 sm:h-[450px] w-full rounded-2xl overflow-hidden bg-slate-100 border border-slate-200">
              <SafeImage
                src={paper.figures[selectedFigure].image}
                alt={paper.figures[selectedFigure].caption}
                fill
                className="object-contain"
              />
            </div>

            <p className="text-xs sm:text-sm text-slate-300 font-serif leading-relaxed">
              {paper.figures[selectedFigure].caption}
            </p>
          </div>
        </div>
      )}
    </article>
  );
}
