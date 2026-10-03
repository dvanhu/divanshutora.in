import React from "react";
import type { Metadata } from "next";
import AstrophysicsQuiz from "@/components/AstrophysicsQuiz";
import Breadcrumbs from "@/components/Breadcrumbs";
import { Award } from "lucide-react";

export const metadata: Metadata = {
  title: "Astrophysics Research Fellow Certification Challenge",
  description: "Test your mastery of exoplanet spectroscopy, Kerr black hole metrics, and cosmological lookback calculations with instant mathematical explanations and a generated certificate.",
};

export default function QuizPage() {
  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <Breadcrumbs
          items={[
            { label: "Interactive Tools", href: "/interactive/calculators" },
            { label: "Astrophysics Certification Challenge", href: "/interactive/quiz" },
          ]}
        />

        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-xs font-mono font-bold text-[#A51C30] uppercase">
            <Award className="w-3.5 h-3.5" />
            <span>Interactive Peer-Review Knowledge Check</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            Astrophysics Certification Challenge
          </h1>
          <p className="text-slate-600 max-w-2xl text-base sm:text-lg">
            Evaluate your knowledge across observational astrophysics, relativistic spacetime physics, and planetary habitability to earn a verifiable digital certificate.
          </p>
        </div>

        <AstrophysicsQuiz />
      </div>
    </div>
  );
}
