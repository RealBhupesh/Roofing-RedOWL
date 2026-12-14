import type { MaterialId } from "./materials";
import type { Service } from "./services";
import type { Picture } from "./types";

export const projectCategories = { "roof-replacement": "Replacement", "roof-repair": "Repair", "storm-damage": "Storm damage" } as const;

export interface Project {
  slug: string;
  title: string;
  category: Service["slug"];
  material: string;
  materialStudy: MaterialId;
  home: string;
  summary: string;
  story: string;
  scope: string[];
  choices: { title: string; text: string }[];
  image: Picture;
  detail: Picture;
  /** Always true in the demo. Replace the whole list with approved client work for production. */
  illustrative: boolean;
}

const main = (slug: string, alt: string): Picture => ({ src: `/images/projects/${slug}.webp`, alt, width: 2400, height: 1600 });
const detail = (slug: string, alt: string): Picture => ({ src: `/images/projects/${slug}-detail.webp`, alt, width: 1600, height: 1200 });

export const projects: Project[] = [
  {
    slug: "shingle-style-house",
    title: "Shingle-style house",
    category: "roof-replacement",
    material: "Charcoal architectural asphalt",
    materialStudy: "asphalt",
    home: "Three stories, steep gables, wraparound porch",
    summary: "One dark, quiet roof to hold together a busy arrangement of gables, dormers and porches.",
    story:
      "White siding and many rooflines need a calm surface above them. A single charcoal shingle across the main roof, the dormer and the porch makes the house read as one shape.",
    scope: ["Remove existing covering to the deck", "Replace damaged decking where found", "New underlayment and ice and water shield", "Architectural shingles on main roof and porch", "New flashing at both chimneys and the dormer"],
    choices: [
      { title: "Color", text: "Charcoal with a little variation, dark enough to set off the white and soft enough not to look flat." },
      { title: "Edges", text: "Trim kept slim and white so the roofline stays sharp against the trees." },
    ],
    image: main("shingle-style-house", "Tall white shingle-style house with charcoal roofs, brick chimneys and a lawn at sunset"),
    detail: detail("shingle-style-house", "Gable and shed dormer meeting a charcoal shingle roof"),
    illustrative: true,
  },
  {
    slug: "copper-ranch",
    title: "Burnished metal ranch",
    category: "roof-replacement",
    material: "Standing-seam metal",
    materialStudy: "copper",
    home: "Split-level ranch, stone and dark timber",
    summary: "Long metal panels in a burnished tone that belongs with stone walls and winter grass.",
    story:
      "Broad, simple slopes are where standing seam looks its best. Here the seams run uninterrupted from ridge to eave, and the color warms up dark siding.",
    scope: ["Remove existing covering to the deck", "High-temperature underlayment", "Standing-seam panels, ridge to eave", "Matching trim at the chimney and upper wall", "Snow retention above the entrance"],
    choices: [
      { title: "Seam spacing", text: "Panels set out from the center of each slope, so cut pieces at both ends match." },
      { title: "Finish", text: "A low-sheen copper tone that avoids glare in low sun." },
    ],
    image: main("copper-ranch", "Split-level ranch house with a copper-toned metal roof under a pale winter sky"),
    detail: detail("copper-ranch", "Copper-toned metal panels meeting at a valley beside a chimney"),
    illustrative: true,
  },
  {
    slug: "craftsman-bungalow",
    title: "Craftsman bungalow",
    category: "roof-repair",
    material: "Brown asphalt shingle",
    materialStudy: "asphalt",
    home: "Story-and-a-half bungalow with a wide shed dormer",
    summary: "Localized repairs around a dormer, under trees that never stop dropping leaves.",
    story:
      "A long dormer creates long joints, and overhanging trees keep them damp. This example focuses on those joints and leaves sound shingles where they are.",
    scope: ["Clear debris from the roof and gutters", "Replace step flashing beside the dormer", "Replace worn shingles in matching brown", "Reseal around the chimney", "Suggest a seasonal clearing routine"],
    choices: [
      { title: "Repair over replace", text: "Only the affected courses are lifted, which keeps the look of the older roof." },
      { title: "Color match", text: "Warm brown chosen against the weathered shingles, not a catalog photo." },
    ],
    image: main("craftsman-bungalow", "White craftsman bungalow with a brown roof, front porch and autumn trees"),
    detail: detail("craftsman-bungalow", "Shed dormer with three windows set into a brown shingle roof"),
    illustrative: true,
  },
  {
    slug: "cedar-dormers",
    title: "Cedar and dormers",
    category: "roof-repair",
    material: "Weathered cedar shingle",
    materialStudy: "cedar",
    home: "Low cottage with two gabled dormers",
    summary: "Patching silvered cedar so the repair disappears after a few seasons.",
    story:
      "Cedar earns its color slowly. Split and cupped shingles are exchanged one at a time, and the new ones are left untreated so they can gray alongside their neighbours.",
    scope: ["Inspect both dormer valleys", "Replace split shingles individually", "New metal in the valleys", "Check airflow beneath the cedar"],
    choices: [
      { title: "Untreated cedar", text: "Starts out honey-colored and turns silver with weather." },
      { title: "Hidden metal", text: "Valley metal in a dull finish, set back from view." },
    ],
    image: main("cedar-dormers", "Weathered cedar shingle roof with two triangular dormers against a deep blue sky"),
    detail: detail("cedar-dormers", "Gabled dormer with a wooden shutter, clad in gray cedar shingles"),
    illustrative: true,
  },
  {
    slug: "adobe-cottage",
    title: "Cottage after the storm",
    category: "storm-damage",
    material: "Red-brown shingle",
    materialStudy: "cedar",
    home: "Stone cottage with a gabled porch",
    summary: "Lifted and missing shingles recorded, made safe, then repaired in sequence.",
    story:
      "Strong wind finds the weak spots first. This example shows how a storm visit can be organized: document everything, protect the openings, then agree on the permanent repair.",
    scope: ["Photograph each slope from a safe position", "Temporary cover over exposed areas", "Replace lifted and missing shingles", "Check the ridge and dormer flashing", "Written record of work completed"],
    choices: [
      { title: "Order of work", text: "Exposed areas first, appearance second." },
      { title: "Tone", text: "Red-brown shingles that sit comfortably with the stone." },
    ],
    image: main("adobe-cottage", "Red-brown cottage with a gabled porch beneath dark, clearing storm clouds"),
    detail: detail("adobe-cottage", "Worn red-brown shingles with gaps beside a small dormer and gable"),
    illustrative: true,
  },
  {
    slug: "standing-seam-farmhouse",
    title: "Standing-seam farmhouse",
    category: "roof-replacement",
    material: "Galvanized standing-seam metal",
    materialStudy: "metal",
    home: "Farmhouse wing with a single dormer",
    summary: "Pale metal, cream boards and one well-made valley.",
    story:
      "Where two metal slopes meet, every seam has to land somewhere sensible. The valley does the work here, carrying water past the dormer and down to the gutter.",
    scope: ["Remove existing covering to the deck", "Standing-seam panels on both slopes", "Folded metal valley and dormer cheeks", "Snow guards above the eaves", "New gutters and downspouts"],
    choices: [
      { title: "Bare metal tone", text: "A soft gray that brightens cream boards." },
      { title: "Snow guards", text: "A continuous rail that follows the line of the eave." },
    ],
    image: main("standing-seam-farmhouse", "Pale standing-seam metal roof with a dormer window, above cream board-and-batten walls"),
    detail: detail("standing-seam-farmhouse", "Dormer window framed by raised metal seams"),
    illustrative: true,
  },
];

export const featuredProjects = ["shingle-style-house", "copper-ranch", "craftsman-bungalow"].map((slug) => projects.find((p) => p.slug === slug)!);
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
