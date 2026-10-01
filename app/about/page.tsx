import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { Telescope, Globe, Shield, Award, Users, ArrowRight, CheckCircle2 } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "About Harvard University Center for Astrophysics",
  description: "Learn about Harvard University Center for Astrophysics's mission, astrophysics research programs, global observatory partnerships, and open science initiatives.",
};

export default function AboutPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "name": "About Harvard Center for Astrophysics",
    "description": "Information regarding the institute's mission, research charters, and astrophysics consortium.",
    "url": "https://divanshutora.in/about"
  };

  return (
    <div className="py-10 bg-slate-50 min-h-screen">
      <JsonLd schema={jsonLd} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "About" }]} />

        {/* Header */}
        <div className="mb-12 space-y-4 max-w-3xl">
          <div className="flex items-center gap-2 text-[#A51C30] text-xs font-bold uppercase tracking-wider">
            <Telescope className="w-4 h-4" />
            <span>Institutional Charter</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
            About the Harvard Center for Astrophysics
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">
            Founded to advance observational and theoretical astrophysics, the Harvard Center for Astrophysics bridges telemetry from deep space flagships with supercomputer cosmological simulations and open science pipelines.
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="p-8 bg-white rounded-3xl border border-slate-200 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-rose-50 text-[#A51C30] flex items-center justify-center font-bold">
              <Globe className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-bold text-slate-900">Unrestricted Open Data</h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              We believe knowledge of the cosmos belongs to all humanity. All calibrated spectra, light curve fits, and code repositories are published under CC-BY 4.0 and public domain licenses.
            </p>
          </div>

          <div className="p-8 bg-white rounded-3xl border border-slate-200 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
              <Award className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-bold text-slate-900">Rigorous Peer Review</h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Our principal investigators publish in leading peer-reviewed astronomy journals including ApJ, Nature Astronomy, Physical Review D, and Monthly Notices of the Royal Astronomical Society (MNRAS).
            </p>
          </div>

          <div className="p-8 bg-white rounded-3xl border border-slate-200 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-50 text-cyan-600 flex items-center justify-center font-bold">
              <Users className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-bold text-slate-900">Global Consortium</h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Partnering with NASA Goddard, ESA, STScI, Caltech IPAC, and the ESO Paranal Observatory to deliver real-time science telemetry to over 140 research institutions worldwide.
            </p>
          </div>
        </div>

        {/* History & Mission Statement */}
        <div className="bg-white p-8 sm:p-12 rounded-3xl border border-slate-200 shadow-xs space-y-6 mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">Our Scientific Mission</h2>
          <div className="space-y-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
            <p>
              The twenty-first century has ushered in a golden age of astronomy. With the deployment of cryogenic space flagships like JWST and next-generation ground surveys like the Vera C. Rubin Observatory, astronomers now collect terabytes of multi-wavelength data every single night.
            </p>
            <p>
              Harvard Astrophysics was formed to curate, synthesize, and democratize these colossal datasets. By building interactive scientific tooling, machine learning automated transit detection pipelines, and open REST APIs, we empower researchers, university students, and citizen scientists to explore the universe without computational barriers.
            </p>
          </div>

          <div className="pt-4 flex flex-wrap items-center gap-4">
            <Link
              href="/team"
              className="px-5 py-2.5 rounded-xl bg-[#A51C30] hover:bg-[#851626] text-white font-semibold text-xs transition flex items-center gap-2"
            >
              <span>Meet the Scientific Staff</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/contact"
              className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs transition"
            >
              Institutional Collaboration Inquiries
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
