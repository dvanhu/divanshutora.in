export interface Mission {
  slug: string;
  title: string;
  agency: string;
  status: "Active" | "En Route" | "In Development" | "Extended Mission" | "Completed";
  launchDate: string;
  target: string;
  budget: string;
  orbitOrLocation: string;
  heroImage: string;
  tagline: string;
  description: string;
  objectives: string[];
  keyInstruments: { name: string; purpose: string; manufacturer: string }[];
  telemetry: { label: string; value: string }[];
  scientificMilestones: { year: string; event: string }[];
}

export const missionsData: Mission[] = [
  {
    slug: "artemis",
    title: "Artemis Lunar Exploration Program",
    agency: "NASA / ESA / JAXA / CSA",
    status: "Active",
    launchDate: "Nov 16, 2022 (Artemis I)",
    target: "Lunar South Pole (Shackleton Crater & Malapert Mountain)",
    budget: "$93 Billion (Estimated through 2025)",
    orbitOrLocation: "Cislunar & Near-Rectilinear Halo Orbit (NRHO)",
    heroImage: "https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?auto=format&fit=crop&w=1600&q=80",
    tagline: "Returning humanity to the Moon and establishing the foundation for crewed exploration to Mars.",
    description: "The Artemis campaign represents the modern vanguard of deep space exploration. Through the combined power of the Space Launch System (SLS) super heavy-lift rocket, the Orion crew spacecraft, commercial Human Landing Systems (SpaceX Starship HLS & Blue Origin Blue Moon), and the Gateway lunar outpost, Artemis establishes permanent human and robotic presence at the water-ice rich Lunar South Pole.",
    objectives: [
      "Confirm the distribution, depth, and isotopic extraction feasibility of lunar volatile water ice at permanently shadowed regions.",
      "Deploy the Lunar Gateway space station in Near-Rectilinear Halo Orbit for continuous deep-space telecommunications and staging.",
      "Conduct in-situ resource utilization (ISRU) to refine oxygen, hydrogen, and regolith-based structural shielding.",
      "Test long-duration life support, biological radiation countermeasures, and surface mobility systems as testing grounds for Mars transit."
    ],
    keyInstruments: [
      { name: "Optical Navigation Camera (OpNav)", purpose: "Autonomous optical triangulation using lunar horizon features", manufacturer: "NASA Goddard" },
      { name: "Orion Radiation Monitoring System", purpose: "Real-time ionizing galactic cosmic ray and solar energetic particle flux quantification", manufacturer: "Lockheed Martin / NASA" },
      { name: "VIPER Lunar Mass Spectrometer", purpose: "Volatiles identification in drill cores up to 1 meter depth", manufacturer: "NASA Ames Research Center" }
    ],
    telemetry: [
      { label: "Apogee (Artemis I)", value: "432,210 km from Earth" },
      { label: "SLS Block 1 Liftoff Thrust", value: "8.8 Million lbs (39.1 MN)" },
      { label: "Crew Capacity (Orion)", value: "4 Astronauts (up to 21 days active)" },
      { label: "Planned Surface Habitation", value: "Artemis Base Camp @ 89.9°S" }
    ],
    scientificMilestones: [
      { year: "2022", event: "Artemis I uncrewed 25.5-day flight around the Moon and successful high-speed atmospheric skip re-entry." },
      { year: "2025", event: "Artemis II crewed lunar flyby trajectory validation with 4 astronauts." },
      { year: "2026-2027", event: "Artemis III targeted crewed landing at the lunar South Pole permanently shadowed regions." }
    ]
  },
  {
    slug: "james-webb",
    title: "James Webb Space Telescope (JWST)",
    agency: "NASA / ESA / CSA",
    status: "Active",
    launchDate: "Dec 25, 2021",
    target: "Early Universe, Exoplanet Atmospheres, Stellar Nurseries",
    budget: "$10 Billion",
    orbitOrLocation: "Sun-Earth Lagrange Point 2 (L2) — 1.5 Million km from Earth",
    heroImage: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1600&q=80",
    tagline: "Unfolding the infrared universe to observe the first luminous glow after the Big Bang.",
    description: "JWST is the premier space observatory of the 21st century. Equipped with a 6.5-meter gold-coated beryllium primary mirror and a 5-layer tennis-court-sized sunshield, JWST operates at cryogenic temperatures below 50 Kelvin to detect redshifted light from galaxies formed less than 300 million years after the Big Bang.",
    objectives: [
      "Search for the earliest first-generation Population III stars and proto-galaxies that formed right after the cosmic Dark Ages.",
      "Determine how galaxies evolved from early irregular clumps into modern spiral and elliptical structures.",
      "Observe the birth of stars from within obscuring dust clouds in nebulae such as Carina and the Pillars of Creation.",
      "Perform transmission spectroscopy on exoplanetary atmospheres to detect molecular signatures (CO2, H2O, CH4, SO2, and potential biosignatures)."
    ],
    keyInstruments: [
      { name: "NIRCam (Near-Infrared Camera)", purpose: "High-resolution imaging from 0.6 to 5 microns with coronagraphic masks", manufacturer: "University of Arizona" },
      { name: "NIRSpec (Near-Infrared Spectrograph)", purpose: "Microshutter array enabling simultaneous spectroscopy of 100+ deep targets", manufacturer: "ESA / Airbus" },
      { name: "MIRI (Mid-Infrared Instrument)", purpose: "Mid-IR imaging and spectroscopy from 4.9 to 28.8 microns cooled to 6.7 K", manufacturer: "NASA JPL / European Consortium" },
      { name: "FGS/NIRISS", purpose: "Fine guidance sensor and wide-field slitless spectroscopy", manufacturer: "Canadian Space Agency" }
    ],
    telemetry: [
      { label: "Primary Mirror Diameter", value: "6.5 meters (21.3 ft)" },
      { label: "Operating Temperature (MIRI)", value: "6.7 Kelvin (-266.45°C)" },
      { label: "Sunshield Dimensions", value: "21.197 m × 14.162 m" },
      { label: "Wavelength Coverage", value: "0.6 to 28.3 μm (IR)" }
    ],
    scientificMilestones: [
      { year: "2022", event: "SMACS 0723 Deep Field release revealing gravitational lenses and galaxies at z > 13." },
      { year: "2023", event: "Definitive detection of CO2 and photochemically produced SO2 in exoplanet WASP-39b atmosphere." },
      { year: "2024", event: "Observation of JADES-GS-z14-0, a massive galaxy confirmed at redshift z = 14.32 (290 million years post-Big Bang)." }
    ]
  },
  {
    slug: "mars-perseverance",
    title: "Mars 2020 Perseverance & Sample Return",
    agency: "NASA JPL",
    status: "Active",
    launchDate: "July 30, 2020 (Landed Feb 18, 2021)",
    target: "Jezero Crater, Mars (18.38°N 77.58°E)",
    budget: "$2.7 Billion",
    orbitOrLocation: "Martian Surface — Neretva Vallis & Jezero Fan",
    heroImage: "https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?auto=format&fit=crop&w=1600&q=80",
    tagline: "Seeking signs of ancient microbial life and collecting sealed core samples for return to Earth.",
    description: "Perseverance is a car-sized robotic astrobiologist exploring Jezero Crater, an ancient Martian lake and river delta system that dried up over 3.5 billion years ago. The rover is equipped with an advanced coring drill, robotic sample caching assembly, and an array of spectrometers analyzing mineralogy and organic compounds.",
    objectives: [
      "Identify ancient habitable environments and search for morphological and chemical biosignatures in lacustrine sedimentary rocks.",
      "Collect and hermetically seal 38+ geologically diverse rock and regolith cores for Earth laboratory analysis.",
      "Demonstrate in-situ oxygen production from the thin Martian atmospheric CO2 via the MOXIE electrolysis instrument.",
      "Scout terrain and validate aerial planetary exploration using the Ingenuity Mars Helicopter (which achieved 72 historic flights)."
    ],
    keyInstruments: [
      { name: "SuperCam", purpose: "Laser-induced breakdown spectroscopy (LIBS) & Raman spectroscopy at distance", manufacturer: "LANL / CNES" },
      { name: "PIXL", purpose: "Micro-focus X-ray fluorescence spectrometer for sub-millimeter elemental mapping", manufacturer: "NASA JPL" },
      { name: "SHERLOC", purpose: "Deep UV Raman and fluorescence spectrometer for organic and mineral detection", manufacturer: "NASA JPL" },
      { name: "MOXIE", purpose: "Solid oxide electrolysis converting CO2 into breathable O2", manufacturer: "MIT Haystack Observatory" }
    ],
    telemetry: [
      { label: "Total Distance Traversed", value: "31.4+ km across Jezero" },
      { label: "Sample Tubes Filled", value: "25+ Hermetically Sealed Cores" },
      { label: "Oxygen Generated (MOXIE)", value: "122 grams (16 operational runs)" },
      { label: "Ingenuity Flight Record", value: "72 Flights (128.8 minutes aloft)" }
    ],
    scientificMilestones: [
      { year: "2021", event: "Successful touch-down using Terrain-Relative Navigation & Sky Crane descent system." },
      { year: "2022", event: "First sealed igneous and mudstone core samples collected in the 'South Séítah' and delta front." },
      { year: "2024", event: "Discovery of 'Cheyava Falls' rock with potential biosignature organic carbon and chemical reaction reduction spots." }
    ]
  },
  {
    slug: "europa-clipper",
    title: "Europa Clipper Mission",
    agency: "NASA JPL / APL",
    status: "En Route",
    launchDate: "Oct 14, 2024",
    target: "Jupiter's Moon Europa (Global Subsurface Ocean)",
    budget: "$5.2 Billion",
    orbitOrLocation: "Jovian Orbit with 49 Low-Altitude Flybys (25 km closest approach)",
    heroImage: "https://images.unsplash.com/photo-1545156521-77bd85671d30?auto=format&fit=crop&w=1600&q=80",
    tagline: "Investigating the habitability of a vast liquid ocean hiding beneath Europa's icy shell.",
    description: "Europa Clipper is the largest planetary spacecraft NASA has ever built for a planetary mission. Spanning more than 30 meters with its solar arrays unfurled, Clipper will execute nearly 50 close flybys of Europa to map its ice crust thickness, sample atmospheric plumes, and analyze the saline ocean beneath.",
    objectives: [
      "Determine the thickness of Europa's ice shell and whether subsurface water pockets exist within the ice layer.",
      "Investigate the composition and salinity of the global liquid ocean and its chemical interactions with the rocky seafloor.",
      "Characterize the surface geology, chaos terrain, tectonic ridges, and active cryovolcanic venting regions.",
      "Evaluate the ocean's potential to host living organisms (energy sources, oxidants, hydrothermal vents, bio-essential elements)."
    ],
    keyInstruments: [
      { name: "REASON (Radar for Europa Assessment)", purpose: "Dual-frequency ice-penetrating radar probing up to 30 km deep", manufacturer: "UT Austin / JPL" },
      { name: "MASPEX (Mass Spectrometer)", purpose: "High-resolution atmospheric and gas plume chemical fingerprinting", manufacturer: "SwRI" },
      { name: "MISE (Imaging Spectrometer)", purpose: "Near-infrared mapping of salts, ices, and organic surface compounds", manufacturer: "JPL" },
      { name: "Europa-UVS", purpose: "Ultraviolet spectrograph to detect and map water vapor plumes", manufacturer: "SwRI" }
    ],
    telemetry: [
      { label: "Spacecraft Span (Arrays)", value: "30.5 meters (100 feet)" },
      { label: "Jupiter Arrival Date", value: "April 2030 (after Mars/Earth gravity assists)" },
      { label: "Estimated Ocean Depth", value: "60 to 150 km (2x Earth's water volume)" },
      { label: "Radiation Shielding", value: "Titanium Vault (9.2 mm thick walls)" }
    ],
    scientificMilestones: [
      { year: "2024", event: "Successful launch aboard SpaceX Falcon Heavy from Kennedy Space Center Pad 39A." },
      { year: "2025", event: "Mars Gravity Assist trajectory maneuver." },
      { year: "2030", event: "Jupiter Orbit Insertion (JOI) and commencement of science flybys." }
    ]
  },
  {
    slug: "voyager",
    title: "Voyager 1 & 2 Interstellar Mission",
    agency: "NASA JPL",
    status: "Extended Mission",
    launchDate: "Aug 20 & Sep 5, 1977",
    target: "Interstellar Space / Heliopause Boundary",
    budget: "$865 Million (Primary mission)",
    orbitOrLocation: "Interstellar Medium (Voyager 1 @ >163 AU; Voyager 2 @ >136 AU)",
    heroImage: "https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?auto=format&fit=crop&w=1600&q=80",
    tagline: "Humankind's most distant emissaries journeying into the pristine interstellar medium.",
    description: "Launched in 1977, Voyager 1 and 2 transformed our understanding of the outer solar system before crossing the heliopause—the magnetic boundary where the solar wind gives way to the interstellar interstellar gas of the Milky Way.",
    objectives: [
      "Perform close reconnaissance of Jupiter, Saturn, Uranus, Neptune, and 48 of their diverse moons.",
      "Determine the boundary and magnetic geometry of the solar heliosphere and interstellar magnetic fields.",
      "Measure pristine Galactic Cosmic Ray spectra unshielded by the Sun's magnetic heliospheric bubble.",
      "Carry the Golden Record—a time capsule of Earth's sounds, languages, music, and scientific diagrams—across deep galactic time."
    ],
    keyInstruments: [
      { name: "Magnetometer (MAG)", purpose: "Interstellar magnetic field vector and magnitude measurements", manufacturer: "NASA Goddard" },
      { name: "Cosmic Ray System (CRS)", purpose: "High-energy interstellar nuclei and galactic proton detection", manufacturer: "Caltech" },
      { name: "Low-Energy Charged Particle (LECP)", purpose: "Plasma drift velocity and particle energy spectrum analysis", manufacturer: "JHU APL" },
      { name: "Radioisotope Thermoelectric Generators (RTG)", purpose: "Plutonium-238 decay providing power over 48+ continuous years", manufacturer: "US DOE" }
    ],
    telemetry: [
      { label: "Voyager 1 Distance", value: "24.4+ Billion km (163.2 AU)" },
      { label: "Light Travel Time (One Way)", value: "22 Hours 38 Minutes" },
      { label: "Speed relative to Sun", value: "17.0 km/s (38,000 mph)" },
      { label: "Golden Record Lifetime", value: "> 1 Billion Years in vacuum" }
    ],
    scientificMilestones: [
      { year: "1979-1989", event: "Grand Tour exploration of Jupiter, Saturn, Uranus, and Neptune." },
      { year: "2012", event: "Voyager 1 crosses the heliopause into interstellar space at 121.6 AU." },
      { year: "2018", event: "Voyager 2 enters interstellar space, confirming plasma density jumps." }
    ]
  },
  {
    slug: "roman-space-telescope",
    title: "Nancy Grace Roman Space Telescope",
    agency: "NASA Goddard / STScI",
    status: "In Development",
    launchDate: "Targeting May 2027",
    target: "Dark Energy, Exoplanet Microlensing, Infrared Survey",
    budget: "$3.6 Billion",
    orbitOrLocation: "Sun-Earth L2 Halo Orbit",
    heroImage: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=1600&q=80",
    tagline: "A panoramic Hubble-sharp view 100 times larger to map cosmic structure and hunt rogue exoplanets.",
    description: "The Nancy Grace Roman Space Telescope is NASA's next-generation astrophysics flagship observatory. With a 2.4-meter telescope and an unprecedented 300-megapixel Wide Field Instrument, Roman provides the same razor-sharp clarity as Hubble but with a field of view 100 times greater.",
    objectives: [
      "Measure the cosmic expansion rate and equation of state of Dark Energy using Type Ia supernovae and baryon acoustic oscillations.",
      "Conduct a colossal gravitational microlensing survey to discover thousands of cold exoplanets, including free-floating rogue worlds.",
      "Demonstrate high-contrast starlight suppression via a state-of-the-art Coronagraph Instrument to image nearby exoplanetary giants.",
      "Construct high-density cosmological maps containing hundreds of millions of galaxies across cosmic time."
    ],
    keyInstruments: [
      { name: "Wide Field Instrument (WFI)", purpose: "300.8-megapixel array of 18 Teledyne H4RG-10 infrared detectors", manufacturer: "NASA Goddard / Ball Aerospace" },
      { name: "CGI (Coronagraph Instrument)", purpose: "Active wavefront control with deformable mirrors for 10^-9 starlight suppression", manufacturer: "NASA JPL" }
    ],
    telemetry: [
      { label: "Primary Mirror Diameter", value: "2.4 meters (Hubble class)" },
      { label: "Field of View", value: "0.281 deg² (100× larger than Hubble WFC3)" },
      { label: "Detector Count", value: "300,800,000 active pixels" },
      { label: "Data Volume", value: "~1.4 Terabytes compressed per day" }
    ],
    scientificMilestones: [
      { year: "2024", event: "Integration of primary optical assembly and payload thermal vacuum testing." },
      { year: "2026", event: "Full spacecraft observatory integration and launch environmental qualification." },
      { year: "2027", event: "Launch aboard Falcon Heavy to Sun-Earth L2." }
    ]
  }
];
