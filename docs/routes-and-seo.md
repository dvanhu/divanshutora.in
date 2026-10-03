# 🌐 Route Index & SEO Architecture

The platform pre-renders **47 dedicated static routes** at build time and automatically injects comprehensive `schema.org` structured data, OpenGraph cards, Twitter cards, XML sitemaps, and robots directives.

---

## 🗺️ Complete Route Classification

### 1. Core & Portal Hub
- `/`: Homepage, Hero, Live Missions Quick-Access, Featured Discoveries, APOD Banner.
- `/about`: Institutional charter, research mission, facilities overview.
- `/team`: Scientific leadership, Principal Investigators, Postdoctoral Fellows.
- `/news`: Space science news bulletins, press releases, APOD digest.
- `/observatories`: Global ground and space observatory network (ALMA, VLT, Keck, Rubin).
- `/contact`: Collaboration inquiries, research grants, visiting fellowship portal.
- `/privacy`: Academic data ethics, telemetry privacy standards.
- `/terms`: Open Access License (Creative Commons Attribution 4.0 International).

### 2. Deep Space Missions (`/missions/*`)
- `/missions`: Missions directory with status filters (Active, En Route, Operational).
- `/missions/artemis`: Artemis Crewed Lunar & Deep Space Exploration Program.
- `/missions/james-webb`: JWST Deep Infrared Space Observatory.
- `/missions/mars-perseverance`: Mars 2020 Jezero Crater & Sample Return Campaign.
- `/missions/europa-clipper`: Europa Habitability & Subsurface Ocean Radar Mission.
- `/missions/voyager`: Voyager 1 & 2 Interstellar Heliopause Journey.
- `/missions/roman-space-telescope`: Nancy Grace Roman 300MP Wide-Field Infrared Survey.

### 3. Research Divisions (`/research/*`)
- `/research`: Academic research overview and faculty publications.
- `/research/exoplanets`: Exoplanetary Atmospheres, Transmission Spectroscopy & Habitability.
- `/research/black-holes`: Kerr Spacetime, Event Horizons & Relativistic Jets.
- `/research/dark-matter-energy`: $\Lambda\text{CDM}$ Cosmology, Weak Lensing & Cosmic Microwave Background.
- `/research/astrobiology`: Prebiotic Synthesis, Ocean Plumes & Biosignature Kinetics.
- `/research/gravitational-waves`: Multi-Messenger Astronomy, Binary Neutron Star Mergers.
- `/research/solar-physics`: Parker Solar Probe Coronal Heating & Solar Wind Acceleration.
- `/research/quantum-cosmology`: Primordial Inflation, Quantum Gravity & String Cosmologies.

### 4. Interactive Astrophysics Suite (`/interactive/*`)
- `/interactive/celestial-map`: 2D Celestial Sky Map with RA/Dec grids and spectral filtering.
- `/interactive/exoplanet-3d`: 3D Three.js WebGL procedural exoplanet visualizer.
- `/interactive/fits-inspector`: FITS Header keyword inspector and light curve fitter.
- `/interactive/mission-timeline`: Active T-minus countdown hub for exploratory missions.
- `/interactive/calculators`: Transit depth, Cosmological redshift, and Kerr ISCO calculators.
- `/interactive/quiz`: 10-question astrophysics fellowship exam with certificate generator.
- `/interactive/spectral-analyzer`: Atmospheric molecular transmission absorption spectrometer.
- `/interactive/solar-system`: Keplerian 2D orbital mechanics and eccentricity simulator.
- `/interactive/exoplanet-hunter`: Photometric transit depth and radius solver.

### 5. Research Papers & Preprints (`/papers/*`)
- `/papers`: Peer-reviewed preprint index with citation metrics and BibTeX exports.
- `/papers/black-hole-photon-rings`: Manuscript on Kerr photon subrings and EHT observations.
- `/papers/deep-field-early-galaxies`: Manuscript on JWST NIRSpec high-redshift $z > 14$ galaxies.
- `/papers/ocean-worlds-biosignatures`: Manuscript on Enceladus phosphorus kinetics.

### 6. Data, APIs & Lexicons
- `/datasets`: Public NASA/ESA Open Science TAP/ADQL query endpoints.
- `/api-reference`: Space Data REST & GraphQL API specifications with interactive curl snippets.
- `/glossary`: Comprehensive A-to-Z astrophysics dictionary with formulas.

---

## 🔍 SEO & Machine-Readable Endpoints

| Endpoint | Generator File | Description |
| :--- | :--- | :--- |
| `/sitemap.xml` | [`app/sitemap.ts`](file:///c:/Users/miste/divanshutora/app/sitemap.ts) | Dynamic XML sitemap listing all 47 routes with priority rankings and `daily` change frequency. |
| `/robots.txt` | [`app/robots.ts`](file:///c:/Users/miste/divanshutora/app/robots.ts) | Allows standard search crawlers (Googlebot, Bingbot) while pointing to `/sitemap.xml`. |
| `/llms.txt` | `public/llms.txt` | Standardized markdown index optimized for LLM indexing and AI research agents. |
| Schema.org JSON-LD | [`components/JsonLd.tsx`](file:///c:/Users/miste/divanshutora/components/JsonLd.tsx) | Generates `ResearchOrganization`, `ScholarlyArticle`, `SoftwareApplication`, and `BreadcrumbList` schemas. |
