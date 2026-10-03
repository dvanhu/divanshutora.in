# 🌌 Astrophysics — Center for Deep Space Research Platform

An open-access deep space research portal, observational telemetry hub, and astrophysics platform built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, and **Tailwind CSS**.

Featuring **47 statically pre-rendered routes**, interactive astronomical simulators (3D WebGL exoplanet atmospheric models, celestial coordinate maps, Keplerian orbital mechanics, FITS header inspectors, transmission spectrometers), live deep space telemetry feeds, LaTeX mathematical derivations, peer-reviewed preprint archives with one-click BibTeX exports, NASA/ESA open data catalogs, dynamic XML sitemaps, robots.txt, and complete JSON-LD structured schemas.

---

## ✨ Features & Highlights

- ⚡ **Next.js 16 & React 19 with Turbopack**: Blazing-fast static generation across **47 routes** with zero hydration mismatch and optimized dynamic imports.
- 🎨 **Strict Pristine Light Mode Architecture**: Clean, high-contrast academic visual identity (`#f8fafc` background, crisp `#ffffff` cards, `#e2e8f0` borders, `#0f172a` typography, and `#A51C30` Harvard Crimson accents).
- 🛰️ **Live Astronomical Telemetry Suite**: Real-time mock telemetry and space weather index (Solar wind velocity, Kp geomagnetic index, Deep Space Network antenna transponders, and Parker Solar Probe kinematics).
- 🪐 **Interactive Computational Astrophysics Suite**:
  - **Interactive Celestial Sky Map (`/interactive/celestial-map`)**: 2D coordinate chart with constellation boundaries, RA/Dec equatorial grids, spectral magnitude filters, and target reticles.
  - **3D Exoplanet Visualizer (`/interactive/exoplanet-3d`)**: Three.js WebGL procedural planet renderer with atmospheric Rayleigh scattering, orbital inclination controls, and surface texture synthesis.
  - **FITS Header & Transit Fitter (`/interactive/fits-inspector`)**: Interactive FITS metadata keyword inspector and Levenberg-Marquardt photometric transit curve fitting tool.
  - **Mission Timeline & Countdown Hub (`/interactive/mission-timeline`)**: Real-time mission milestone trackers with active T-minus countdown engines for Artemis, Europa Clipper, Roman, and Mars Sample Return.
  - **Astrophysics Computational Suite (`/interactive/calculators`)**: Exoplanet transit depth ($\Delta F/F = (R_p/R_*)^2$), cosmological redshift & lookback time ($z = \lambda_{obs}/\lambda_{emit} - 1$), and Kerr black hole event horizon / ISCO calculators.
  - **Astrophysics Research Quiz & Fellowship Exam (`/interactive/quiz`)**: Multi-discipline conceptual and derivation quiz with instant mathematical explanations and downloadable Fellow Certificates.
  - **Atmospheric Transmission Spectrometer (`/interactive/spectral-analyzer`)**: Real-time molecular absorption line simulations for $H_2O$, $CO_2$, $CH_4$, $O_3$, and $H_\alpha$.
  - **Keplerian Solar System Orbit Lab (`/interactive/solar-system`)**: Live 2D orbital animation, semi-major axis calculation ($P^2 = a^3$), and planetary eccentricity models.
  - **Exoplanet Transit Light Curve Hunter (`/interactive/exoplanet-hunter`)**: Photometric depth ($\Delta F / F$) and volumetric radius calculation.
- 📄 **Academic Preprint Reader & BibTeX Citation Generator**: Complete full-text research papers with KaTeX equations, figure galleries with zoom lightbox, and BibTeX/APA/Chicago citation export.
- 🚀 **Full Deep Space Missions Suite**: Dedicated dossiers for Artemis, James Webb Space Telescope (JWST), Mars 2020 Perseverance, Europa Clipper, Voyager 1 & 2, and Nancy Grace Roman.
- 🔬 **7 Core Research Disciplines**: Exoplanetary Atmospheres, Black Hole Spacetime & Event Horizons, Dark Matter & Energy, Ocean Worlds Astrobiology, Gravitational Waves (LIGO/Virgo), Heliophysics, and Quantum Cosmology.
- 📊 **Open Space Science Datasets**: Pre-built TAP/REST queries for NASA Exoplanet Archive, STScI MAST JWST products, ESA Gaia DR3, GWOSC strain data, and NASA PDS.
- 🔍 **Instant Command Palette (⌘K / Ctrl+K)**: Instant client-side modal search across all missions, research disciplines, datasets, papers, and glossary terms.
- 📱 **Adaptive Multi-Device Navigation**: Sticky top navigation bar, quick-access research mega-dropdowns, mobile slide-out drawer, and bottom thumb-dock for mobile phones and tablets.
- 🌐 **SEO & Schema Optimized**: Auto-generated dynamic `sitemap.xml`, `robots.txt`, OpenGraph cards, Twitter cards, and `schema.org` JSON-LD schemas (`ResearchOrganization`, `ScholarlyArticle`, `CollectionPage`, `SoftwareApplication`, `BreadcrumbList`).

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (version 18.18+ or 20+)
- npm, yarn, pnpm, or bun

