export interface GlossaryTerm {
  term: string;
  category: "Astrophysics" | "Cosmology" | "Orbital Mechanics" | "Instrumentation" | "Planetary Science";
  definition: string;
  formula?: string;
  example: string;
}

export const glossaryData: GlossaryTerm[] = [
  {
    term: "Accretion Disk",
    category: "Astrophysics",
    definition: "A rotating flattened structure of gas, plasma, and dust in orbit around a massive central body such as a protostar, white dwarf, neutron star, or black hole, heated by gravitational shear friction.",
    formula: "L_{acc} = \\eta \\dot{M} c^2",
    example: "The supermassive black hole M87* is fueled by a relativistic accretion disk emitting intense synchrotron radiation."
  },
  {
    term: "Albedo",
    category: "Planetary Science",
    definition: "The fraction of incident solar electromagnetic radiation reflected by a planetary body's surface or atmosphere, measured on a dimensionless scale from 0 (perfect absorber) to 1 (perfect reflector).",
    formula: "A = \\frac{\\Phi_{reflected}}{\\Phi_{incident}}",
    example: "Enceladus boasts an extraordinary geometric albedo of 0.99 due to its freshly deposited, pristine water-ice surface."
  },
  {
    term: "Astronomical Unit (AU)",
    category: "Orbital Mechanics",
    definition: "A standardized unit of length defined as exactly 149,597,870,700 meters (~149.6 million km), representing the mean distance from the center of Earth to the center of the Sun.",
    formula: "1 \\text{ AU} = 1.495978707 \\times 10^{11} \\text{ m}",
    example: "Voyager 1 is currently operating at an interstellar distance exceeding 163 AU from the Sun."
  },
  {
    term: "Baryon Acoustic Oscillations (BAO)",
    category: "Cosmology",
    definition: "Periodic fluctuations in the density of visible baryonic matter caused by acoustic sound waves traveling through the hot relativistic plasma of the early universe prior to recombination at z ≈ 1100.",
    formula: "r_s = \\int_0^{t_{rec}} \\frac{c_s(t)}{a(t)} dt",
    example: "Surveys like DESI use the 150-megaparsec BAO sound horizon as a cosmological standard ruler to map dark energy."
  },
  {
    term: "Chandrasekhar Limit",
    category: "Astrophysics",
    definition: "The maximum mass possible for a stable, electron-degenerate white dwarf star before gravitational collapse overcomes electron degeneracy pressure, triggering a Type Ia supernova or collapse into a neutron star.",
    formula: "M_{Ch} \\approx 1.44 M_\\odot",
    example: "Carbon-oxygen white dwarfs in binary systems that accrete companion mass beyond 1.44 solar masses explode as standard candle Type Ia supernovae."
  },
  {
    term: "Coronagraph",
    category: "Instrumentation",
    definition: "A specialized optical device integrated inside astronomical telescopes designed to occult (block) blinding direct light from a host star so that faint orbiting exoplanets or circumstellar debris disks can be resolved.",
    example: "The Nancy Grace Roman Space Telescope utilizes an active deformable mirror coronagraph capable of 10⁻⁹ starlight suppression."
  },
  {
    term: "Event Horizon",
    category: "Astrophysics",
    definition: "The boundary surface in spacetime enclosing a black hole singularity beyond which the escape velocity exceeds the speed of light, making inward causal trajectories irreversible.",
    formula: "R_s = \\frac{2GM}{c^2}",
    example: "The Schwarzschild event horizon radius of Sagittarius A* (4.15 million solar masses) spans approximately 12.3 million kilometers."
  },
  {
    term: "Gravitational Lensing",
    category: "Cosmology",
    definition: "The deflection of electromagnetic radiation around massive foreground galaxies, galaxy clusters, or dark matter halos in accordance with general relativity, producing magnified arcs, multiple images, and Einstein rings.",
    formula: "\\theta_E = \\sqrt{\\frac{4GM}{c^2}\\frac{D_{LS}}{D_L D_S}}",
    example: "JWST deep field SMACS 0723 uses the immense mass of a foreground galaxy cluster to magnify background galaxies formed 13.1 billion years ago."
  },
  {
    term: "Heliopause",
    category: "Orbital Mechanics",
    definition: "The theoretical outer boundary of the heliosphere where the outward dynamic pressure of the solar wind balances the inward pressure of the local interstellar medium (LISM).",
    example: "Voyager 1 crossed the heliopause into pristine interstellar space in August 2012 at 121.6 AU."
  },
  {
    term: "Lagrange Points",
    category: "Orbital Mechanics",
    definition: "Five equilibrium positions in an orbital configuration where the gravitational forces of two large bodies (e.g., Earth and Sun) combine with the centrifugal force to create a stable or quasi-stable parking location for a smaller mass.",
    example: "The James Webb Space Telescope orbits the Sun-Earth L2 Lagrange point 1.5 million kilometers behind Earth."
  },
  {
    term: "Redshift (z)",
    category: "Cosmology",
    definition: "The fractional displacement of spectral absorption or emission lines toward longer wavelengths caused by cosmological metric expansion, relativistic Doppler velocity, or intense gravitational potential wells.",
    formula: "z = \\frac{\\lambda_{obs} - \\lambda_{emit}}{\\lambda_{emit}} = \\frac{a(t_{obs})}{a(t_{emit})} - 1",
    example: "Galaxy JADES-GS-z14-0 was observed at z = 14.32, shifting its ultraviolet Lyman-break emission into the infrared spectrum."
  },
  {
    term: "Transit Photometry",
    category: "Astrophysics",
    definition: "An observational method that detects exoplanets by measuring periodic, minute dips in the total luminous flux received from a star as an orbiting planet eclipses a portion of the stellar disk.",
    formula: "\\frac{\\Delta F}{F} \\approx \\left(\\frac{R_p}{R_\\star}\\right)^2",
    example: "NASA's Kepler and TESS missions used transit photometry to discover thousands of planetary systems."
  }
];
