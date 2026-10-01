# 🌌 Harvard Astrophysics — Center for Deep Space Research Platform

An open-access deep space research portal and astrophysics platform built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, and modern **Tailwind CSS**.

Featuring **33+ fully articulated static routes**, interactive astronomical simulators (spectrometers, Keplerian orbital mechanics, and transit light curve estimators), deep space mission telemetry dossiers, peer-reviewed paper archives with BibTeX citation generation, public NASA/ESA open data catalogs, dynamic XML sitemaps, robots.txt, and complete JSON-LD structured schemas.

---

## ✨ Features & Highlights

- ⚡ **Next.js 16 & React 19 with Turbopack**: Ultra-fast static pre-rendering across 38+ pages and routes.
- 🎨 **Editorial Light-First Scientific Aesthetics**: Crisp off-white palettes (`#FAFCFF`), cosmic glassmorphism, subtle coordinate gridlines, and clean typography.
- 🔭 **Public NASA & ESA Data Integration**: High-resolution imagery from NASA public CDN archives, APOD curations, STScI MAST catalogs, and JPL telemetry streams.
- 🪐 **Interactive Computational Astrophysics Simulators**:
  - **Atmospheric Transmission Spectrometer**: Real-time molecular absorption line simulations for $H_2O$, $CO_2$, $CH_4$, $O_3$, and $H_\alpha$.
  - **Keplerian Solar System Orbit Lab**: Live 2D orbital animation, semi-major axis calculation ($P^2 = a^3$), and planetary eccentricity models.
  - **Exoplanet Transit Light Curve Hunter**: Photometric depth ($\Delta F / F$) and volumetric radius calculation.
- 🚀 **Full Deep Space Missions Suite**: Dedicated dossiers for Artemis, James Webb Space Telescope (JWST), Mars 2020 Perseverance, Europa Clipper, Voyager 1 & 2, and Nancy Grace Roman.
- 🔬 **7 Core Research Disciplines**: Exoplanetary Atmospheres, Black Hole Spacetime & Event Horizons, Dark Matter & Energy, Ocean Worlds Astrobiology, Gravitational Waves (LIGO/Virgo), Heliophysics, and Quantum Cosmology.
- 📊 **Open Space Science Datasets**: Pre-built TAP/REST queries for NASA Exoplanet Archive, STScI MAST JWST products, ESA Gaia DR3, GWOSC strain data, and NASA PDS.
- 📄 **Peer-Reviewed Publications Archive**: Full interactive research papers with figures, abstract reductions, and one-click BibTeX citations.
- 🔍 **Instant Command Palette (⌘K / Ctrl+K)**: Instant client-side modal search across all missions, research disciplines, datasets, papers, and glossary terms.
- 🌐 **SEO & Schema Optimized**: Auto-generated dynamic `sitemap.xml`, `robots.txt`, OpenGraph cards, Twitter cards, and `schema.org` JSON-LD schemas (`ResearchOrganization`, `ScholarlyArticle`, `CollectionPage`, `SoftwareApplication`, `BreadcrumbList`).

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (version 18.18+ or 20+)
- npm, yarn, pnpm, or bun

### Installation

