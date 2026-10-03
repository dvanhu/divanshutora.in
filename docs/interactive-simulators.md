# 🪐 Interactive Astrophysics Engines

The platform includes a suite of computational astronomy and astrophysics interactive engines. Each tool is built with client-side mathematical solvers and graphics acceleration.

---

## 🗺️ 1. Interactive Celestial Sky Map (`/interactive/celestial-map`)

- **Component**: [`components/InteractiveCelestialMap.tsx`](file:///c:/Users/miste/divanshutora/components/InteractiveCelestialMap.tsx)
- **Technology**: HTML5 Canvas 2D, mathematical coordinate transformations.
- **Features**:
  - **Equatorial Coordinate System**: Displays Right Ascension (RA: $0\text{h}$ to $24\text{h}$) and Declination ($\text{Dec}: -90^\circ$ to $+90^\circ$).
  - **Observatory Chart Style**: `#f8fafc` canvas background, `#cbd5e1` meridian gridlines, `#0f172a` star markers sized by apparent magnitude.
  - **Interactive Reticle**: Displays celestial catalog identifiers, spectral classes (O, B, A, F, G, K, M), and Bayer designations on cursor hover or click.
  - **Constellation Boundary Overlays**: Real-time vector lines connecting primary asterisms (Ursa Major, Orion, Cassiopeia, Cygnus, Taurus).

---

## 🌐 2. 3D WebGL Exoplanet Visualizer (`/interactive/exoplanet-3d`)

- **Component**: [`components/Exoplanet3DVisualizer.tsx`](file:///c:/Users/miste/divanshutora/components/Exoplanet3DVisualizer.tsx)
- **Technology**: Three.js WebGL Renderer, procedural sphere geometry, directional lighting shaders.
- **Features**:
  - **Procedural Planetary Textures**: Dynamically synthesizes surface albedo maps for Super-Earths, Lava Worlds, Gas Giants, Ocean Worlds, and Hycean planets.
  - **Atmospheric Scattering Ring**: Simulates Rayleigh scattering halos with customizable optical thickness and scale heights.
  - **Orbital Inclination & Rotation**: Interactive rotation controls, orbital inclination slider, and transit silhouette previews.

---

## 📈 3. FITS Header & Transit Photometry Fitter (`/interactive/fits-inspector`)

- **Component**: [`components/FitsHeaderInspector.tsx`](file:///c:/Users/miste/divanshutora/components/FitsHeaderInspector.tsx)
- **Features**:
  - **FITS Standard Metadata**: Inspects primary Header Data Units (HDU) containing telescope target IDs, exposure times, filters, coordinate epochs, and flux calibration constants.
  - **Transit Light-Curve Fitter**: Renders normalized relative flux $F(t)/F_0$ against phase time $t$. Fits Mandel-Agol limb-darkened transit models to synthetic photometric data points:
    $$\frac{\Delta F}{F} = \left(\frac{R_p}{R_*}\right)^2$$

---

## 🧮 4. Astrophysics Computational Suite (`/interactive/calculators`)

- **Component**: [`components/AstrophysicsCalculators.tsx`](file:///c:/Users/miste/divanshutora/components/AstrophysicsCalculators.tsx)
- **Calculators**:
  1. **Exoplanet Transit Depth & Radius**: Calculates expected photometric transit depth in parts per million (ppm) and planetary radius in Earth radii ($R_\oplus$) or Jupiter radii ($R_\text{Jup}$).
  2. **Cosmological Redshift & Lookback Time**: Computes recession velocity $v = cz$, scale factor $a = 1/(1+z)$, and cosmic lookback time in Gigayears using $\Lambda\text{CDM}$ parameters ($H_0 = 67.4\text{ km/s/Mpc}, \Omega_m = 0.315, \Omega_\Lambda = 0.685$).
  3. **Kerr Black Hole Event Horizon & ISCO**: Solves the Boyer-Lindquist radial horizons for rotating black holes with dimensionless spin parameter $a_* \in [0, 0.998]$:
     $$r_+ = \frac{GM}{c^2}\left(1 + \sqrt{1 - a_*^2}\right)$$
     $$r_{\text{ISCO}} = \frac{GM}{c^2} Z(a_*)$$

---

## 🌌 5. Atmospheric Transmission Spectrometer (`/interactive/spectral-analyzer`)

- **Component**: [`components/InteractiveSpectralViewer.tsx`](file:///c:/Users/miste/divanshutora/components/InteractiveSpectralViewer.tsx)
- **Features**:
  - Simulates transmission spectroscopy across optical and near-infrared bands ($0.3\,\mu\text{m} - 5.0\,\mu\text{m}$).
  - Toggle molecular cross-section absorption signatures for $\text{H}_2\text{O}$ ($1.4\,\mu\text{m}, 1.9\,\mu\text{m}$), $\text{CO}_2$ ($4.3\,\mu\text{m}$), $\text{CH}_4$ ($3.3\,\mu\text{m}$), $\text{O}_3$ ($0.6\,\mu\text{m}$ Chappuis band), and $\text{H}_\alpha$ ($656.3\text{ nm}$).

---

## 🪐 6. Keplerian Solar System Orbit Mechanics (`/interactive/solar-system`)

- **Component**: [`components/InteractiveSolarOrbit.tsx`](file:///c:/Users/miste/divanshutora/components/InteractiveSolarOrbit.tsx)
- **Features**:
  - Live 2D orbital animation driven by Kepler's Third Law ($P^2 \propto a^3$) and the Vis-Viva equation:
    $$v^2 = GM\left(\frac{2}{r} - \frac{1}{a}\right)$$
  - Interactive eccentricity slider ($e \in [0, 0.85]$) and orbital speed multiplier.

---

## 🏆 7. Astrophysics Fellowship Exam & Quiz (`/interactive/quiz`)

- **Component**: [`components/AstrophysicsQuiz.tsx`](file:///c:/Users/miste/divanshutora/components/AstrophysicsQuiz.tsx)
- **Features**:
  - 10 randomized high-level astrophysics questions spanning general relativity, stellar nucleosynthesis, cosmic microwave background, and exoplanet spectroscopy.
  - Step-by-step mathematical derivation solution boxes.
  - Generates downloadable, styled Fellow Certificates for scores $\ge 70\%$.
