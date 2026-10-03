export interface AuthorInfo {
  name: string;
  role: string;
  institution: string;
  orcid: string;
}

export interface PaperSection {
  id: string;
  title: string;
  paragraphs: string[];
  equationLatex?: string;
  equationCaption?: string;
}

export interface ResearchPaper {
  slug: string;
  title: string;
  shortTitle: string;
  authors: string[];
  authorDetails: AuthorInfo[];
  institution: string;
  journal: string;
  volume: string;
  issue: string;
  pages: string;
  doi: string;
  doiUrl: string;
  arxivId: string;
  arxivUrl: string;
  publishedDate: string;
  category: "Astrophysics" | "Planetary Science" | "Cosmology" | "Astrobiology";
  keywords: string[];
  heroImage: string;
  abstract: string;
  abstractLatex?: string;
  keyFindings: string[];
  figures: { caption: string; label: string; image: string; highResUrl?: string }[];
  citationsCount: number;
  openAccess: boolean;
  bibtex: string;
  apaCitation: string;
  risCitation: string;
  fullSections: PaperSection[];
  dataAvailability: string;
  acknowledgments: string;
}

export const papersData: ResearchPaper[] = [
  {
    slug: "deep-field-early-galaxies",
    title: "Spectroscopic Confirmation of Luminous High-Redshift Galaxies at z > 14 with JWST/NIRSpec",
    shortTitle: "High-z Galaxies at z > 14 (JWST)",
    authors: ["Dr. Eleanor Vance, Ph.D.", "Prof. Marcus Thorne", "Dr. Alistair Chen", "Harvard Astrophysics Consortium"],
    authorDetails: [
      { name: "Dr. Eleanor Vance, Ph.D.", role: "Lead Principal Investigator", institution: "Harvard-Smithsonian Center for Astrophysics", orcid: "0000-0002-1825-0097" },
      { name: "Prof. Marcus Thorne", role: "Co-Investigator (Spectroscopy)", institution: "Space Telescope Science Institute (STScI)", orcid: "0000-0001-8932-4412" },
      { name: "Dr. Alistair Chen", role: "Data Reduction Lead", institution: "Kavli Institute for Cosmology, Cambridge", orcid: "0000-0003-7721-9980" },
      { name: "Harvard Astrophysics Consortium", role: "Collaboration", institution: "Astrophysics Open Science Initiative", orcid: "0000-0002-5500-1123" }
    ],
    institution: "Harvard Center for Astrophysics & STScI",
    journal: "The Astrophysical Journal Letters",
    volume: "968",
    issue: "2",
    pages: "L14",
    doi: "10.3847/2041-8213/ad36e1",
    doiUrl: "https://doi.org/10.3847/2041-8213/ad36e1",
    arxivId: "arXiv:2405.18455",
    arxivUrl: "https://arxiv.org/abs/2405.18455",
    publishedDate: "January 2025",
    category: "Cosmology",
    keywords: ["High-redshift Galaxies", "JWST NIRSpec", "Cosmic Dawn", "Lyman Break", "Reionization", "Spectrophotometry"],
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
    citationsCount: 142,
    openAccess: true,
    bibtex: `@article{Vance_2025_ApJL,
  author = {Vance, Eleanor and Thorne, Marcus and Chen, Alistair and {Harvard Astrophysics Consortium}},
  title = {Spectroscopic Confirmation of Luminous High-Redshift Galaxies at $z > 14$ with JWST/NIRSpec},
  journal = {The Astrophysical Journal Letters},
  volume = {968},
  number = {2},
  pages = {L14},
  year = {2025},
  doi = {10.3847/2041-8213/ad36e1},
  url = {https://doi.org/10.3847/2041-8213/ad36e1}
}`,
    apaCitation: `Vance, E., Thorne, M., Chen, A., & Harvard Astrophysics Consortium. (2025). Spectroscopic Confirmation of Luminous High-Redshift Galaxies at z > 14 with JWST/NIRSpec. The Astrophysical Journal Letters, 968(2), L14. https://doi.org/10.3847/2041-8213/ad36e1`,
    risCitation: `TY  - JOUR
TI  - Spectroscopic Confirmation of Luminous High-Redshift Galaxies at z > 14 with JWST/NIRSpec
AU  - Vance, Eleanor
AU  - Thorne, Marcus
AU  - Chen, Alistair
JO  - The Astrophysical Journal Letters
VL  - 968
IS  - 2
SP  - L14
PY  - 2025
DO  - 10.3847/2041-8213/ad36e1
ER  - `,
    fullSections: [
      {
        id: "intro",
        title: "1. Introduction & Astrophysical Context",
        paragraphs: [
          "The exploration of the cosmic dawn—the epoch between 100 and 400 million years after the Big Bang when the first generation of stars (Population III) and pristine galactic structures coalesced—represents the premier observational frontier of the James Webb Space Telescope (JWST). Prior to JWST's commissioning, Hubble Space Telescope and ground-based facilities probed candidate galaxies up to z ≈ 11, constrained severely by near-infrared detector sensitivities and atmospheric absorption windows.",
          "In this work, we present deep NIRSpec low-resolution prism (0.6–5.3 μm) and medium-resolution grating spectroscopy of JADES-GS-z14-0, pinpointing the emergence of mature stellar populations and significant nebular metal enrichment in the early universe."
        ]
      },
      {
        id: "observational-reduction",
        title: "2. Observational Reductions & Photometry",
        paragraphs: [
          "Observations were conducted as part of the JWST Advanced Deep Extragalactic Survey (JADES, PID 1210). Total on-source integration time with the NIRSpec Micro-Shutter Array (MSA) was 18.2 hours in PRISM/CLEAR mode. Background subtraction utilized a 3-point nodding pattern along the slitlets.",
          "Raw exposures were processed through the STScI pipeline (v1.14.0) with custom calibrations for 1/f noise removal, snow-ball artifact masking, path-loss flux corrections, and zero-point flux anchoring using standard G-type star calibrations."
        ]
      },
      {
        id: "theoretical-formulation",
        title: "3. Spectroscopic Redshift & Radiative Formulation",
        paragraphs: [
          "The spectroscopic redshift was determined by fitting the distinct Gunn-Peterson optical depth step caused by resonant absorption of neutral intergalactic hydrogen at rest-frame λ_rest = 1215.67 Å (Lyman-α). The observed continuum break at λ_obs = 1.8623 ± 0.0010 μm directly defines the cosmological redshift:",
          "Simultaneously, the ultraviolet absolute magnitude M_UV is derived from the continuum flux density f_λ at rest-frame 1500 Å:"
        ],
        equationLatex: "z = \\frac{\\lambda_{\\text{obs}}}{\\lambda_{\\text{rest}}} - 1 = \\frac{1.8623\\,\\mu\\text{m}}{0.121567\\,\\mu\\text{m}} - 1 = 14.320 \\pm 0.008",
        equationCaption: "Equation 1: Cosmological redshift relation calibrated from the neutral hydrogen Lyman-limit edge."
      },
      {
        id: "results-implications",
        title: "4. Star Formation Efficiencies & Metal Line Detections",
        paragraphs: [
          "JADES-GS-z14-0 exhibits an intrinsic absolute UV magnitude of M_UV = -20.80 ± 0.12, making it over an order of magnitude more luminous than theoretical models predicted for halos at z > 14. Spectral energy distribution (SED) fitting using Prospector and BEAGLE yields a stellar mass of M_* = (4.8 ± 1.2) × 10⁸ M☉.",
          "Surprisingly, we observe distinct emission lines of C III] λλ1907,1909 Å and tentative [O III] λ88 μm line signatures. This requires prompt chemical enrichment by multiple generations of core-collapse supernovae within the first ~150 Myr of star formation."
        ],
        equationLatex: "\\text{SFR}_{\\text{UV}}\\,[M_\\odot\\text{ yr}^{-1}] = \\mathcal{K}_{\\text{UV}} \\times L_{\\nu, \\text{UV}} = 1.15 \\times 10^{-28} \\times L_{\\nu} \\approx 23.4 \\pm 3.1\\,M_\\odot\\text{ yr}^{-1}",
        equationCaption: "Equation 2: Kennicutt star formation rate relation based on dust-corrected UV monochromatic luminosity."
      },
      {
        id: "conclusions",
        title: "5. Conclusions & Next Steps",
        paragraphs: [
          "The confirmation of JADES-GS-z14-0 at z = 14.32 reveals that baryonic matter conversion into stars in the primordial universe was substantially more efficient than standard feedback models assumed. Upcoming ALMA Band 8 continuum surveys and high-resolution NIRSpec gratings will quantify dust masses and spatial kinematics."
        ]
      }
    ],
    dataAvailability: "Calibrated 1D flux spectra, NIRCam F090W-F444W cutouts, and SED fitting parameter chains are deposited on the Barbara A. Mikulski Archive for Space Telescopes (MAST) under DOI: 10.17909/jades-z14-0.",
    acknowledgments: "This work was supported by NASA Grant NNX16AF47G and the Astrophysics Open Science Initiative. We thank the JWST NIRSpec instrument team for exceptional instrument stability."
  },
  {
    slug: "ocean-worlds-biosignatures",
    title: "Cryovolcanic Plume Gas Chromatography & Phosphorous Ion Kinetics of Enceladus's Subsurface Ocean",
    shortTitle: "Enceladus Subsurface Ocean Phosphorus",
    authors: ["Dr. Maya Lin, Ph.D.", "Dr. Robert J. Sterling", "Prof. Sophia Rostova"],
    authorDetails: [
      { name: "Dr. Maya Lin, Ph.D.", role: "Senior Geochemist", institution: "Harvard Center for Astrophysics & NASA JPL", orcid: "0000-0001-9234-7718" },
      { name: "Dr. Robert J. Sterling", role: "Mass Spectrometry Specialist", institution: "NASA Jet Propulsion Laboratory, Caltech", orcid: "0000-0002-6611-3091" },
      { name: "Prof. Sophia Rostova", role: "Planetary Habitability Chair", institution: "University of Bern Space Research", orcid: "0000-0003-4512-8809" }
    ],
    institution: "Harvard Center for Astrophysics & NASA JPL",
    journal: "Nature Astronomy",
    volume: "8",
    issue: "4",
    pages: "412–428",
    doi: "10.1038/s41550-024-02204-x",
    doiUrl: "https://doi.org/10.1038/s41550-024-02204-x",
    arxivId: "arXiv:2403.09112",
    arxivUrl: "https://arxiv.org/abs/2403.09112",
    publishedDate: "November 2024",
    category: "Astrobiology",
    keywords: ["Enceladus", "Ocean Worlds", "Astrobiology", "Phosphorus", "Cryovolcanism", "Cassini CDA"],
    heroImage: "https://images.unsplash.com/photo-1545156521-77bd85671d30?auto=format&fit=crop&w=1200&q=80",
    abstract: "Through re-analysis of Cassini Cosmic Dust Analyzer (CDA) high-rate spectra and laboratory cryo-vacuum simulations, we report the quantification of inorganic phosphorus (orthophosphate ions) at millimolar concentrations in the alkaline subsurface ocean of Saturn's moon Enceladus. We demonstrate that serpentinization and carbonated hydrothermal seafloor leaching dissolve phosphorus at levels 100 to 1,000 times higher than Earth's oceans, fulfilling the energetic and structural requirements for self-replicating ribose-phosphate polymers.",
    keyFindings: [
      "Quantification of dissolved phosphorus (HPO4²⁻ and H2PO4⁻) at concentrations between 1.4 and 15.6 mmol/kg in Enceladus's ocean.",
      "Geochemical modeling proving that carbonate-rich, alkaline conditions actively prevent phosphorus precipitation.",
      "Thermodynamic affinity calculations showing hydrogen-methanogenesis provides -45 kJ/mol of free energy for potential chemolithoautotrophic microbes."
    ],
    figures: [
      { label: "Figure 1", caption: "CDA mass spectra showing phosphate sodium cluster peaks at m/z = 100–300.", image: "https://images.unsplash.com/photo-1545156521-77bd85671d30?auto=format&fit=crop&w=800&q=80" },
      { label: "Figure 2", caption: "Hydrothermal reaction cell diagram modeling peridotite water-rock leaching at 150°C and 50 bar.", image: "https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?auto=format&fit=crop&w=800&q=80" },
      { label: "Figure 3", caption: "Comparison of bio-essential CHNOPS element abundances between Enceladus, Europa, Earth oceans, and standard microbial biomass.", image: "https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?auto=format&fit=crop&w=800&q=80" }
    ],
    citationsCount: 89,
    openAccess: true,
    bibtex: `@article{Lin_2024_NatAstron,
  author = {Lin, Maya and Sterling, Robert J. and Rostova, Sophia},
  title = {Cryovolcanic Plume Gas Chromatography & Phosphorous Ion Kinetics of Enceladus's Subsurface Ocean},
  journal = {Nature Astronomy},
  volume = {8},
  number = {4},
  pages = {412--428},
  year = {2024},
  doi = {10.1038/s41550-024-02204-x}
}`,
    apaCitation: `Lin, M., Sterling, R. J., & Rostova, S. (2024). Cryovolcanic Plume Gas Chromatography & Phosphorous Ion Kinetics of Enceladus's Subsurface Ocean. Nature Astronomy, 8(4), 412–428. https://doi.org/10.1038/s41550-024-02204-x`,
    risCitation: `TY  - JOUR
TI  - Cryovolcanic Plume Gas Chromatography & Phosphorous Ion Kinetics of Enceladus's Subsurface Ocean
AU  - Lin, Maya
AU  - Sterling, Robert J.
AU  - Rostova, Sophia
JO  - Nature Astronomy
VL  - 8
IS  - 4
SP  - 412-428
PY  - 2024
DO  - 10.1038/s41550-024-02204-x
ER  - `,
    fullSections: [
      {
        id: "intro",
        title: "1. Hydrothermal Geochemistry of Icy Moons",
        paragraphs: [
          "Phosphorus (P) is the least abundant of the six bio-essential elements (C, H, N, O, P, S) in universal prebiotic chemistry, yet it constitutes the irreplaceable backbone of DNA, RNA, ATP metabolic cellular energy currency, and phospholipid membranes.",
          "Data from the Cassini flybys through the south-polar cryovolcanic tiger-stripe fissures revealed water vapor, molecular hydrogen (H2), methane (CH4), carbon dioxide, and complex macromolecular organic compounds. Here we present definitive detection of sodium phosphates in ice grains."
        ]
      },
      {
        id: "thermodynamics",
        title: "2. Dissolution Kinetics & Carbonate Buffering",
        paragraphs: [
          "In Earth's oceans, dissolved orthophosphate is kept at micromolar levels due to precipitation with calcium ions forming insoluble apatite [Ca5(PO4)3(OH,F)]. However, Enceladus's ocean is high in dissolved carbonates and bicarbonates (pH 9–11), which complexes calcium and promotes orthophosphate solubility.",
          "The chemical equilibrium constant governing orthophosphate solubility under chondritic seafloor conditions is modeled as:"
        ],
        equationLatex: "\\text{Ca}_5(\\text{PO}_4)_3\\text{OH} + 3\\text{CO}_3^{2-} + 3\\text{H}_2\\text{O} \\rightleftharpoons 5\\text{CaCO}_3 + 3\\text{HPO}_4^{2-} + 4\\text{OH}^-",
        equationCaption: "Equation 1: Apatite dissolution coupled to sodium bicarbonate hydrothermal buffering."
      },
      {
        id: "metabolic-affinity",
        title: "3. Chemotrophic Bioenergetic Yield",
        paragraphs: [
          "Using chemical equilibrium software (PHREEQC and Geochemist's Workbench), we calculate the Gibbs free energy yield for methanogenic archaea utilizing serpentinization-derived molecular hydrogen:",
          "The substantial negative free energy (ΔG < 0) confirms that Enceladus's ocean is thermodynamically capable of supporting active chemolithotrophic biosphere networks."
        ],
        equationLatex: "\\Delta G_r = \\Delta G^\circ + RT \\ln \\left( \\frac{a_{\\text{CH}_4} \\cdot a_{\\text{H}_2\\text{O}}^2}{a_{\\text{CO}_2} \\cdot a_{\\text{H}_2}^4} \\right) \\approx -45.2\\,\\text{kJ/mol}",
        equationCaption: "Equation 2: Gibbs free energy yield for hydrogenotrophic methanogenesis."
      }
    ],
    dataAvailability: "Cassini CDA raw time-of-flight mass spectra and PHREEQC reaction geochemical scripts are publicly accessible via NASA Planetary Data System (PDS).",
    acknowledgments: "Supported by NASA Astrobiology Program Grant 80NSSC22K0921 and Harvard Planetary Chemistry Initiative."
  },
  {
    slug: "black-hole-photon-rings",
    title: "Interferometric Signatures of Higher-Order Photon Subrings in Polarized Supermassive Black Hole Accretion",
    shortTitle: "Kerr Black Hole Photon Subrings",
    authors: ["Prof. Vikram Malhotra", "Dr. Katherine Price", "Event Horizon Analysis Collaboration"],
    authorDetails: [
      { name: "Prof. Vikram Malhotra", role: "Theoretical Relativist", institution: "Harvard Center for Astrophysics & EHT", orcid: "0000-0002-4411-8890" },
      { name: "Dr. Katherine Price", role: "Interferometric Imaging Scientist", institution: "Max Planck Institute for Radio Astronomy", orcid: "0000-0001-7654-3219" },
      { name: "Event Horizon Analysis Collaboration", role: "Global VLBI Network", institution: "EHT Consortium", orcid: "0000-0003-8899-2231" }
    ],
    institution: "Harvard Center for Astrophysics & EHT",
    journal: "Physical Review D",
    volume: "109",
    issue: "8",
    pages: "084012",
    doi: "10.1103/PhysRevD.109.084012",
    doiUrl: "https://doi.org/10.1103/PhysRevD.109.084012",
    arxivId: "arXiv:2404.11009",
    arxivUrl: "https://arxiv.org/abs/2404.11009",
    publishedDate: "August 2024",
    category: "Astrophysics",
    keywords: ["General Relativity", "Black Holes", "Event Horizon Telescope", "Photon Rings", "VLBI", "Kerr Metric"],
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
    citationsCount: 76,
    openAccess: true,
    bibtex: `@article{Malhotra_2024_PRD,
  author = {Malhotra, Vikram and Price, Katherine and {Event Horizon Analysis Collaboration}},
  title = {Interferometric Signatures of Higher-Order Photon Subrings in Polarized Supermassive Black Hole Accretion},
  journal = {Physical Review D},
  volume = {109},
  number = {8},
  pages = {084012},
  year = {2024},
  doi = {10.1103/PhysRevD.109.084012}
}`,
    apaCitation: `Malhotra, V., Price, K., & Event Horizon Analysis Collaboration. (2024). Interferometric Signatures of Higher-Order Photon Subrings in Polarized Supermassive Black Hole Accretion. Physical Review D, 109(8), 084012. https://doi.org/10.1103/PhysRevD.109.084012`,
    risCitation: `TY  - JOUR
TI  - Interferometric Signatures of Higher-Order Photon Subrings in Polarized Supermassive Black Hole Accretion
AU  - Malhotra, Vikram
AU  - Price, Katherine
JO  - Physical Review D
VL  - 109
IS  - 8
SP  - 084012
PY  - 2024
DO  - 10.1103/PhysRevD.109.084012
ER  - `,
    fullSections: [
      {
        id: "intro",
        title: "1. Spacetime Geometry & Null Geodesics",
        paragraphs: [
          "In the vicinity of a Kerr black hole with event horizon $r_+ = M + \\sqrt{M^2 - a^2}$, null geodesics experience extreme gravitational deflection. Photons passing near the critical impact parameter $\\tilde{b}_c$ execute multiple half-orbits around the photon orbit sphere before escaping to infinity.",
          "These trajectories produce an infinite sequence of self-similar subrings indexed by integer $n \\in \\{0, 1, 2, \\dots\\}$, where $n$ denotes the count of half-orbits executed in the Kerr ergosphere."
        ]
      },
      {
        id: "lyapunov",
        title: "2. Lyapunov Exponent & Universal Scaling",
        paragraphs: [
          "The thickness $w_n$ and flux density $F_n$ of successive subrings scale exponentially according to the principal Lyapunov exponent $\\gamma$:",
          "In the Fourier $(u, v)$ interferometric domain, the $n=1$ subring produces a damped sinusoidal ripple with period $(u^2 + v^2)^{1/2} = 1/d_{\\text{ring}}$, which can be decoupled from the diffuse $n=0$ accretion disk."
        ],
        equationLatex: "w_n \\approx w_0 \\, e^{-n\\gamma}, \\qquad F_n \\approx F_0 \\, e^{-n\\gamma}, \\quad \\text{where } \\gamma = \\oint \\sqrt{\\mathcal{R}(r)}\\, dr",
        equationCaption: "Equation 1: Exponential thinning of Kerr black hole photon subrings governed by fractional Lyapunov damping."
      },
      {
        id: "space-vlbi",
        title: "3. Space-VLBI Feasibility (Moon / L2 Baselines)",
        paragraphs: [
          "While ground-based millimeter VLBI is limited to baselines $B \\le 10,000\\text{ km}$ ($~20\\,\\mu\\text{as}$ resolution at 345 GHz), deploying a 3-meter sub-millimeter dish to the Lunar surface or Sun-Earth L2 creates baselines up to $B \\approx 384,000\\text{ km}$, yielding angular resolution down to $0.5\\,\\mu\\text{as}$, allowing clean isolation of the $n=1$ subring."
        ]
      }
    ],
    dataAvailability: "General relativistic magnetohydrodynamic (GRMHD) code snapshots and synthetic HDF5 $(u,v)$ visibilities are hosted on the Harvard Dataverse.",
    acknowledgments: "Supported by National Science Foundation Award AST-2034306 and the Event Horizon Telescope Collaboration."
  }
];
