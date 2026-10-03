# 🏗️ Architecture & Technology Stack

This document outlines the software engineering principles, directory structure, module boundaries, and execution pipeline of the Center for Deep Space Research platform.

---

## 🛠️ Technology Stack Breakdown

| Layer | Technology | Version | Purpose |
| :--- | :--- | :--- | :--- |
| **Framework** | Next.js (App Router) | 16.3.8 | File-system routing, Server & Client Components, Turbopack builder |
| **UI Library** | React | 19.x | Component lifecycle, hooks, and DOM diffing |
| **Language** | TypeScript | 5.x | Strict type safety, interface contracts, and static analysis |
| **Styling** | Tailwind CSS | 3.4.x | Utility-first CSS, responsive layout breakpoints, and design tokens |
| **3D Rendering** | Three.js | 0.180.x | WebGL procedural planetary mesh generation and lighting shaders |
| **Mathematical Typesetting** | KaTeX | 0.16.x | Fast LaTeX math equation rendering in preprints and calculators |
| **Iconography** | Lucide React | Latest | Crisp, scalable vector icons across all UI modules |
| **Motion & Micro-interactions** | CSS3 Transitions | Native | High-performance hardware-accelerated animations |

---

## 🏛️ System Architecture Diagram

```
+-----------------------------------------------------------------------------------+
|                                 Next.js 16 (App Router)                           |
+-----------------------------------------------------------------------------------+
|                                                                                   |
|  [ app/layout.tsx ]                                                               |
|    ├── LiveTelemetryHeader.tsx (Live Solar Wind / Kp / DSN Telemetry Stream)      |
|    ├── Navbar.tsx (Responsive Header + Search Modal + Mobile Thumb-Dock)          |
|    ├── Page Content (47 Statically Pre-Rendered Routes)                           |
|    │     ├── Static Editorial Pages (app/about, app/news, app/research/*)         |
|    │     ├── Deep Space Missions (app/missions/*)                                 |
|    │     ├── Academic Publications & Reader (app/papers/*)                        |
|    │     └── Interactive Simulators (app/interactive/*)                           |
|    │           ├── Exoplanet3DVisualizer.tsx (Three.js WebGL Engine)              |
|    │           ├── InteractiveCelestialMap.tsx (HTML5 Canvas 2D Sky Chart)        |
|    │           ├── FitsHeaderInspector.tsx (Photometric Curve Fitting)            |
|    │           ├── InteractiveSolarOrbit.tsx (Keplerian Orbit Solver)             |
|    │           ├── InteractiveSpectralViewer.tsx (Transmission Spectrometer)      |
|    │           ├── MissionCountdownHub.tsx (T-Minus Countdown Engine)             |
|    │           └── AstrophysicsCalculators.tsx (Transit, Redshift, Kerr ISCO)     |
|    ├── Footer.tsx (Scientific Directory & Copyright)                              |
|    └── JsonLd.tsx (Dynamic Schema.org Metadata Injection)                         |
|                                                                                   |
+-----------------------------------------------------------------------------------+
|  [ Data Layer ] -> data/papersData.ts, data/missionsData.ts, data/datasetsData.ts |
+-----------------------------------------------------------------------------------+
```

---

## 📦 Client vs. Server Component Partitioning

To ensure optimal performance and lightning-fast Time to First Byte (TTFB):

1. **Server Components (`page.tsx`, `layout.tsx`)**:
   - Deliver pre-rendered HTML containing academic text, metadata, OpenGraph tags, and JSON-LD schemas.
   - Zero client-side JavaScript execution overhead for pure editorial routes.

2. **Client Components (`'use client'`)**:
   - Used specifically where client interactivity, state persistence, WebGL context, or Canvas rendering is required.
   - Examples: [`components/InteractiveCelestialMap.tsx`](file:///c:/Users/miste/divanshutora/components/InteractiveCelestialMap.tsx), [`components/Exoplanet3DVisualizer.tsx`](file:///c:/Users/miste/divanshutora/components/Exoplanet3DVisualizer.tsx), [`components/FitsHeaderInspector.tsx`](file:///c:/Users/miste/divanshutora/components/FitsHeaderInspector.tsx), [`components/SearchModal.tsx`](file:///c:/Users/miste/divanshutora/components/SearchModal.tsx), and [`components/Navbar.tsx`](file:///c:/Users/miste/divanshutora/components/Navbar.tsx).
   - Dynamic imports with `{ ssr: false }` are utilized where browser-only APIs (`window`, `document`, WebGL context) are mandatory to prevent hydration mismatches during static generation.

---

## ⚙️ Build Optimization Strategy

During static generation (`npm run build`):
- Next.js Turbopack pre-renders all 47 routes into static HTML and JSON bundles.
- Web workers concurrently execute static page generation in ~2 seconds.
- Output files are generated with hash-based caching headers, delivering instant loading via CDN edge caching.
