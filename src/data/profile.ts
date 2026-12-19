import raw from "./profile.json";
import type { Profile } from "./types";

export const profile = raw as unknown as Profile;

/** Words for the page that are not facts about the work. Kept here so the
 *  voice can be edited without touching a component. */
export const copy = {
  descriptor: ["Earth observation researcher", "Remote sensing", "Geospatial AI", "Environmental change"],
  /** The first thing on the page: what the work is, not who did it. The name
   *  stays in the header and the page title. One line per row. */
  heroStatement: "I measure how\nthe Earth changes,\nfrom space.",
  heroSupport: "Nineteen studies so far, eighteen in Pakistan and one in Germany. The code and data for each one are public, so you can check my numbers.",
  seeking: "Seeking a PhD position, 2027",
  /** The degree behind the work, stated in the first view. */
  credentials: "M.Sc. 2026, RUDN University, thesis graded Excellent",
  heroProof: [
    { value: "19", label: "studies, all public" },
    { value: "151 Tg", label: "forest biomass, northern KP" },
    { value: "19 cm/yr", label: "Quetta sinking, at its fastest" },
  ],
  researchIntro:
    "These are the things I work on. Five have finished studies behind them. Geohazards is where I want to go next, and Earth Engine is simply where most of the work runs. Click one to see the studies.",
  sensingIntro:
    "Every study starts with a pile of satellite scenes. These are the sensors I have used, counted from the studies themselves.",
  projectsIntro:
    "Nineteen studies. The map shows where they are, and darker green means more of them. Click a province to see its studies, or open Table 1 for the data, the check and the result of each one.",
  dataIntro:
    "This comes straight out of my land and carbon account for Pakistan. Between 2000 and 2022, Lahore lost more carbon per hectare than any other district. Pick a layer.",
  aboutLead:
    "I measure forest carbon, land change and ground deformation from satellites, and I build each measurement so that someone else can check it.",
  contactLead:
    "If your group works on land carbon, forests or ground deformation, I would be glad to hear what you are doing and to talk about where I could help.",
  /** Credit for the data the studies are built on. */
  dataCredits:
    "Data: Copernicus Sentinel-1 and Sentinel-2 (ESA), Landsat (USGS and NASA), CHIRPS (UCSB Climate Hazards Center), ERA5-Land (ECMWF, Copernicus C3S), GPM IMERG (NASA), GLC-FCS30D, Global Flood Database, geoBoundaries and Natural Earth. Processed in Google Earth Engine.",
};