### Installation

```bash
# Clone the repository
git clone https://github.com/dvanhu/divanshutora.in.git
cd divanshutora.in

# Install dependencies
npm install

# Run development server with Turbopack
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🛠️ Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts local Next.js development server on `localhost:3000` |
| `npm run build` | Compiles and generates static production build across all 47 routes |
| `npm run start` | Serves the optimized production build locally |
| `npm run lint` | Runs ESLint analysis across all TypeScript and TSX files |

---

## 📁 Project Structure (47 Dedicated Routes)

```text
divanshutora/
├── app/
│   ├── about/                             # About the Center for Astrophysics & Charter
│   ├── api-reference/                     # Space Data REST & GraphQL API Reference
│   ├── contact/                           # Academic Collaboration & Research Inquiries
│   ├── datasets/                          # Open Space Datasets (NASA PDS, MAST, Gaia, GWOSC)
│   ├── glossary/                          # Astrophysics Lexicon & Formulas (A-Z)
│   ├── interactive/
│   │   ├── calculators/                   # Transit Depth, Redshift & Black Hole ISCO Calculators
│   │   ├── celestial-map/                 # 2D Celestial Sky Map & Constellation Visualizer
│   │   ├── exoplanet-3d/                  # 3D Three.js Exoplanet WebGL Visualizer
│   │   ├── exoplanet-hunter/              # Exoplanet Transit Photometry Lab
│   │   ├── fits-inspector/                # FITS Header & Photometric Transit Curve Fitter
│   │   ├── mission-timeline/              # Deep Space Mission Launch & Orbit Countdown Hub
│   │   ├── quiz/                          # Astrophysics Fellowship Quiz & Certificate
│   │   ├── solar-system/                  # Keplerian Solar System Orbit Mechanics
│   │   └── spectral-analyzer/             # Atmospheric Transmission Spectrometer
│   ├── missions/
│   │   ├── artemis/                       # Artemis Crewed Lunar Exploration Program
│   │   ├── europa-clipper/                # Europa Ocean Habitability Campaign
│   │   ├── james-webb/                    # JWST Deep Infrared Space Telescope
│   │   ├── mars-perseverance/             # Mars 2020 & Sample Return Campaign
│   │   ├── roman-space-telescope/         # Nancy Grace Roman 300MP Survey
│   │   ├── voyager/                       # Voyager 1 & 2 Interstellar Journey
│   │   └── page.tsx                       # Deep Space Missions Directory
│   ├── news/                              # Space Research News & APOD Highlights
│   ├── observatories/                     # Global Observatories (ALMA, Keck, VLT, Rubin)
│   ├── papers/
│   │   ├── black-hole-photon-rings/       # Paper: Kerr Black Hole Higher-Order Subrings
│   │   ├── deep-field-early-galaxies/     # Paper: High-Redshift Galaxies at z > 14
│   │   ├── ocean-worlds-biosignatures/    # Paper: Enceladus Ocean Phosphorus Kinetics
│   │   └── page.tsx                       # Publications & Preprints Archive
│   ├── privacy/                           # Data Ethics & Privacy Policy
│   ├── research/
│   │   ├── astrobiology/                  # Astrobiology & Prebiotic Chemistry
│   │   ├── black-holes/                   # Black Holes & Spacetime Singularities
│   │   ├── dark-matter-energy/            # Dark Matter, Dark Energy & CMB
│   │   ├── exoplanets/                    # Exoplanetary Atmospheres & Habitability
│   │   ├── gravitational-waves/           # Gravitational Wave Multi-Messenger Astronomy
│   │   ├── quantum-cosmology/             # Quantum Gravity & Cosmic Inflation
│   │   ├── solar-physics/                 # Solar Physics & Parker Solar Probe
│   │   └── page.tsx                       # Research Disciplines Hub
│   ├── team/                              # Scientific Staff & Principal Investigators
│   ├── terms/                             # Terms of Service & Open Access License (CC-BY 4.0)
│   ├── layout.tsx                         # Root layout with SEO, OpenGraph, Telemetry & Theme
│   ├── page.tsx                           # Portal Hub & Mission Quick Access
│   ├── robots.ts                          # Dynamic robots.txt Generator
│   └── sitemap.ts                         # Dynamic XML sitemap.xml Generator
├── components/                            # Reusable UI Components
│   ├── AstrophysicsCalculators.tsx        # Transit, Redshift & Kerr Metric Solvers
│   ├── AstrophysicsQuiz.tsx               # Interactive 10-Question Fellowship Exam
│   ├── Breadcrumbs.tsx                    # Schema-backed breadcrumb navigation
│   ├── Exoplanet3DVisualizer.tsx          # Three.js WebGL Interactive Exoplanet Canvas
│   ├── FitsHeaderInspector.tsx            # FITS Header & Photometry Light-Curve Fitter
│   ├── Footer.tsx                         # Multi-column scientific directory footer
│   ├── InteractiveCelestialMap.tsx        # 2D Sky Map with RA/Dec Coordinate Grid
│   ├── InteractiveSolarOrbit.tsx          # 2D Canvas orbital mechanics simulator
│   ├── InteractiveSpectralViewer.tsx      # Transmission absorption spectrometer
│   ├── InteractiveTransitSimulator.tsx    # Photometric light curve simulator
│   ├── LiveTelemetryHeader.tsx            # Solar Wind, Kp Index & DSN Telemetry Bar
│   ├── MathFormula.tsx                    # KaTeX LaTeX Equation Renderer
│   ├── MissionCountdownHub.tsx            # Real-time T-minus Mission Countdown Engine
│   ├── Navbar.tsx                         # Responsive navigation with mega-dropdowns & dock
│   ├── PaperPreprintReader.tsx            # Academic PDF reader with figures & BibTeX export
│   └── SearchModal.tsx                    # Global ⌘K search command palette
├── data/                                  # Structured Data & Telemetry Models
│   ├── datasetsData.ts
│   ├── glossaryData.ts
│   ├── missionsData.ts
│   ├── newsData.ts
│   ├── observatoriesData.ts
│   ├── papersData.ts
│   ├── researchData.ts
│   └── teamData.ts
├── public/
│   ├── favicon.svg                        # Vector orbital telescope favicon
│   └── site.webmanifest                   # Web application manifest
├── next.config.ts                         # Remote image domains (NASA, ESA, STScI)
└── package.json                           # Dependencies and scripts
```

---

## 🌐 Complete Route Index (47 Statically Pre-Rendered Pages)

| # | Section | Page URL |
| :-: | :--- | :--- |
| 1 | Portal Homepage & Telemetry Hub | [https://divanshutora.in/](https://divanshutora.in/) |
| 2 | Deep Space Missions Directory | [https://divanshutora.in/missions](https://divanshutora.in/missions) |
| 3 | Artemis Lunar Exploration Program | [https://divanshutora.in/missions/artemis](https://divanshutora.in/missions/artemis) |
| 4 | James Webb Space Telescope (JWST) | [https://divanshutora.in/missions/james-webb](https://divanshutora.in/missions/james-webb) |
| 5 | Mars 2020 Perseverance & Sample Return | [https://divanshutora.in/missions/mars-perseverance](https://divanshutora.in/missions/mars-perseverance) |
| 6 | Europa Clipper Subsurface Ocean Campaign | [https://divanshutora.in/missions/europa-clipper](https://divanshutora.in/missions/europa-clipper) |
| 7 | Voyager 1 & 2 Interstellar Mission | [https://divanshutora.in/missions/voyager](https://divanshutora.in/missions/voyager) |
| 8 | Nancy Grace Roman Space Telescope | [https://divanshutora.in/missions/roman-space-telescope](https://divanshutora.in/missions/roman-space-telescope) |
| 9 | Astrophysics Research Hub | [https://divanshutora.in/research](https://divanshutora.in/research) |
| 10 | Exoplanetary Atmospheres & Habitability | [https://divanshutora.in/research/exoplanets](https://divanshutora.in/research/exoplanets) |
| 11 | Black Hole Physics & Event Horizons | [https://divanshutora.in/research/black-holes](https://divanshutora.in/research/black-holes) |
| 12 | Dark Matter & Dark Energy Cosmology | [https://divanshutora.in/research/dark-matter-energy](https://divanshutora.in/research/dark-matter-energy) |
| 13 | Astrobiology & Ocean Worlds | [https://divanshutora.in/research/astrobiology](https://divanshutora.in/research/astrobiology) |
| 14 | Gravitational Waves (LIGO/Virgo/KAGRA) | [https://divanshutora.in/research/gravitational-waves](https://divanshutora.in/research/gravitational-waves) |
| 15 | Solar Physics & Parker Solar Probe | [https://divanshutora.in/research/solar-physics](https://divanshutora.in/research/solar-physics) |
| 16 | Quantum Cosmology & Inflation | [https://divanshutora.in/research/quantum-cosmology](https://divanshutora.in/research/quantum-cosmology) |
| 17 | Global Observatories Network | [https://divanshutora.in/observatories](https://divanshutora.in/observatories) |
| 18 | Open Space Science Datasets | [https://divanshutora.in/datasets](https://divanshutora.in/datasets) |
| 19 | Interactive Celestial Sky Map | [https://divanshutora.in/interactive/celestial-map](https://divanshutora.in/interactive/celestial-map) |
| 20 | 3D WebGL Exoplanet Visualizer | [https://divanshutora.in/interactive/exoplanet-3d](https://divanshutora.in/interactive/exoplanet-3d) |
| 21 | FITS Header & Transit Curve Fitter | [https://divanshutora.in/interactive/fits-inspector](https://divanshutora.in/interactive/fits-inspector) |
| 22 | Mission Timeline & Countdown Hub | [https://divanshutora.in/interactive/mission-timeline](https://divanshutora.in/interactive/mission-timeline) |
| 23 | Astrophysics Computational Suite | [https://divanshutora.in/interactive/calculators](https://divanshutora.in/interactive/calculators) |
| 24 | Astrophysics Fellowship Quiz | [https://divanshutora.in/interactive/quiz](https://divanshutora.in/interactive/quiz) |
| 25 | Solar System Orbit Mechanics Lab | [https://divanshutora.in/interactive/solar-system](https://divanshutora.in/interactive/solar-system) |
| 26 | Atmospheric Transmission Spectrometer | [https://divanshutora.in/interactive/spectral-analyzer](https://divanshutora.in/interactive/spectral-analyzer) |
| 27 | Exoplanet Transit Light Curve Hunter | [https://divanshutora.in/interactive/exoplanet-hunter](https://divanshutora.in/interactive/exoplanet-hunter) |
| 28 | Research Publications & Preprints | [https://divanshutora.in/papers](https://divanshutora.in/papers) |
| 29 | Paper: High-Redshift Galaxies ($z > 14$) | [https://divanshutora.in/papers/deep-field-early-galaxies](https://divanshutora.in/papers/deep-field-early-galaxies) |
| 30 | Paper: Enceladus Ocean Phosphorus | [https://divanshutora.in/papers/ocean-worlds-biosignatures](https://divanshutora.in/papers/ocean-worlds-biosignatures) |
| 31 | Paper: Black Hole Photon Subrings | [https://divanshutora.in/papers/black-hole-photon-rings](https://divanshutora.in/papers/black-hole-photon-rings) |
| 32 | Space Research News & APOD | [https://divanshutora.in/news](https://divanshutora.in/news) |
| 33 | Astrophysics Lexicon & Glossary (A-Z) | [https://divanshutora.in/glossary](https://divanshutora.in/glossary) |
| 34 | About the Center for Astrophysics | [https://divanshutora.in/about](https://divanshutora.in/about) |
| 35 | Principal Investigators & Scientific Staff | [https://divanshutora.in/team](https://divanshutora.in/team) |
| 36 | Space Data REST API Reference | [https://divanshutora.in/api-reference](https://divanshutora.in/api-reference) |
| 37 | Research Collaboration & Inquiries | [https://divanshutora.in/contact](https://divanshutora.in/contact) |
| 38 | Privacy Policy & Data Ethics | [https://divanshutora.in/privacy](https://divanshutora.in/privacy) |
| 39 | Terms of Service & CC-BY 4.0 License | [https://divanshutora.in/terms](https://divanshutora.in/terms) |

---

## ⚙️ Backend, Crawlers, SEO & LLM Endpoints

| Resource | URL | Purpose |
| :--- | :--- | :--- |
| Dynamic XML Sitemap | [https://divanshutora.in/sitemap.xml](https://divanshutora.in/sitemap.xml) | Dynamic indexing of all 47 routes with priority and change frequencies |
| Robots Directives | [https://divanshutora.in/robots.txt](https://divanshutora.in/robots.txt) | Search engine crawling directives and AI bot permissions |
| LLM Machine-Readable Index | [https://divanshutora.in/llms.txt](https://divanshutora.in/llms.txt) | Standardized markdown index for AI & LLM crawlers |
| Web Application Manifest | [https://divanshutora.in/site.webmanifest](https://divanshutora.in/site.webmanifest) | PWA configuration with responsive icons and theme |
| High-Def Vector Favicon | [https://divanshutora.in/favicon.svg](https://divanshutora.in/favicon.svg) | High-definition scalable vector icon |

---

## 🚢 Deployment

The application is statically optimized and configured for instant zero-config deployment on [Vercel](https://vercel.com/):

```bash
# Push directly to GitHub and deploy with Vercel CLI
npx vercel
```

---

## 📄 License & Attribution

All computational tools and original research syntheses are open-source under the [MIT License](LICENSE) and [Creative Commons Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/) (CC-BY 4.0). Astronomical imagery and observational telemetry are public domain under NASA and ESA Open Science guidelines.