```bash
# Clone or navigate to directory
cd divanshutora

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🛠️ Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts development server on `localhost:3000` |
| `npm run build` | Compiles and generates optimized static production build (38 routes) |
| `npm run start` | Serves the optimized production build locally |
| `npm run lint` | Runs ESLint analysis across all TypeScript and TSX files |

---

## 📁 Project Structure (33+ Dedicated Pages)

```text
divanshutora/
├── app/
│   ├── about/                             # About the Harvard Center for Astrophysics & Charter
│   ├── api-reference/                     # Space Data REST & GraphQL API Reference
│   ├── contact/                           # Academic Collaboration & Research Contact
│   ├── datasets/                          # Open Space Datasets (NASA PDS, MAST, Gaia, GWOSC)
│   ├── glossary/                          # Astrophysics Lexicon & Formulas (A-Z)
│   ├── interactive/
│   │   ├── exoplanet-hunter/              # Exoplanet Transit Photometry Lab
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
│   ├── layout.tsx                         # Root layout with SEO, OpenGraph & Theme
│   ├── page.tsx                           # Harvard Astrophysics Portal Hub & Live Telemetry
│   ├── robots.ts                          # Dynamic robots.txt Generator
│   └── sitemap.ts                         # Dynamic XML sitemap.xml Generator
├── components/                            # Reusable UI Components
│   ├── Breadcrumbs.tsx                    # Schema-backed breadcrumb navigation
│   ├── Footer.tsx                         # Multi-column scientific directory footer
│   ├── InteractiveSolarOrbit.tsx          # 2D Canvas orbital mechanics simulator
│   ├── InteractiveSpectralViewer.tsx      # Transmission absorption spectrometer
│   ├── InteractiveTransitSimulator.tsx    # Photometric light curve simulator
│   ├── JsonLd.tsx                         # Structured schema.org JSON-LD component
│   ├── Navbar.tsx                         # Responsive navigation with mega-dropdowns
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
│   ├── favicon.svg                        # Orbital telescope vector favicon
│   └── site.webmanifest                   # Web application manifest
├── next.config.ts                         # Remote image domains (NASA, ESA, STScI)
└── package.json                           # Dependencies and scripts
```

---

## 🌐 Frontend Research & Mission Pages (https://divanshutora.in)

| # | Section | Page URL |
| :-: | :--- | :--- |
| 1 | Homepage & Live Telemetry Hub | [https://divanshutora.in/](https://divanshutora.in/) |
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
| 19 | Solar System Orbit Mechanics Lab | [https://divanshutora.in/interactive/solar-system](https://divanshutora.in/interactive/solar-system) |
| 20 | Atmospheric Transmission Spectrometer | [https://divanshutora.in/interactive/spectral-analyzer](https://divanshutora.in/interactive/spectral-analyzer) |
| 21 | Exoplanet Transit Light Curve Hunter | [https://divanshutora.in/interactive/exoplanet-hunter](https://divanshutora.in/interactive/exoplanet-hunter) |
| 22 | Research Publications & Preprints | [https://divanshutora.in/papers](https://divanshutora.in/papers) |
| 23 | Paper: High-Redshift Galaxies ($z > 14$) | [https://divanshutora.in/papers/deep-field-early-galaxies](https://divanshutora.in/papers/deep-field-early-galaxies) |
| 24 | Paper: Enceladus Ocean Phosphorus | [https://divanshutora.in/papers/ocean-worlds-biosignatures](https://divanshutora.in/papers/ocean-worlds-biosignatures) |
| 25 | Paper: Black Hole Photon Subrings | [https://divanshutora.in/papers/black-hole-photon-rings](https://divanshutora.in/papers/black-hole-photon-rings) |
| 26 | Space Research News & APOD | [https://divanshutora.in/news](https://divanshutora.in/news) |
| 27 | Astrophysics Lexicon & Glossary (A-Z) | [https://divanshutora.in/glossary](https://divanshutora.in/glossary) |
| 28 | About Harvard Astrophysics | [https://divanshutora.in/about](https://divanshutora.in/about) |
| 29 | Principal Investigators & Staff | [https://divanshutora.in/team](https://divanshutora.in/team) |
| 30 | Space Data REST API Reference | [https://divanshutora.in/api-reference](https://divanshutora.in/api-reference) |
| 31 | Research Collaboration & Inquiries | [https://divanshutora.in/contact](https://divanshutora.in/contact) |
| 32 | Privacy Policy & Data Ethics | [https://divanshutora.in/privacy](https://divanshutora.in/privacy) |
| 33 | Terms of Service & CC-BY 4.0 License | [https://divanshutora.in/terms](https://divanshutora.in/terms) |

---

## ⚙️ Backend, Crawlers, SEO & LLM Endpoints

| Resource | URL | Purpose |
| :--- | :--- | :--- |
| Dynamic XML Sitemap | [https://divanshutora.in/sitemap.xml](https://divanshutora.in/sitemap.xml) | Dynamic indexing of all 33+ pages with priority and change frequencies |
| Robots Directives | [https://divanshutora.in/robots.txt](https://divanshutora.in/robots.txt) | Search engine crawling directives and AI bot permissions |
| LLM Machine-Readable Index | [https://divanshutora.in/llms.txt](https://divanshutora.in/llms.txt) | Standardized markdown index for AI & LLM crawlers |
| Web Application Manifest | [https://divanshutora.in/site.webmanifest](https://divanshutora.in/site.webmanifest) | PWA configuration with Harvard branding |
| Harvard Crest SVG Favicon | [https://divanshutora.in/favicon.svg](https://divanshutora.in/favicon.svg) | High-definition vector favicon |

---

## 🚢 Deployment

The application is fully pre-rendered and ready for deployment on [Vercel](https://vercel.com/):

```bash
# Push to GitHub and deploy with Vercel CLI
npx vercel
```

---

## 📄 License & Attribution

All computational tools and original research syntheses are open-source under the [MIT License](LICENSE) and [Creative Commons Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/) (CC-BY 4.0). Astronomical imagery and observational telemetry are public domain under NASA and ESA Open Science guidelines.
