import React from "react";
import type { Metadata } from "next";
import FitsHeaderInspector from "@/components/FitsHeaderInspector";
import Breadcrumbs from "@/components/Breadcrumbs";
import { FileCode, Database } from "lucide-react";

export const metadata: Metadata = {
  title: "FITS Header Inspector & Light-Curve Fitter",
  description: "Inspect authentic FITS headers from JWST and Kepler telescopes, and fit limb-darkened Mandel-Agol photometric transit curves in real time.",
};

export default function FitsInspectorPage() {
  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <Breadcrumbs
          items={[
            { label: "Interactive Tools", href: "/interactive/calculators" },
            { label: "FITS Header Inspector", href: "/interactive/fits-inspector" },
          ]}
        />

        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-xs font-mono font-bold text-[#A51C30] uppercase">
            <FileCode className="w-3.5 h-3.5" />
            <span>Astronomical Data Science Tool</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            FITS Header &amp; Photometric Transit Fitter
          </h1>
          <p className="text-slate-600 max-w-3xl text-base sm:text-lg">
            Directly examine standard Flexible Image Transport System (FITS) headers and test numerical limb-darkening models against synthetic noisy exoplanet transits.
          </p>
        </div>

        <FitsHeaderInspector />
      </div>
    </div>
  );
}
