export interface TeamMember {
  name: string;
  role: string;
  discipline: string;
  institution: string;
  image: string;
  bio: string;
  publicationsCount: number;
  highlight: string;
}

export const teamData: TeamMember[] = [
  {
    name: "Dr. Eleanor Vance, Ph.D.",
    role: "Director of Observational Cosmology",
    discipline: "Early Universe & High-Redshift Galaxies",
    institution: "Harvard Center for Astrophysics / JWST Science Working Group",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80",
    bio: "Lead Investigator on high-redshift galaxy formation surveys with NIRSpec. Recipient of the Breakthrough New Horizons in Physics Prize for confirming galaxy formation within 300 Myr of the Big Bang.",
    publicationsCount: 118,
    highlight: "Discovered JADES-GS-z14-0 (Redshift z = 14.32)"
  },
  {
    name: "Prof. Marcus Thorne, D.Sc.",
    role: "Chair of Theoretical Astrophysics",
    discipline: "General Relativity & Black Hole Thermodynamics",
    institution: "Harvard Center for Astrophysics / Institute for Advanced Study",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
    bio: "Theoretical physicist specializing in Kerr black hole photon ring analytics, spacetime singularities, and quantum information holographic bounds.",
    publicationsCount: 164,
    highlight: "Formulated the higher-order photon ring interferometric scaling theorems"
  },
  {
    name: "Dr. Maya Lin, Ph.D.",
    role: "Principal Astrobiologist",
    discipline: "Ocean Worlds & Prebiotic Chemistry",
    institution: "Harvard Center for Astrophysics / NASA JPL Affiliate",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80",
    bio: "Geochemist investigating hydrothermal vent energetic kinetics on Enceladus, Europa, and Titan. Co-investigator on the Europa Clipper MASPEX spectrometer.",
    publicationsCount: 82,
    highlight: "Published the quantification of dissolved phosphorus ions in Enceladus's cryovolcanic plume"
  },
  {
    name: "Dr. Alistair Chen, Ph.D.",
    role: "Head of Exoplanetary Science",
    discipline: "Atmospheric Transmission Spectroscopy",
    institution: "Harvard Center for Astrophysics / Exoplanet Science Center",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80",
    bio: "Specialist in atmospheric retrieval algorithms and photochemistry of sub-Neptunes and terrestrial exoplanets orbiting M-dwarf host stars.",
    publicationsCount: 94,
    highlight: "Co-discovered sulfur dioxide photochemistry in WASP-39b atmosphere"
  }
];
