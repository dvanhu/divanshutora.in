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

## 🚢 Deployment

The application is fully pre-rendered and ready for deployment on [Vercel](https://vercel.com/):

```bash
# Push to GitHub and deploy with Vercel CLI
npx vercel
```

---

## 📄 License & Attribution

All computational tools and original research syntheses are open-source under the [MIT License](LICENSE) and [Creative Commons Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/) (CC-BY 4.0). Astronomical imagery and observational telemetry are public domain under NASA and ESA Open Science guidelines.
