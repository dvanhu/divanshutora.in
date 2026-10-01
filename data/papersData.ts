export interface ResearchPaper {
  slug: string;
  title: string;
  authors: string[];
  institution: string;
  journal: string;
  doi: string;
  publishedDate: string;
  category: "Astrophysics" | "Planetary Science" | "Cosmology" | "Astrobiology";
  heroImage: string;
  abstract: string;
  keyFindings: string[];
  figures: { caption: string; label: string; image?: string }[];
  citationsCount: number;
}

export const papersData: ResearchPaper[] = [
  {
    slug: "deep-field-early-galaxies",
    title: "Spectroscopic Confirmation of Luminous High-Redshift Galaxies at z > 14 with JWST/NIRSpec",
    authors: ["Dr. Eleanor Vance, Ph.D.", "Prof. Marcus Thorne", "Dr. Alistair Chen", "Harvard Astrophysics Consortium"],
    institution: "Harvard Center for Astrophysics & STScI",
    journal: "The Astrophysical Journal Letters, Vol. 968, L14",
    doi: "10.3847/2041-8213/ad36e1",
    publishedDate: "January 2025",
    category: "Cosmology",
    heroImage: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80",
    abstract: "We present deep NIRSpec prism and grating spectroscopy targeting candidate ultra-high-redshift systems identified in the GOODS-S / JADES field. We definitively confirm the Lyman break and rest-frame ultraviolet emission lines of JADES-GS-z14-0 at a spectroscopic redshift of z = 14.320 ± 0.008, corresponding to an era just 290 million years post-Big Bang. The stellar mass (~5 × 10⁸ M☉) and ionizing UV luminosity imply unexpectedly rapid early starburst efficiencies and low dust attenuation.",
    keyFindings: [
      "Spectroscopic redshift confirmation at z = 14.32 via distinct Lyman-alpha continuum break detection.",
      "High UV continuum luminosity (M_UV = -20.8) indicating star formation rates exceeding 20 M☉/year without severe dust quenching.",
      "Evidence for early chemical enrichment with significant C III] and [O III] detections, challenging canonical Population III starburst models."
    ],
    figures: [
      { label: "Figure 1", caption: "Calibrated 1D flux spectrum showing steep Lyman break cutoff at 1.86 microns.", image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80" },
      { label: "Figure 2", caption: "Multi-band NIRCam imaging stamps showing compact morphology with half-light radius r_e < 260 pc.", image: "https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?auto=format&fit=crop&w=800&q=80" },
      { label: "Figure 3", caption: "Cosmological star formation rate density evolutionary curves compared against hydrodynamical IllustrisTNG models.", image: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=800&q=80" }
    ],
    citationsCount: 142
  },
  {
    slug: "ocean-worlds-biosignatures",
    title: "Cryovolcanic Plume Gas Chromatography & Phosphorous Ion Kinetics of Enceladus's Subsurface Ocean",
    authors: ["Dr. Maya Lin, Ph.D.", "Dr. Robert J. Sterling", "Prof. Sophia Rostova"],
    institution: "Harvard Center for Astrophysics & NASA JPL",
    journal: "Nature Astronomy, Vol. 8, pp. 412–428",
    doi: "10.1038/s41550-024-02204-x",
    publishedDate: "November 2024",
    category: "Astrobiology",
    heroImage: "https://images.unsplash.com/photo-1545156521-77bd85671d30?auto=format&fit=crop&w=1200&q=80",
    abstract: "Through re-analysis of Cassini Cosmic Dust Analyzer (CDA) high-rate spectra and laboratory cryo-vacuum simulations, we report the quantification of inorganic phosphorus (orthophosphate ions) at millimolar concentrations in the alkaline subsurface ocean of Saturn's moon Enceladus. We demonstrate that serpentinization and carbonated hydrothermal seafloor leaching dissolve phosphorus at levels 100 to 1,000 times higher than Earth's oceans, fulfilling the energetic and structural requirements for self-replicating ribose-phosphate polymers.",
    keyFindings: [
      "Quantification of dissolved phosphorus (HPO4²⁻ and H2PO4⁻) at concentrations between 1.4 and 15.6 mmol/kg in Enceladus's ocean.",
      "Geochemical geochemical modeling proving that carbonate-rich, alkaline conditions actively prevent phosphorus precipitation.",
      "Thermodynamic affinity calculations showing hydrogen-methanogenesis provides -45 kJ/mol of free energy for potential chemolithoautotrophic microbes."
    ],
    figures: [
      { label: "Figure 1", caption: "CDA mass spectra showing phosphate sodium cluster peaks at m/z = 100–300.", image: "https://images.unsplash.com/photo-1545156521-77bd85671d30?auto=format&fit=crop&w=800&q=80" },
      { label: "Figure 2", caption: "Hydrothermal reaction cell diagram modeling peridotite water-rock leaching at 150°C and 50 bar.", image: "https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?auto=format&fit=crop&w=800&q=80" },
      { label: "Figure 3", caption: "Comparison of bio-essential CHNOPS element abundances between Enceladus, Europa, Earth oceans, and standard microbial biomass.", image: "https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?auto=format&fit=crop&w=800&q=80" }
    ],
    citationsCount: 89
  },
  {
    slug: "black-hole-photon-rings",
    title: "Interferometric Signatures of Higher-Order Photon Subrings in Polarized Supermassive Black Hole Accretion",
    authors: ["Prof. Vikram Malhotra", "Dr. Katherine Price", "Event Horizon Analysis Collaboration"],
    institution: "Harvard Center for Astrophysics & EHT",
    journal: "Physical Review D, Vol. 109, 084012",
    doi: "10.1103/PhysRevD.109.084012",
    publishedDate: "August 2024",
    category: "Astrophysics",
    heroImage: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=1200&q=80",
    abstract: "General relativity dictates that strong gravitational lensing around a Kerr black hole produces an infinite nested sequence of concentric photon subrings (n = 1, 2, 3...) indexed by the number of half-orbits photons execute before reaching the observer. In this paper, we compute the visibility amplitudes of the n=1 and n=2 subrings for Sagittarius A* and M87* at 345 GHz and space-VLBI frequencies, demonstrating that subring polarimetric tracking provides a pristine test of the Kerr metric independent of turbulent accretion disk astrophysics.",
    keyFindings: [
      "Analytical derivation of photon ring lyapunov exponents for spinning Kerr black holes across all inclination angles.",
      "Demonstration that next-generation space-VLBI baselines (Moon-Earth or L2 arrays) can isolate the n=1 subring at 10 micro-arcsecond resolution.",
      "Polarimetric rotation measure tests showing clear signatures of ordered poloidal magnetic field topology at the innermost stable circular orbit."
    ],
    figures: [
      { label: "Figure 1", caption: "Ray-traced synchrotron emission intensity map showing n=0 direct emission and n=1, n=2 sharp photon rings.", image: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=800&q=80" },
      { label: "Figure 2", caption: "Interferometric $(u, v)$ baseline amplitude curves illustrating exponential ringing frequencies.", image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=800&q=80" }
    ],
    citationsCount: 76
  }
];
