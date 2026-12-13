// Shared shapes for everything under src/data. Components import these types,
// never the raw JSON, so a typo in the data shows up as a type error.

export type ProjectKind = "Research project" | "Thesis" | "Manuscript" | "Research direction";

export interface Place {
  name: string;
  lat: number;
  lon: number;
}

/** Where a study was done, for the atlas. A national study has no sites. */
export interface Site extends Place {
  /** As named in public/geo/pakistan-districts.geojson. */
  district: string;
  province: string;
}

export interface Metric {
  value: string;
  label: string;
}

export interface GalleryImage {
  src: string;
  caption: string;
}

export interface Project {
  slug: string;
  kind: ProjectKind;
  year: string;
  place: Place;
  sites: Site[];
  /** Set only for a study outside Pakistan: it is listed everywhere but kept off the Pakistan district map. */
  country?: string;
  title: string;
  short: string;
  theme: string;
  /** The result in one sentence: the headline a reader should leave with. */
  finding: string;
  /** What the study is built on: sensors, archives and the period covered. */
  evidence: string;
  /** How the result was checked: the validation design, in a sentence or two. */
  check: string;
  description: string;
  highlights: string[];
  /** Assumptions, validation design, sensitivity and limits behind the result. */
  basis?: string[];
  /** Preprocessing and model settings, a few labelled lines for readers who will not open the code. */
  methods?: { label: string; text: string }[];
  repoUrl: string;
  liveUrl: string;
  image: string;
  gallery?: GalleryImage[];
  tags: string[];
  metrics: Metric[];
}

/** A question the work points at but has not answered yet. Kept apart from
 *  Project so a direction can never be mistaken for finished work. */
export interface Direction {
  id: string;
  kind: "Research direction";
  title: string;
  question: string;
  buildsOn: string[];
  methods: string[];
  data: string[];
}

export type ResearchStatus = "Core" | "Platform" | "Direction";

export interface ResearchArea {
  id: string;
  title: string;
  category: string;
  status: ResearchStatus;
  summary: string;
  methods: string[];
  data: string[];
  applications: string[];
  /** Slugs of the studies behind this area. Empty for a direction. */
  studies: string[];
}

export interface Publication {
  title: string;
  authors: string;
  journal: string;
  status: string;
  year: string;
  manuscript?: string;
  doi?: string;
  archive?: string;
  studies: string[];
}

export interface Talk {
  role: string;
  period: string;
  detail: string;
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
  details: string[];
}

export interface Principle {
  title: string;
  description: string;
}

export interface Profile {
  name: string;
  role: string;
  affiliation: string;
  tagline: string;
  location: string;
  email: string;
  availability: { status: string; detail: string };
  social: { github: string; linkedin: string; orcid: string };
  photo: string;
  about: string[];
  approach: Principle[];
  education: Education[];
  talks: Talk[];
}
