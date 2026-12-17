/** The page's sections in order, as the full-screen menu lists them. */
export const SECTIONS = [
  { id: "research", label: "Research", note: "What I work on" },
  { id: "sensing", label: "Observation", note: "The sensors I use" },
  { id: "projects", label: "Projects", note: "Nineteen studies on a map" },
  { id: "earthsift", label: "Software", note: "Earthsift, in development" },
  { id: "data", label: "Data", note: "Carbon loss by district" },
  { id: "publications", label: "Publications", note: "Manuscripts and talks" },
  { id: "about", label: "About", note: "A bit about me" },
  { id: "contact", label: "Contact", note: "Write to me" },
] as const;
