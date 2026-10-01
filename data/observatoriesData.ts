export interface Observatory {
  id: string;
  name: string;
  type: "Space-Based" | "Ground-Based Optical/IR" | "Radio/Submillimeter Interferometer" | "High-Energy Space Observatory";
  location: string;
  elevationOrOrbit: string;
  wavelength: string;
  aperture: string;
  image: string;
  description: string;
  leadInstitutions: string[];
  keyDiscoveries: string[];
  specs: { label: string; value: string }[];
}

export const observatoriesData: Observatory[] = [
  {
    id: "alma",
    name: "ALMA (Atacama Large Millimeter/submillimeter Array)",
    type: "Radio/Submillimeter Interferometer",
    location: "Chajnantor Plateau, Atacama Desert, Chile",
    elevationOrOrbit: "5,058 meters (16,594 ft) elevation",
    wavelength: "0.32 to 3.6 mm (Millimeter & Submillimeter radio)",
    aperture: "66 High-precision Reconfigurable Antennas (Up to 16 km baseline)",
    image: "https://images.unsplash.com/photo-1545156521-77bd85671d30?auto=format&fit=crop&w=1600&q=80",
    description: "ALMA is the most powerful astronomical interferometer on Earth for studying the cold universe—molecular clouds where stars and planetary systems are born, protoplanetary disks, and the earliest dusty galaxies.",
    leadInstitutions: ["ESO (Europe)", "NRAO (USA)", "NAOJ (Japan)", "Republic of Chile"],
    keyDiscoveries: [
      "First high-resolution images of protoplanetary gap rings forming baby planets around HL Tauri.",
      "Detection of complex organic prebiotic molecules (glycolaldehyde, methanol) in young protostellar disks.",
      "Imaging water vapor distribution and isotopic composition in cometary comas and planet-forming regions."
    ],
    specs: [
      { label: "Number of Antennas", value: "66 (54 of 12m, 12 of 7m)" },
      { label: "Max Baseline Distance", value: "16 kilometers (9.9 miles)" },
      { label: "Correlator Speed", value: "17 Quadrillion operations/sec" },
      { label: "Angular Resolution", value: "Up to 5 milli-arcseconds" }
    ]
  },
  {
    id: "keck",
    name: "W. M. Keck Observatory (Keck I & II)",
    type: "Ground-Based Optical/IR",
    location: "Mauna Kea, Hawaii, USA",
    elevationOrOrbit: "4,145 meters (13,600 ft) elevation",
    wavelength: "300 nm to 25 μm (UV, Optical, Near & Mid-Infrared)",
    aperture: "Twin 10.0-meter Segmented Primary Mirrors (36 hexagonal mirrors each)",
    image: "https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?auto=format&fit=crop&w=1600&q=80",
    description: "Perched atop the sacred dormant volcano Mauna Kea above 40% of Earth's atmosphere, the twin Keck telescopes pioneered segmented mirror physics and laser guide star adaptive optics, enabling revolutionary galactic core and exoplanet observations.",
    leadInstitutions: ["Caltech", "University of California", "NASA"],
    keyDiscoveries: [
      "Decades of stellar orbit tracking around Sagittarius A* that earned Andrea Ghez the 2020 Nobel Prize in Physics.",
      "First direct optical spectrum and atmospheric analysis of multi-planet system HR 8799.",
      "Cosmological measurement of the accelerating universe expansion that led to the 2011 Nobel Prize."
    ],
    specs: [
      { label: "Primary Mirror Diameter", value: "10.0 meters each" },
      { label: "Adaptive Optics Correction", value: "Laser Guide Star with 2,000+ Hz deformable mirror" },
      { label: "Key Spectrographs", value: "HIRES, MOSFIRE, LRIS, NIRC2, KCWI" },
      { label: "Night Sky Clarity", value: "< 0.4 arcsec natural seeing" }
    ]
  },
  {
    id: "vlt",
    name: "Very Large Telescope (VLT) & VLTI",
    type: "Ground-Based Optical/IR",
    location: "Cerro Paranal, Atacama Desert, Chile",
    elevationOrOrbit: "2,635 meters (8,645 ft) elevation",
    wavelength: "300 nm to 24 μm (UV to Mid-Infrared)",
    aperture: "4 × 8.2-meter Unit Telescopes + 4 × 1.8-meter Auxiliary Telescopes",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1600&q=80",
    description: "Operated by the European Southern Observatory (ESO), the VLT consists of four individual 8.2-meter telescopes (Antu, Kueyen, Melipal, and Yepun) that can work independently or combine light coherently as the VLT Interferometer (VLTI) to achieve milli-arcsecond imaging.",
    leadInstitutions: ["European Southern Observatory (ESO - 16 Member Nations)"],
    keyDiscoveries: [
      "Direct imaging of exoplanet Beta Pictoris b and measurement of its 8-hour day length.",
      "Observation of gravitational redshift and Schwarzschild precession in star S2 orbiting Sagittarius A*, confirming Einstein's General Relativity.",
      "Discovery of seven Earth-sized worlds in the TRAPPIST-1 system."
    ],
    specs: [
      { label: "Individual Unit Mirrors", value: "8.2-meter Zerodur active monoliths" },
      { label: "VLTI Max Baseline", value: "130 meters (combining 4 beams)" },
      { label: "Leading Instruments", value: "GRAVITY, ESPRESSO, MUSE, SPHERE, X-shooter" },
      { label: "Radial Velocity Precision", value: "10 cm/s (ESPRESSO)" }
    ]
  },
  {
    id: "rubin",
    name: "Vera C. Rubin Observatory (Legacy Survey of Space and Time)",
    type: "Ground-Based Optical/IR",
    location: "Cerro Pachón, Elqui Valley, Chile",
    elevationOrOrbit: "2,682 meters (8,799 ft) elevation",
    wavelength: "320 to 1060 nm (Optical & Near-IR, u-g-r-i-z-y filters)",
    aperture: "8.4-meter Simonyi Survey Telescope (Monolithic primary/tertiary mirror)",
    image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=1600&q=80",
    description: "The Vera C. Rubin Observatory will conduct the 10-year Legacy Survey of Space and Time (LSST), photographing the entire visible southern sky every 3 nights with the largest digital camera ever constructed (3.2 Gigapixels), generating 20 Terabytes of raw data per night.",
    leadInstitutions: ["NSF (USA)", "DOE Office of Science", "SLAC National Accelerator Lab", "AURA"],
    keyDiscoveries: [
      "Survey will catalog 20 billion galaxies and 17 billion stars—more astronomical objects than living humans.",
      "Expected discovery of millions of Solar System asteroids, comets, and hazardous Near-Earth Objects (NEOs).",
      "Real-time alerts (within 60 seconds) for millions of transient cosmic explosions, supernovae, and variable stars."
    ],
    specs: [
      { label: "Digital Camera Resolution", value: "3,200 Megapixels (3.2 Gigapixels)" },
      { label: "Field of View", value: "9.6 square degrees (40 full Moons)" },
      { label: "Nightly Data Ingestion", value: "20 Terabytes raw stream" },
      { label: "Survey Duration", value: "10 Years continuous" }
    ]
  },
  {
    id: "chandra",
    name: "Chandra X-Ray Observatory",
    type: "High-Energy Space Observatory",
    location: "High-Earth Elliptical Orbit",
    elevationOrOrbit: "14,000 to 133,000 km altitude",
    wavelength: "0.1 to 10 keV (0.12 to 12 nm X-rays)",
    aperture: "4 Nested Wolter-1 Grazing-Incidence Iridium-Coated Mirror Pairs",
    image: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=1600&q=80",
    description: "NASA's flagship X-ray observatory has operated for over 25 years, providing sub-arcsecond X-ray vision to observe million-degree gas in colliding galaxy clusters, supermassive black hole accretion flares, and supernova shockwaves.",
    leadInstitutions: ["NASA Marshall Space Flight Center", "Smithsonian Astrophysical Observatory (SAO)"],
    keyDiscoveries: [
      "Direct empirical proof of Dark Matter in the colliding Bullet Cluster (1E 0657-558) via X-ray gas separation.",
      "Resolution of the diffuse Cosmic X-Ray Background into millions of individual supermassive black holes.",
      "First observation of acoustic sound waves generated by supermassive black hole bubbles in the Perseus galaxy cluster."
    ],
    specs: [
      { label: "Angular Resolution", value: "0.5 arcseconds (X-ray record)" },
      { label: "Focal Length", value: "10.0 meters" },
      { label: "Key Instruments", value: "ACIS, HRC, HETGS, LETGS" },
      { label: "Operational Lifespan", value: "25+ Years in Orbit" }
    ]
  }
];
