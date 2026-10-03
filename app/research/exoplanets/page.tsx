import React from "react";
import SafeImage from "@/components/SafeImage";
import Link from "next/link";
import { Metadata } from "next";
import { Globe2, Sparkles, CheckCircle2, Telescope, ArrowRight, Activity } from "lucide-react";
import { researchData } from "@/data/researchData";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import InteractiveTransitSimulator from "@/components/InteractiveTransitSimulator";

const topic = researchData.find((r) => r.slug === "exoplanets")!;

export const metadata: Metadata = {
  title: `${topic.title} | Astrophysics Research Division`,
  description: topic.summary,
};

export default function ExoplanetsResearchPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ScholarlyArticle",
    "headline": topic.title,
    "description": topic.overview,
    "image": topic.heroImage,
    "author": { "@type": "Organization", "name": "Harvard University Center for Astrophysics" }
  };

  return (
    <div className="py-10 bg-slate-50 min-h-screen">
      <JsonLd schema={jsonLd} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Research", href: "/research" }, { label: topic.title }]} />

        {/* Hero Banner */}
        <div className="relative rounded-3xl overflow-hidden bg-white border border-slate-200/80 shadow-xs mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 rounded-full text-xs font-bold font-mono bg-rose-50 text-[#A51C30] border border-rose-200">
                    {topic.category}
                  </span>
                  <span className="text-xs font-mono text-slate-500 font-semibold uppercase tracking-wider">
                    Research Division
                  </span>
                </div>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight">
                  {topic.title}
                </h1>
                <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                  {topic.subtitle}
                </p>
              </div>
            </div>
            <div className="lg:col-span-5 relative min-h-[260px] sm:min-h-[320px] lg:min-h-full bg-slate-100 overflow-hidden border-t lg:border-t-0 lg:border-l border-slate-200">
              <SafeImage
                src={topic.heroImage}
                alt={topic.title}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {topic.metrics.map((m, idx) => (
            <div key={idx} className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs">
              <span className="text-xs font-mono uppercase tracking-wider text-slate-400 block mb-1">{m.label}</span>
              <span className="text-base sm:text-xl font-bold text-slate-900 font-mono block">{m.value}</span>
            </div>
          ))}
        </div>

        {/* Two-Column Deep Dive */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 space-y-10">
            {/* Overview */}
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xs space-y-4">
              <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Division Overview & Scientific Context</h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                {topic.overview}
              </p>
            </div>

            {/* Embedded Transit Simulator */}
            <div className="space-y-3">
              <h2 className="text-xl font-bold text-slate-900 tracking-tight">Interactive Photometric Transit Simulator</h2>
              <InteractiveTransitSimulator />
            </div>

            {/* Breakthrough Findings */}
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xs space-y-6">
              <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Breakthrough Discoveries</h2>
              <div className="grid grid-cols-1 gap-4">
                {topic.breakthroughFindings.map((b, idx) => (
                  <div key={idx} className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <h3 className="text-base font-bold text-slate-900">{b.title}</h3>
                      <span className="text-xs font-mono font-bold text-[#A51C30] bg-rose-100 px-2 py-0.5 rounded">{b.year}</span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">{b.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Methodologies */}
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xs space-y-4">
              <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Observational Methodologies</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {topic.methodologies.map((m, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-2">
                    <div className="text-xs font-bold text-[#A51C30]">{m.title}</div>
                    <p className="text-xs text-slate-600">{m.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Unresolved Questions */}
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xs space-y-4">
              <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Fundamental Research Inquiries</h2>
              <div className="space-y-3">
                {topic.keyQuestions.map((q, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                    <CheckCircle2 className="w-5 h-5 text-[#A51C30] shrink-0 mt-0.5" />
                    <span className="text-sm text-slate-700">{q}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400">Primary Facilities</h3>
              <div className="space-y-2">
                {topic.activeFacilities.map((fac, idx) => (
                  <div key={idx} className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-100 text-xs font-semibold text-slate-800">
                    <Telescope className="w-4 h-4 text-[#A51C30]" />
                    <span>{fac}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <Link
                  href="/datasets#nasa-exoplanet-archive"
                  className="w-full py-2.5 rounded-xl bg-rose-50 text-[#A51C30] font-semibold text-xs flex items-center justify-center gap-2 hover:bg-rose-100 transition"
                >
                  <span>Query NASA Exoplanet Catalog</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
