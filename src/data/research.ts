import { projects } from "./projects";
import type { ResearchArea } from "./types";

const withTag = (...tags: string[]) =>
  projects.filter((p) => p.tags.some((t) => tags.some((x) => t.startsWith(x)))).map((p) => p.slug);
const withTheme = (theme: string) => projects.filter((p) => p.theme === theme).map((p) => p.slug);

/** The research system in the orbit section. "Core" areas are backed by
 *  finished studies, "Platform" is the tooling under all of them, and a
 *  "Direction" is where the work is heading, with no study claimed. */
export const research: ResearchArea[] = [
  {
    id: "forest-carbon",
    title: "Forest Carbon",
    category: "Biomass",
    status: "Core",
    summary:
      "How much carbon a forest holds, and how much it loses when it burns or dries out. For northern KP I got about 151 Tg of above-ground biomass from GEDI lidar (124 to 178), and I mapped the canopy lost to the Sherani fire and to the Harz droughts.",
    methods: ["GEDI biomass upscaling", "Random Forest", "Blocked spatial validation", "Burn severity"],
    data: ["GEDI lidar", "Sentinel-2", "Sentinel-1", "Hansen forest change"],
    applications: ["Biomass stock", "Fire and drought damage", "Forest carbon accounting"],
    studies: withTheme("Forests & fire"),
  },
  {
    id: "land-systems",
    title: "Land and Carbon",
    category: "Change",
    status: "Core",
    summary:
      "Thirty years of land-cover change and the carbon that went with it: Lahore first, then every district in Pakistan, then the coastal mangroves, where two global maps disagree on whether they grew or shrank.",
    methods: ["Random Forest classification", "IPCC Tier 1 carbon", "InVEST", "Design-based accuracy"],
    data: ["Landsat archive, 1993 to 2023", "GLC-FCS30D"],
    applications: ["Urban expansion", "Carbon accounting", "Blue carbon"],
    studies: withTheme("Land change & carbon"),
  },
  {
    id: "insar",
    title: "InSAR",
    category: "Ground motion",
    status: "Core",
    summary:
      "Measuring how the ground moves. In Quetta the valley floor is sinking by 12 to 19 cm a year, and I found the rate you report depends a lot on which interferograms you put into the time series.",
    methods: ["LiCSBAS time series", "Interferogram network choice", "GNSS comparison"],
    data: ["Sentinel-1 (COMET LiCSAR)", "GNSS", "GRACE"],
    applications: ["Subsidence", "Groundwater loss", "Buildings at risk"],
    studies: projects.filter((p) => p.tags.includes("InSAR time series")).map((p) => p.slug),
  },
  {
    id: "geohazards",
    title: "Geohazards",
    category: "Slopes",
    status: "Direction",
    summary:
      "Where I want to take InSAR next: slope movement and landslides in the northern mountains, starting with the Karakoram Highway. No study yet.",
    methods: ["InSAR time series", "Susceptibility modelling", "Testing on unseen years"],
    data: ["Sentinel-1 SLC", "Elevation models", "Landslide inventories"],
    applications: ["Landslide susceptibility", "Highway corridors", "Early warning"],
    studies: [],
  },
  {
    id: "water",
    title: "Water and Drought",
    category: "Extremes",
    status: "Core",
    summary:
      "Where I started: flood mapping in Layyah, a 44-year drought record for Tharparkar, soil moisture worked out three ways, and a glacier-fed river with no gauge. The floods taught me to test a model on events it has never seen.",
    methods: ["SAR flood mapping", "SPI with zero-inflated fit", "OPTRAM and TOTRAM", "HBV and LSTM"],
    data: ["Sentinel-1", "CHIRPS", "ERA5-Land", "Landsat thermal"],
    applications: ["Flood extent", "Drought monitoring", "Streamflow"],
    studies: [...withTheme("Floods"), ...withTheme("Drought & soil moisture"), ...withTheme("Hydrology")],
  },
  {
    id: "geo-ai",
    title: "Geospatial AI",
    category: "Modelling",
    status: "Core",
    summary:
      "I use machine learning a lot, but I always score it on places or years it never saw. A random split makes a model look better than it is.",
    methods: ["Random Forest", "U-Net", "LSTM", "Held-out years and places"],
    data: ["Global Flood Database events", "GEDI footprints", "Labelled land-cover samples"],
    applications: ["Biomass mapping", "Flood susceptibility", "Land-cover classification"],
    studies: withTag("Random Forest", "Machine Learning", "CA-Markov", "LSTM", "U-Net"),
  },
  {
    id: "gee",
    title: "Google Earth Engine",
    category: "Platform",
    status: "Platform",
    summary:
      "Most of my studies run in Earth Engine and the scripts are public, so you can rerun them. The largest run covered all 864,256 km² of Pakistan at 30 m.",
    methods: ["Server-side pipelines", "Reproducible exports", "Operator audits"],
    data: ["The full Earth Engine catalogue"],
    applications: ["National-scale analysis", "Open, checkable results"],
    studies: withTag("Google Earth Engine"),
  },
];
