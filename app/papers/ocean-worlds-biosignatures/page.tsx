import React from "react";
import { Metadata } from "next";
import { papersData } from "@/data/papersData";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import PaperPreprintReader from "@/components/PaperPreprintReader";

const paper = papersData.find((p) => p.slug === "ocean-worlds-biosignatures")!;

export const metadata: Metadata = {
  title: `${paper.title} | Research Publication`,
  description: paper.abstract,
};

export default function OceanWorldsBiosignaturesPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ScholarlyArticle",
    "headline": paper.title,
    "description": paper.abstract,
    "image": paper.heroImage,
    "author": paper.authors.map((a) => ({ "@type": "Person", "name": a })),
    "publisher": { "@type": "Organization", "name": "Center for Astrophysics & Deep Space Research" },
    "datePublished": paper.publishedDate,
    "identifier": paper.doi
  };

  return (
    <div className="py-10 bg-slate-50 min-h-screen">
      <JsonLd schema={jsonLd} />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <Breadcrumbs
          items={[
            { label: "Publications & Papers", href: "/papers" },
            { label: paper.shortTitle || paper.title, href: `/papers/${paper.slug}` },
          ]}
        />

        {/* Paper Reader Engine */}
        <PaperPreprintReader paper={paper} />
      </div>
    </div>
  );
}
