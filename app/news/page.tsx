import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { Sparkles, Calendar, Tag, ArrowRight } from "lucide-react";
import { newsData } from "@/data/newsData";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Space Research News & Astronomy Picture of the Day (APOD)",
  description: "Read the latest deep space research dispatches, JWST discoveries, Mars rover samples, and observatory commissioning updates.",
};

export default function NewsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "Harvard Astrophysics Space Research News & APOD Dispatches",
    "description": "Daily astrophysical news, press releases, and curated APOD highlights.",
    "url": "https://divanshutora.in/news"
  };

  return (
    <div className="py-10 bg-slate-50 min-h-screen">
      <JsonLd schema={jsonLd} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Research News & APOD" }]} />

        {/* Header */}
        <div className="mb-12 space-y-4 max-w-3xl">
          <div className="flex items-center gap-2 text-[#A51C30] text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-4 h-4" />
            <span>Cosmic Dispatches</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
            Research News & APOD
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">
            Stay up to date with breakthrough announcements from space agencies, peer-reviewed scientific releases, and astronomical imagery.
          </p>
        </div>

        {/* Featured APOD Article Banner */}
        <div className="relative rounded-3xl overflow-hidden bg-slate-950 text-white shadow-2xl mb-12 border border-slate-800">
          <div className="relative h-96 w-full">
            <Image
              src={newsData[0].image}
              alt={newsData[0].title}
              fill
              className="object-cover opacity-80"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"></div>

            <div className="absolute top-6 left-6 flex items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-bold font-mono bg-[#A51C30]/90 text-white backdrop-blur-xs">
                FEATURED DISPATCH
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-mono bg-white/20 text-white backdrop-blur-xs">
                {newsData[0].date}
              </span>
            </div>

            <div className="absolute bottom-8 left-8 right-8 space-y-2">
              <h2 className="text-2xl sm:text-4xl font-black tracking-tight">{newsData[0].title}</h2>
              <p className="text-xs sm:text-sm text-sky-200 max-w-3xl leading-relaxed">
                {newsData[0].content}
              </p>
            </div>
          </div>
        </div>

        {/* News Stream Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {newsData.slice(1).map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="relative h-48 w-full overflow-hidden bg-slate-950">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute top-3 left-3 px-2 py-0.5 rounded text-[10px] font-bold font-mono bg-white/95 text-slate-900 shadow-sm">
                    {item.category}
                  </div>
                </div>

                <div className="p-6 space-y-3">
                  <div className="flex items-center gap-1.5 text-[11px] font-mono text-slate-400">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{item.date}</span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 group-hover:text-[#A51C30] transition">
                    {item.title}
                  </h3>

                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                    {item.content}
                  </p>

                  <div className="flex flex-wrap gap-1 pt-2">
                    {item.tags.map((tag, idx) => (
                      <span key={idx} className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
