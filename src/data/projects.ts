import raw from "./projects.json";
import type { Direction, Project } from "./types";

export const projects = raw as Project[];

export const bySlug = (slug: string): Project | undefined => projects.find((p) => p.slug === slug);

/** The thesis leads the gallery; these follow it as full-width scenes. The
 *  rest are reachable from the index below them. */
export const FEATURED = "lahore-lulc-carbon";
/** The featured study is shown under the thesis's own framing. */
export const FEATURED_TITLE = "Long-term land-cover change and carbon stock estimation in Lahore";
/** Its cover: the district's land cover, epoch by epoch, in one strip. */
export const FEATURED_COVER = "img/hero-lahore-1920.webp";
export const SELECTED = [
  "kp-forest-biomass",
  "quetta-insar-subsidence",
  "pakistan-lulc-carbon",
  "harz-drought-dieback",
];

/** One colour per study theme, drawn from what the theme is about. Always
 *  shown beside the theme's name, never as the only cue. */
export const THEME_COLOR: Record<string, string> = {
  Floods: "var(--water)",
  "Drought & soil moisture": "var(--ochre)",
  "Land change & carbon": "var(--veg)",
  "SAR methods": "var(--slate)",
  "Forests & fire": "var(--earth)",
  Hydrology: "#2a8f86",
};

/** Sensors and archives, as opposed to methods and tools. Used to split a
 *  study's tags into "data" and "methods" on its page. */
const DATASETS = new Set([
  "Sentinel-1 SAR",
  "Sentinel-2",
  "Landsat",
  "Landsat 8/9",
  "GLC-FCS30D",
  "GPM IMERG",
  "CHIRPS",
  "ERA5-Land",
  "MODIS",
  "GRDC-Caravan",
  "GEDI lidar",
  "Sen1Floods11",
  "Hansen GFC",
  "COMET LiCSAR",
  "Open Buildings",
  "GRACE",
]);
const TOOLS = new Set(["Google Earth Engine", "Python", "QGIS", "Streamlit"]);

export function splitTags(p: Project) {
  return {
    data: p.tags.filter((t) => DATASETS.has(t)),
    methods: p.tags.filter((t) => !DATASETS.has(t) && !TOOLS.has(t)),
    tools: p.tags.filter((t) => TOOLS.has(t)),
  };
}

/** Studies linked to this one, strongest bond first: a shared method or
 *  sensor (ignoring tags every study has), then a shared theme. */
export function linkedStudies(p: Project): { slug: string; why: string }[] {
  const count = new Map<string, number>();
  projects.forEach((q) => q.tags.forEach((t) => count.set(t, (count.get(t) ?? 0) + 1)));
  const generic = (t: string) => (count.get(t) ?? 0) >= projects.length * 0.6;
  const out: { slug: string; why: string; w: number }[] = [];
  for (const q of projects) {
    if (q.slug === p.slug) continue;
    const shared = p.tags.filter((t) => !generic(t) && q.tags.includes(t));
    if (shared.length) out.push({ slug: q.slug, why: `Shares ${shared.join(", ")}`, w: 2 + shared.length });
    else if (q.theme === p.theme) out.push({ slug: q.slug, why: `Same theme: ${p.theme}`, w: 1 });
  }
  return out.sort((a, b) => b.w - a.w).map(({ slug, why }) => ({ slug, why }));
}

/** How many studies used each sensor. Counted, not typed in, so the numbers
 *  on the page can never drift from the studies themselves. */
export function sensorUse(): { name: string; count: number }[] {
  const names: [string, (t: string) => boolean][] = [
    ["Sentinel-1 SAR", (t) => t === "Sentinel-1 SAR"],
    ["Sentinel-2 MSI", (t) => t === "Sentinel-2"],
    ["Landsat archive", (t) => t.startsWith("Landsat")],
    ["Rainfall and reanalysis", (t) => ["CHIRPS", "ERA5-Land", "GPM IMERG"].includes(t)],
    ["Global land cover", (t) => t === "GLC-FCS30D"],
  ];
  return names.map(([name, test]) => ({
    name,
    count: projects.filter((p) => p.tags.some(test)).length,
  }));
}

/** Where the work is going next. These are open questions, labelled as such
 *  everywhere they appear, and never counted as studies. */
export const directions: Direction[] = [
  {
    id: "biomass-change",
    kind: "Research direction",
    title: "Biomass change, not just biomass stock",
    question:
      "My KP estimate is a stock at one date. Can repeat GEDI shots and Sentinel-1 show how much carbon those forests lose and regain from year to year, and catch losses like Sherani that the global forest-loss maps missed?",
    buildsOn: ["kp-forest-biomass", "sherani-chilgoza-fire", "harz-drought-dieback"],
    methods: ["GEDI time series", "Radar backscatter change", "Blocked spatial validation"],
    data: ["GEDI L4A", "Sentinel-1", "Sentinel-2"],
  },
  {
    id: "geotechnics",
    kind: "Research direction",
    title: "Landslides in the northern mountains",
    question:
      "Can InSAR deformation, radar soil moisture and terrain predict where slopes fail, if the model is tested on landslides from years it never saw?",
    buildsOn: ["quetta-insar-subsidence", "layyah-s1-soil-moisture", "layyah-flood-monitor"],
    methods: ["InSAR time series", "Susceptibility modelling", "Testing on unseen years"],
    data: ["Sentinel-1 SAR", "Digital elevation models", "Landslide inventories"],
  },
  {
    id: "kkh",
    kind: "Research direction",
    title: "Ground movement along the Karakoram Highway",
    question:
      "Snow, steep slopes and vegetation break radar coherence there, and there are almost no GNSS stations. How much of the movement can Sentinel-1 actually measure, and how would you check it?",
    buildsOn: ["quetta-insar-subsidence", "layyah-s1-speckle-filtering"],
    methods: ["InSAR time series", "Coherence analysis", "Independent validation design"],
    data: ["Sentinel-1 SLC", "GNSS where available"],
  },
];
