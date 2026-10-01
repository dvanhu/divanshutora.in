export interface ResearchTopic {
  slug: string;
  title: string;
  subtitle: string;
  category: "Astrophysics" | "Planetary Science" | "Cosmology" | "Astrobiology" | "Theoretical Physics";
  iconName: string;
  heroImage: string;
  summary: string;
  overview: string;
  keyQuestions: string[];
  breakthroughFindings: { title: string; year: string; description: string }[];
  methodologies: { title: string; detail: string }[];
  activeFacilities: string[];
  metrics: { label: string; value: string }[];
}

export const researchData: ResearchTopic[] = [
  {
    slug: "exoplanets",
    title: "Exoplanetary Atmospheres & Habitability",
    subtitle: "Characterizing chemical spectra and climate dynamics of worlds beyond our Solar System.",
    category: "Astrophysics",
    iconName: "Globe2",
    heroImage: "https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?auto=format&fit=crop&w=1600&q=80",
    summary: "From super-Earths with thick steam atmospheres to hot Jupiters with silicate clouds, exoplanetology analyzes atmospheric spectra to uncover conditions conducive to life.",
    overview: "Over 5,600 confirmed exoplanets have transformed our understanding of planetary architectures. Using transmission and emission spectroscopy, astronomers measure how starlight is filtered through an exoplanet's atmosphere during transit. With telescopes like JWST and Ariel, we detect water vapor, carbon dioxide, sulfur dioxide, and explore potential biomarker candidates like dimethyl sulfide (DMS) in candidate Hycean worlds.",
    keyQuestions: [
      "What is the prevalence of habitable-zone terrestrial planets orbiting M-dwarf vs. G-dwarf stars?",
      "Can atmospheres on tidally locked planets around red dwarfs survive intense stellar flare ultraviolet activity?",
      "Which atmospheric disequilibrium signatures unambiguously prove biological origin over abiotic volcanism or photochemistry?",
      "What is the bulk composition and interior structure of sub-Neptune worlds?"
    ],
    breakthroughFindings: [
      { title: "First Photochemical Smog on WASP-39b", year: "2023", description: "JWST detected sulfur dioxide (SO2) created by high-energy photochemical reactions in an exoplanetary atmosphere." },
      { title: "Atmosphere Stripping on TRAPPIST-1b & 1c", year: "2023", description: "Thermal emission measurements with MIRI ruled out thick, volatile-rich atmospheres on the inner TRAPPIST-1 worlds." },
      { title: "Carbon-Bearing Molecules on K2-18b", year: "2023", description: "Detection of methane (CH4) and CO2 in the habitable-zone sub-Neptune K2-18b, pointing to a potential ocean-bearing world." }
    ],
    methodologies: [
      { title: "Transit Transmission Spectroscopy", detail: "Measures wavelength-dependent dip in stellar brightness when a planet passes across its host star." },
      { title: "High-Contrast Direct Imaging", detail: "Uses coronagraphs and extreme adaptive optics to block blinding host starlight to image young, glowing planets directly." },
      { title: "Radial Velocity (Doppler Wobble)", detail: "Detects sub-meter/second shifts in stellar spectral lines to calculate precise planetary mass." }
    ],
    activeFacilities: ["James Webb Space Telescope", "Hubble Space Telescope", "VLT ESPRESSO", "Keck Observatory", "Transiting Exoplanet Survey Satellite (TESS)"],
    metrics: [
      { label: "Confirmed Exoplanets", value: "5,680+" },
      { label: "Habitable-Zone Candidates", value: "70+" },
      { label: "Spectroscopically Characterized", value: "140+" },
      { label: "Transit Detection Precision", value: "< 10 ppm" }
    ]
  },
  {
    slug: "black-holes",
    title: "Black Hole Physics & Extreme Gravity",
    subtitle: "Probing the event horizons of supermassive and stellar-mass spacetime singularities.",
    category: "Astrophysics",
    iconName: "CircleDot",
    heroImage: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=1600&q=80",
    summary: "Black holes are the universe's most extreme gravitational laboratories, testing general relativity to its mathematical limits.",
    overview: "Formed by catastrophic gravitational collapse or early-universe direct seed collapse, black holes warp spacetime so severely that nothing—not even light—can escape within their event horizon. Using global interferometry networks like the Event Horizon Telescope (EHT) and high-energy observatories like Chandra and NuSTAR, researchers investigate relativistic jets, accretion disk physics, photon rings, and black hole thermodynamic entropy.",
    keyQuestions: [
      "How did supermassive black holes reach billions of solar masses within the first billion years after the Big Bang?",
      "What is the exact spin and magnetic field configuration that powers ultra-relativistic plasma jets in active galactic nuclei?",
      "How is quantum information preserved during Hawking radiation evaporation (The Black Hole Information Paradox)?",
      "Do intermediate-mass black holes (100 to 100,000 solar masses) inhabit the cores of dense globular clusters?"
    ],
    breakthroughFindings: [
      { title: "Polarized Light Image of Sagittarius A*", year: "2024", description: "EHT revealed strong, organized, spiral magnetic fields around the Milky Way's central 4.1-million-solar-mass black hole." },
      { title: "First Direct Shadow of M87*", year: "2019", description: "Global millimeter VLBI imaged the asymmetric photon ring of the 6.5-billion-solar-mass black hole in Messier 87." },
      { title: "Heaviest Binary Black Hole Merger (GW190521)", year: "2020", description: "LIGO/Virgo detected an 85 + 66 solar mass merger forming a 142 solar mass remnant inside the pair-instability mass gap." }
    ],
    methodologies: [
      { title: "Very Long Baseline Interferometry (VLBI)", detail: "Synthesizes an Earth-sized telescope array to achieve micro-arcsecond angular resolution at 1.3 mm / 230 GHz." },
      { title: "X-ray Reflection & Reverberation Mapping", detail: "Measures the time lag of coronal X-rays reflecting off the innermost stable circular orbit (ISCO)." },
      { title: "Gravitational Wave Ringdown Analysis", detail: "Analyzes quasi-normal mode frequencies of coalescing black holes to test the 'No-Hair Theorem'." }
    ],
    activeFacilities: ["Event Horizon Telescope (EHT)", "Chandra X-Ray Observatory", "NuSTAR", "LIGO-Virgo-KAGRA", "ALMA"],
    metrics: [
      { label: "Sgr A* Mass", value: "4.154 ± 0.014 × 10⁶ M☉" },
      { label: "M87* Mass", value: "6.5 ± 0.7 × 10⁹ M☉" },
      { label: "EHT Angular Resolution", value: "20 micro-arcseconds" },
      { label: "Confirmed Gravitational Mergers", value: "90+ Events" }
    ]
  },
  {
    slug: "dark-matter-energy",
    title: "Dark Matter & Dark Energy",
    subtitle: "Deciphering the 95% invisible cosmic fabric driving expansion and galactic clustering.",
    category: "Cosmology",
    iconName: "Sparkles",
    heroImage: "https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?auto=format&fit=crop&w=1600&q=80",
    summary: "Standard baryonic matter accounts for only ~5% of the cosmos. Dark matter (~27%) and dark energy (~68%) dictate cosmic destiny.",
    overview: "Cosmological measurements from the Cosmic Microwave Background (Planck), baryon acoustic oscillations, and Type Ia supernovae demonstrate that our universe is undergoing accelerated expansion driven by dark energy (quantified by the cosmological constant Lambda or evolving quintessence fields). Simultaneously, galaxy rotation curves and weak gravitational lensing demonstrate immense invisible dark matter halos, probed by underground xenon/argon detectors and wide-field space telescopes like Euclid and Roman.",
    keyQuestions: [
      "Is dark matter composed of Weakly Interacting Massive Particles (WIMPs), ultra-light axions, or primordial black holes?",
      "Does dark energy's equation of state (w = P/ρ) remain constant at exactly w = -1, or does it evolve dynamically over cosmic time?",
      "What causes the 'Hubble Tension' between early-universe CMB projections (H0 ≈ 67.4 km/s/Mpc) and late-universe Cepheid/Supernovae measurements (H0 ≈ 73.0 km/s/Mpc)?",
      "How do dark matter filaments shape the cosmic web of filaments and cosmic voids across billions of light years?"
    ],
    breakthroughFindings: [
      { title: "DESI Year 1 Baryon Acoustic Oscillation Release", year: "2024", description: "Spectroscopic survey of 6 million galaxies hinting at possible time-varying dark energy behavior at z > 0.8." },
      { title: "First Ultra-Deep Euclid Space Telescope Survey", year: "2024", description: "Release of 3D cosmic shear maps imaging billions of galaxies to trace the dark matter skeleton." },
      { title: "LZ (LUX-ZEPLIN) Direct Detection Record Limits", year: "2023", description: "Set the world's most sensitive constraints on WIMP-nucleon spin-independent cross sections down to 10⁻⁴⁸ cm²." }
    ],
    methodologies: [
      { title: "Weak Gravitational Lensing & Cosmic Shear", detail: "Measures statistical distortion of background galaxy shapes caused by foreground dark matter structures." },
      { title: "Deep Underground Cryogenic Noble Liquid Detectors", detail: "Uses liquid xenon time-projection chambers insulated in deep mines to detect rare subatomic recoils." },
      { title: "Baryon Acoustic Oscillation (BAO) Standard Rulers", detail: "Uses acoustic sound horizon scales frozen into galaxy clustering as standard cosmological measuring rods." }
    ],
    activeFacilities: ["DESI (Mayall Telescope)", "ESA Euclid Space Telescope", "Vera C. Rubin Observatory (LSST)", "LUX-ZEPLIN Detector", "SuperCDMS"],
    metrics: [
      { label: "Dark Energy Fraction", value: "68.3%" },
      { label: "Dark Matter Fraction", value: "26.8%" },
      { label: "Ordinary Matter Fraction", value: "4.9%" },
      { label: "Hubble Constant (CMB)", value: "67.4 ± 0.5 km/s/Mpc" }
    ]
  },
  {
    slug: "astrobiology",
    title: "Astrobiology & Ocean Worlds",
    subtitle: "Investigating the origins of life and searching for habitable niches across the Solar System.",
    category: "Astrobiology",
    iconName: "Dna",
    heroImage: "https://images.unsplash.com/photo-1545156521-77bd85671d30?auto=format&fit=crop&w=1600&q=80",
    summary: "Exploring hydrothermal vent chemistries, subsurface oceans beneath icy crusts, and organic prebiotic molecules in cosmic dust.",
    overview: "Astrobiology bridges astrophysics, molecular biology, planetary geology, and oceanography. Key targets include Jupiter's moon Europa, Saturn's moon Enceladus (which vents saline hydrothermal plumes containing methane, hydrogen, and phosphorus into space), Titan (with liquid methane/ethane lakes and complex organic tholins), and Mars ancient sedimentary clay beds.",
    keyQuestions: [
      "Can chemotrophic microbial ecosystems thrive at the hydrothermal silicate-ocean interfaces of icy moons without sunlight?",
      "What universal chirality or isotopic fractionation signatures reliably distinguish biotic organic molecules from prebiotic abiotic synthesis?",
      "Are sub-surface liquid oceans common on Kuiper Belt dwarf planets like Pluto, Ceres, and Triton?",
      "Did Mars support primitive life during the Noachian / early Hesperian epoch when liquid surface water was abundant?"
    ],
    breakthroughFindings: [
      { title: "Phosphorus Detected in Enceladus Plumes", year: "2023", description: "Analysis of Cassini Cosmic Dust Analyzer data confirmed dissolved orthophosphate in Enceladus's ocean—the final critical bio-essential element." },
      { title: "Hydrogen Cyanide and Complex Organics on Enceladus", year: "2023", description: "Confirmation of powerful chemical energy pathways capable of supporting cellular metabolism." },
      { title: "Extremophile Survival in Mars Simulated Stratosphere", year: "2022", description: "Fungi and endolithic cyanobacteria demonstrated viability under high UV and desiccated perchlorate conditions." }
    ],
    methodologies: [
      { title: "Cryovolcanic Plume Sampling", detail: "Direct flight through active ice vapor geysers using ion and neutral mass spectrometers." },
      { title: "Stable Isotope Ratio Mass Spectrometry (δ¹³C, δ¹⁵N)", detail: "Detects kinetic isotope effects characteristic of biological enzymatic carbon fixation." },
      { title: "Deep UV Raman Spectroscopy", detail: "Excites aromatic amino acids and polycyclic aromatic rings without destroying fragile organic structures." }
    ],
    activeFacilities: ["Europa Clipper", "Dragonfly Mission (Titan)", "NASA Perseverance Rover", "JWST NIRSpec", "ALMA Submillimeter Array"],
    metrics: [
      { label: "Known Ocean Worlds", value: "7+ in Solar System" },
      { label: "Enceladus Plume Velocity", value: "~400 m/s" },
      { label: "Titan Liquid Hydrocarbon Volume", value: "> 100× Earth Oil Reserves" },
      { label: "Bio-Essential CHNOPS", value: "All 6 Detected" }
    ]
  },
  {
    slug: "gravitational-waves",
    title: "Gravitational Wave Astronomy & Multi-Messenger Astrophysics",
    subtitle: "Listening to ripples in spacetime from colliding neutron stars, black holes, and the early universe.",
    category: "Astrophysics",
    iconName: "Activity",
    heroImage: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1600&q=80",
    summary: "Gravitational waves open an entirely new sensory window into the universe, revealing cataclysms completely invisible to optical light.",
    overview: "Predicted by Albert Einstein in 1916 and directly detected for the first time in 2015 by LIGO, gravitational waves are oscillations in the curvature of spacetime. By combining gravitational wave observatories (LIGO, Virgo, KAGRA) with electromagnetic telescopes (gamma-ray, optical, radio) and neutrino observatories (IceCube), multi-messenger astronomy resolves heavy element r-process nucleosynthesis (gold, platinum) and maps relativistic mergers.",
    keyQuestions: [
      "What is the exact equation of state for ultra-dense nuclear matter in neutron star cores?",
      "What is the origin of the ultra-low-frequency stochastic gravitational wave background detected by Pulsar Timing Arrays?",
      "Can primordial gravitational waves from cosmic inflation be detected in the B-mode polarization of the Cosmic Microwave Background?",
      "What is the nature of mass-gap compact objects lying between 2.5 and 5 solar masses?"
    ],
    breakthroughFindings: [
      { title: "Pulsar Timing Array Stochastic Background", year: "2023", description: "NANOGrav and international PTAs detected nanohertz spacetime hums from supermassive binary black hole inspirals." },
      { title: "GW170817 Multi-Messenger Breakthrough", year: "2017", description: "Simultaneous gravitational wave, gamma-ray burst, and kilonova detection confirming gold and platinum cosmic origin." },
      { title: "Neutron Star - Black Hole Mergers (GW200105 & GW200115)", year: "2021", description: "First confirmed observations of black holes swallowing neutron stars intact." }
    ],
    methodologies: [
      { title: "Kilometer-Scale Laser Interferometry", detail: "Uses Fabry-Pérot resonant cavities with squeezed light to measure mirror displacements smaller than 1/10,000th the width of a proton." },
      { title: "Pulsar Timing Arrays (PTA)", detail: "Monitors microsecond-level clock deviations in dozens of millisecond pulsars across the Milky Way to detect nanohertz ripples." },
      { title: "Space-Based Laser Interferometry (LISA)", detail: "Triangular 2.5-million-kilometer laser interferometer constellation in heliocentric orbit to probe millihertz frequencies." }
    ],
    activeFacilities: ["LIGO Hanford & Livingston", "Virgo Observatory", "KAGRA", "NANOGrav PTA", "ESA LISA (Launch 2035)"],
    metrics: [
      { label: "LIGO Arm Length", value: "4.0 km (Each Arm)" },
      { label: "Strain Sensitivity", value: "10⁻²³ Hz⁻¹/²" },
      { label: "Measurable Displacement", value: "< 10⁻¹⁹ meters" },
      { label: "Observed Coalescences", value: "90+ Confirmed" }
    ]
  },
  {
    slug: "solar-physics",
    title: "Heliophysics & Solar-Terrestrial Dynamics",
    subtitle: "Unraveling the Sun's magnetic engine, coronal heating mystery, and space weather hazards.",
    category: "Astrophysics",
    iconName: "Sun",
    heroImage: "https://images.unsplash.com/photo-1532693322450-2cb5c511067d?auto=format&fit=crop&w=1600&q=80",
    summary: "The Sun is our closest star—a dynamic magnetic powerhouse that drives the space environment of our entire solar system.",
    overview: "Using the Parker Solar Probe (flying within 3.8 million miles of the photosphere at 430,000 mph) and the Solar Orbiter mission, heliophysicists study magnetic reconnection, solar flare particle acceleration, coronal mass ejections (CMEs), and the supersonic solar wind to safeguard global satellite constellations, electric grids, and interplanetary astronaut missions.",
    keyQuestions: [
      "Why is the solar corona (1-3 million °C) hundreds of times hotter than the visible surface photosphere (5,500 °C)?",
      "What triggers sudden, violent magnetic reconnection events that unleash X-class solar flares?",
      "How are coronal mass ejections accelerated to velocities exceeding 3,000 km/s?",
      "How does the 11-year solar dynamo magnetic cycle reverse solar polarities?"
    ],
    breakthroughFindings: [
      { title: "Parker Solar Probe 'Touches' the Sun", year: "2021", description: "First spacecraft to cross the Alfvén critical surface, directly sampling the magnetized coronal plasma." },
      { title: "Magnetic Switchbacks Discovered", year: "2022", description: "Identified S-shaped kinks in solar magnetic field lines originating from magnetic reconnection near coronal funnels." },
      { title: "Solar Cycle 25 Peak & Super-Storm G5", year: "2024", description: "Observed the most powerful geomagnetic storm in two decades with historic aurora borealis displays visible near the equator." }
    ],
    methodologies: [
      { title: "In-Situ Coronal Plasma Probing", detail: "Carbon-carbon composite heat shields (surviving >1,400°C) shielding Faraday cups and magnetic fluxgates." },
      { title: "Solar Magnetography & Helioseismology", detail: "Observes surface acoustic Doppler oscillations to image magnetic flux structures hidden on the far side of the Sun." },
      { title: "Extreme Ultraviolet (EUV) Multi-Channel Imaging", detail: "Captures million-degree plasma emission loops at sub-second cadence." }
    ],
    activeFacilities: ["Parker Solar Probe", "ESA/NASA Solar Orbiter", "Solar Dynamics Observatory (SDO)", "Daniel K. Inouye Solar Telescope (DKIST)", "SOHO"],
    metrics: [
      { label: "Parker Max Speed", value: "692,000 km/h (430k mph)" },
      { label: "Closest Approach", value: "6.1 Million km (0.04 AU)" },
      { label: "Coronal Temperature", value: "1,000,000 to 3,000,000 K" },
      { label: "Photosphere Temperature", value: "5,778 K (5,505°C)" }
    ]
  },
  {
    slug: "quantum-cosmology",
    title: "Quantum Cosmology & Cosmic Inflation",
    subtitle: "Exploring the quantum origins of the Big Bang, cosmic topology, and spacetime fabric.",
    category: "Theoretical Physics",
    iconName: "Compass",
    heroImage: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=1600&q=80",
    summary: "Unifying general relativity and quantum mechanics to understand the birth of spacetime, inflation, and cosmic horizons.",
    overview: "Quantum cosmology investigates the state of the universe at the Planck scale (10⁻⁴³ seconds after the initial singularity). By analyzing cosmic inflation models, quantum fluctuations seeded the large-scale structure of galaxies, cosmic void networks, and the temperature fluctuations visible in the Cosmic Microwave Background radiation.",
    keyQuestions: [
      "What drove the exponential expansion during cosmic inflation (10⁻³⁶ to 10⁻³² seconds after t = 0)?",
      "Is spacetime fundamental, or does it emerge from underlying quantum entanglement networks (AdS/CFT correspondence)?",
      "Does eternal inflation produce a multiverse of causally disconnected pocket universes with distinct physical constants?",
      "How can quantum gravity resolve the singularity inside black holes and the cosmological Big Bang?"
    ],
    breakthroughFindings: [
      { title: "Planck Cosmic Microwave Background Precision", year: "2018", description: "Confirmed spatial flatness of the universe to within 0.4% error and ruled out simple single-field inflation variants." },
      { title: "BICEP/Keck Array Tensor-to-Scalar Ratio Limit", year: "2021", description: "Tightened constraints on primordial gravitational wave power spectrum to r < 0.036." },
      { title: "Holographic Cosmology Formulations", year: "2023", description: "Demonstrated mathematical consistency of non-singular bouncing cosmologies using quantum information metrics." }
    ],
    methodologies: [
      { title: "Cosmic Microwave Background (CMB) Polarimetry", detail: "Measures E-mode and primordial B-mode polarization patterns across the 2.725 Kelvin cosmic background." },
      { title: "Supercomputer Cosmological N-Body Simulations", detail: "Simulates billions of dark matter particles and hydrodynamics from z = 100 to present day (e.g., Millennium, IllustrisTNG)." },
      { title: "Quantum Information Theory & Holography", detail: "Applies quantum error correction and Ryu-Takayanagi entanglement entropy formulas to gravitational horizons." }
    ],
    activeFacilities: ["Simons Observatory (Atacama)", "South Pole Telescope (SPT-3G)", "CMB-S4", "BICEP Array", "Planck Data Archives"],
    metrics: [
      { label: "Cosmic Age", value: "13.787 ± 0.020 Billion Years" },
      { label: "CMB Temperature", value: "2.7255 ± 0.0006 K" },
      { label: "Spatial Curvature (Ωk)", value: "0.0007 ± 0.0019 (Flat)" },
      { label: "Inflation Expansion Factor", value: "> 10²⁶× in 10⁻³² s" }
    ]
  }
];
