import React from "react";
import SafeImage from "@/components/SafeImage";
import Link from "next/link";
import { Metadata } from "next";
import { Users, Award, BookOpen, ArrowRight } from "lucide-react";
import { teamData } from "@/data/teamData";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Scientific Staff & Principal Investigators | Harvard Astrophysics",
  description: "Meet the astrophysicists, cosmologists, and aerospace researchers leading observational and theoretical campaigns at Harvard Center for Astrophysics.",
};

export default function TeamPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "Harvard Astrophysics Scientific Staff & Principal Investigators",
    "description": "Directory of lead researchers, astrophysicists, and cosmologists.",
    "url": "https://divanshutora.in/team"
  };

  return (
    <div className="py-10 bg-slate-50 min-h-screen">
      <JsonLd schema={jsonLd} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Scientific Staff" }]} />

        {/* Header */}
        <div className="mb-12 space-y-4 max-w-3xl">
          <div className="flex items-center gap-2 text-[#A51C30] text-xs font-bold uppercase tracking-wider">
            <Users className="w-4 h-4" />
            <span>Faculty & Research Fellows</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
            Principal Investigators
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">
            Our researchers lead multi-national observational programs across the James Webb Space Telescope, Event Horizon Telescope, and the Europa Clipper Science Team.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {teamData.map((member, idx) => (
            <div
              key={idx}
              className="p-6 sm:p-8 bg-white rounded-3xl border border-slate-200 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col sm:flex-row gap-6 items-start"
            >
              <div className="relative w-28 h-28 sm:w-36 sm:h-36 rounded-2xl overflow-hidden bg-slate-100 shrink-0 border border-slate-100 shadow-sm">
                <SafeImage
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 112px, 144px"
                />
              </div>

              <div className="space-y-3 flex-1">
                <div>
                  <h2 className="text-xl font-bold text-slate-900">{member.name}</h2>
                  <div className="text-xs font-semibold text-[#A51C30]">{member.role}</div>
                  <div className="text-[11px] text-slate-500 font-mono mt-0.5">{member.discipline}</div>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">
                  {member.bio}
                </p>

                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 text-[11px] text-slate-600 space-y-1">
                  <div className="font-semibold text-slate-800">
                    <span className="text-[#A51C30]">Research Highlight: </span>
                    {member.highlight}
                  </div>
                  <div className="text-slate-400 font-mono">
                    Published Treatises: {member.publicationsCount}+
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
