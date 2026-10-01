import React from "react";
import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export default function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://astronova-research.org"
      },
      ...items.map((it, idx) => ({
        "@type": "ListItem",
        "position": idx + 2,
        "name": it.label,
        ...(it.href ? { "item": `https://astronova-research.org${it.href}` } : {})
      }))
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <nav aria-label="Breadcrumb" className="flex items-center space-x-2 text-xs text-slate-500 mb-6 overflow-x-auto whitespace-nowrap py-1">
        <Link
          href="/"
          className="flex items-center text-slate-500 hover:text-sky-600 transition"
        >
          <Home className="w-3.5 h-3.5 mr-1" />
          <span>Home</span>
        </Link>
        {items.map((item, idx) => (
          <React.Fragment key={idx}>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            {item.href ? (
              <Link
                href={item.href}
                className="text-slate-600 hover:text-sky-600 font-medium transition"
              >
                {item.label}
              </Link>
            ) : (
              <span className="text-slate-900 font-semibold truncate max-w-xs sm:max-w-md">
                {item.label}
              </span>
            )}
          </React.Fragment>
        ))}
      </nav>
    </>
  );
}
