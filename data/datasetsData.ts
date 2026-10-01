export interface OpenDataset {
  id: string;
  title: string;
  provider: string;
  category: "Exoplanets" | "Infrared Astronomy" | "Astrometry" | "Solar Telemetry" | "Gravitational Waves" | "Planetary Geology";
  format: string;
  size: string;
  license: string;
  description: string;
  apiEndpoint: string;
  sampleQuery: string;
  keyFields: string[];
}

export const datasetsData: OpenDataset[] = [
  {
    id: "nasa-exoplanet-archive",
    title: "NASA Exoplanet Archive Confirmed Planets Table",
    provider: "NASA Exoplanet Science Institute (NExScI) / Caltech",
    category: "Exoplanets",
    format: "TAP / VO / CSV / JSON",
    size: "5,680+ Confirmed Planets (125+ parameters)",
    license: "Public Domain / CC0 NASA Open Data",
    description: "The primary repository of confirmed exoplanets, Kepler/TESS candidates, planetary radii, orbital semi-major axes, stellar effective temperatures, and stellar metallicity parameters.",
    apiEndpoint: "https://exoplanetarchive.ipac.caltech.edu/TAP/sync",
    sampleQuery: "SELECT pl_name, hostname, pl_orbper, pl_rade, pl_masse, st_teff FROM ps WHERE default_flag=1",
    keyFields: ["pl_name", "hostname", "pl_orbper (days)", "pl_rade (Earth Radii)", "pl_bmasse (Earth Masses)", "st_teff (Kelvin)"]
  },
  {
    id: "mast-jwst-archive",
    title: "Mikulski Archive for Space Telescopes (MAST) — JWST Public Surveys",
    provider: "Space Telescope Science Institute (STScI) / NASA / ESA",
    category: "Infrared Astronomy",
    format: "FITS (Flexible Image Transport System), ASDF",
    size: "450+ Terabytes Public Products",
    license: "Public Domain (NASA / ESA)",
    description: "Fully calibrated Level 2b and Level 3 imaging mosaics and 1D/2D spectrographic data from the James Webb Space Telescope (JADES, CEERS, UNCOVER, NGDEEP, and Early Release Science programs).",
    apiEndpoint: "https://mast.stsci.edu/api/v0/invoke",
    sampleQuery: "mast:JWST.Filtered.Position?ra=53.15&dec=-27.80&radius=0.05",
    keyFields: ["target_name", "instrument_name", "filter", "t_min", "t_max", "s_ra", "s_dec", "dataURL"]
  },
  {
    id: "esa-gaia-dr3",
    title: "ESA Gaia Data Release 3 (Astrometric & Radial Velocity Catalog)",
    provider: "European Space Agency (ESA) & DPAC",
    category: "Astrometry",
    format: "FITS, CSV, Parquet, TAP",
    size: "1.8 Billion Stars (Astrometry & Photometry)",
    license: "Creative Commons CC BY-SA 3.0 IGO",
    description: "Unprecedented 3D mapping of the Milky Way galaxy containing precise five-parameter astrometric solutions (positions, parallaxes, proper motions) for over 1.46 billion stars and 33 million radial velocities.",
    apiEndpoint: "https://gea.esac.esa.int/tap-server/tap/sync",
    sampleQuery: "SELECT TOP 100 source_id, ra, dec, parallax, pmra, pmdec, radial_velocity, phot_g_mean_mag FROM gaiadr3.gaia_source WHERE parallax > 10",
    keyFields: ["source_id", "parallax (mas)", "pmra (mas/yr)", "pmdec (mas/yr)", "radial_velocity (km/s)", "phot_g_mean_mag"]
  },
  {
    id: "gwosc-gravitational-wave",
    title: "Gravitational Wave Open Science Center (GWOSC) Strain Data",
    provider: "LIGO Laboratory / Virgo Collaboration / KAGRA",
    category: "Gravitational Waves",
    format: "HDF5, GWF, NumPy, txt",
    size: "Strain Time Series @ 4kHz & 16kHz across O1-O4 runs",
    license: "Open Data License (LSC)",
    description: "Calibrated strain time-series data around confirmed compact binary coalescences (GWTC-1, GWTC-2, GWTC-3 catalogs) and continuous stochastic background runs.",
    apiEndpoint: "https://gwosc.org/eventapi/json/GWTC-3-confident/",
    sampleQuery: "GET https://gwosc.org/eventapi/json/allevents/",
    keyFields: ["name", "GPS_start", "mass_1_source", "mass_2_source", "luminosity_distance_Mpc", "far_Hz", "strain_url"]
  },
  {
    id: "nasa-pds-mars2020",
    title: "NASA Planetary Data System (PDS) — Mars 2020 Perseverance Science Data",
    provider: "NASA JPL Planetary Data System Geosciences Node",
    category: "Planetary Geology",
    format: "PDS4 XML/VICAR/IMG/TIFF",
    size: "12+ Terabytes Raw & Calibrated Rover Products",
    license: "Public Domain / NASA Open Science",
    description: "Sub-surface ground penetrating radar scans (RIMFAX), high-resolution multispectral Mastcam-Z stereo panoramas, SuperCam laser spectra, and SHERLOC deep UV Raman scans from Jezero Crater.",
    apiEndpoint: "https://pds-geosciences.wustl.edu/missions/mars2020/",
    sampleQuery: "PDS_Query?instrument=PIXL&sol_range=001-1100&product_type=EDR",
    keyFields: ["sol_number", "instrument_id", "filter_wavelength", "latitude", "longitude", "sample_tube_serial"]
  }
];
