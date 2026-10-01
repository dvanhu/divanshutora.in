import React from "react";
import { Metadata } from "next";
import { FileText, Award } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Terms of Service & Open Access Citation Guidelines | Harvard Astrophysics",
  description: "Harvard University Center for Astrophysics terms of service, Creative Commons CC-BY 4.0 open access license guidelines, and academic citation formats.",
};

export default function TermsPage() {
  return (
    <div className="py-10 bg-slate-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Terms of Service" }]} />

        <div className="bg-white p-8 sm:p-12 rounded-3xl border border-slate-200 shadow-xs space-y-6">
          <div className="flex items-center gap-2 text-[#A51C30] text-xs font-bold uppercase tracking-wider">
            <FileText className="w-4 h-4" />
            <span>Academic Guidelines</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Terms of Service & Citation Guidelines
          </h1>

          <div className="text-xs font-mono text-slate-400 pb-4 border-b border-slate-100">
            Effective Date: January 1, 2026 • Version 2.8
          </div>

          <div className="space-y-6 text-xs sm:text-sm text-slate-600 leading-relaxed">
            <section className="space-y-2">
              <h2 className="text-base font-bold text-slate-900">1. Creative Commons Open Access (CC-BY 4.0)</h2>
              <p>
                Unless explicitly noted otherwise, all original text, theoretical derivations, reduced spectrum plots, and educational simulators produced by the Harvard Center for Astrophysics are licensed under the Creative Commons Attribution 4.0 International License (CC-BY 4.0). You are free to share and adapt the material for any purpose, including commercial projects, provided appropriate credit is given.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-bold text-slate-900">2. Academic Citation Format</h2>
              <p>
                When referencing datasets, reductions, or tools from this portal in scientific literature or academic papers, please utilize the following standardized citation format:
              </p>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 font-mono text-xs text-slate-800 space-y-1">
                <div className="font-bold">Harvard Center for Astrophysics Consortium (2026).</div>
                <div>Harvard Deep Space Research Portal &amp; Ephemeris Infrastructure.</div>
                <div className="text-[#A51C30]">https://divanshutora.in • DOI: 10.3847/harvard-cfa.2026.01</div>
              </div>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-bold text-slate-900">3. API Usage Fair Use Policy</h2>
              <p>
                Access to our REST and GraphQL APIs is provided free of charge. Users are requested to respect the default rate limit of 10,000 requests/hour and cache static ephemeris queries where appropriate. Automated scraping that degrades server availability for the research community may result in temporary IP throttling.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
