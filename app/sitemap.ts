import { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://divanshutora.in";
  const lastModified = new Date();

  const routes = [
    // Core
    { path: "", priority: 1.0, changeFrequency: "daily" as const },
    { path: "/about", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/team", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/contact", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/api-reference", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/privacy", priority: 0.4, changeFrequency: "yearly" as const },
    { path: "/terms", priority: 0.4, changeFrequency: "yearly" as const },

    // Missions Hub & Pages
    { path: "/missions", priority: 0.95, changeFrequency: "weekly" as const },
    { path: "/missions/artemis", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/missions/james-webb", priority: 0.95, changeFrequency: "weekly" as const },
    { path: "/missions/mars-perseverance", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/missions/europa-clipper", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/missions/voyager", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/missions/roman-space-telescope", priority: 0.85, changeFrequency: "monthly" as const },

    // Research Disciplines
    { path: "/research", priority: 0.95, changeFrequency: "weekly" as const },
    { path: "/research/exoplanets", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/research/black-holes", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/research/dark-matter-energy", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/research/astrobiology", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/research/gravitational-waves", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/research/solar-physics", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/research/quantum-cosmology", priority: 0.9, changeFrequency: "weekly" as const },

    // Facilities & Datasets
    { path: "/observatories", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/datasets", priority: 0.95, changeFrequency: "weekly" as const },

    // Interactive Simulators
    { path: "/interactive/solar-system", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/interactive/spectral-analyzer", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/interactive/exoplanet-hunter", priority: 0.9, changeFrequency: "monthly" as const },

    // Publications & News
    { path: "/papers", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/papers/deep-field-early-galaxies", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/papers/ocean-worlds-biosignatures", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/papers/black-hole-photon-rings", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/news", priority: 0.9, changeFrequency: "daily" as const },
    { path: "/glossary", priority: 0.85, changeFrequency: "monthly" as const },
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
