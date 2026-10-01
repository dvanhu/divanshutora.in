export interface NewsArticle {
  id: string;
  title: string;
  date: string;
  category: "Discovery" | "Mission Update" | "Observatory News" | "APOD Highlight";
  image: string;
  summary: string;
  content: string;
  tags: string[];
}

export const newsData: NewsArticle[] = [
  {
    id: "jwst-unveils-cosmic-nurseries",
    title: "JWST Resolves Protostellar Jets and Hidden Disks in the Tarantula Nebula",
    date: "October 1, 2026",
    category: "Discovery",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1600&q=80",
    summary: "New infrared mosaic images capture hundreds of embedded proto-stars and high-velocity molecular outflows within the 30 Doradus starburst complex.",
    content: "Operating in the Large Magellanic Cloud at a distance of 160,000 light-years, the 30 Doradus region provides astronomers with our closest laboratory for understanding the extreme starburst environments that dominated the early universe. Using NIRCam and MIRI, astronomers mapped shock fronts created by supersonic stellar winds colliding with cold molecular clouds, revealing unexpected isotopic fractionation in interstellar polycyclic aromatic hydrocarbons.",
    tags: ["JWST", "Star Formation", "Infrared", "Nebulae"]
  },
  {
    id: "perseverance-cheyava-falls",
    title: "NASA's Perseverance Rover Analyzes Compelling Potential Biosignature in Jezero Rock Core",
    date: "September 24, 2026",
    category: "Mission Update",
    image: "https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?auto=format&fit=crop&w=1600&q=80",
    summary: "Microscopic 'leopard spots' containing iron and phosphate in the 'Cheyava Falls' rock point to ancient chemical reduction reactions reminiscent of microbial fossilization on Earth.",
    content: "While exploring the northern margin of the Neretva Vallis ancient river valley, Perseverance's SHERLOC and PIXL instruments detected millimeter-scale halos surrounding black iron-phosphate minerals embedded in reddish hematite rock. On Earth, these reaction rims frequently form when anaerobic microbes utilize iron and sulfate reductions. Further confirmation awaits the Mars Sample Return mission.",
    tags: ["Mars 2020", "Perseverance", "Astrobiology", "Jezero Crater"]
  },
  {
    id: "rubin-first-light-preparations",
    title: "Vera C. Rubin Observatory Integrates 3.2-Gigapixel Camera onto 8.4-Meter Telescope",
    date: "September 15, 2026",
    category: "Observatory News",
    image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=1600&q=80",
    summary: "The world's largest digital optical survey camera completes cryogenic vacuum chilling on Cerro Pachón, gearing up for the 10-year Legacy Survey of Space and Time.",
    content: "Weighing 3 tons and sporting a focal plane of 201 custom-designed CCD sensors cooled to -100°C, the LSST Camera has been hoisted to the telescope top end in Chile. Once commissioning finishes, the telescope will scan the Southern Hemisphere sky every three nights, creating a movie of the dynamic cosmos and alerting astrophysicists to millions of supernovae, asteroid flybys, and variable stars in real time.",
    tags: ["Rubin Observatory", "LSST", "Sky Surveys", "Dark Energy"]
  },
  {
    id: "apod-pillar-creation-deep",
    title: "Astronomy Picture of the Day: The Pillars of Creation in Multi-Wavelength Splendor",
    date: "September 08, 2026",
    category: "APOD Highlight",
    image: "https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?auto=format&fit=crop&w=1600&q=80",
    summary: "A composite view blending Hubble optical and Webb mid-infrared data reveals dense columns of interstellar gas sculpted by ultraviolet stellar radiation.",
    content: "Towering 4 to 5 light-years in height within the Eagle Nebula (Messier 16), these majestic columns of cold molecular hydrogen and dust are actively giving birth to new stars. In Webb's mid-infrared gaze, the dust itself glows softly in orange and amber hues, while young protostars with energetic bipolar jets appear like fiery rubies embedded in the fingertips of the cosmic pillars.",
    tags: ["APOD", "Eagle Nebula", "Hubble", "JWST"]
  }
];
