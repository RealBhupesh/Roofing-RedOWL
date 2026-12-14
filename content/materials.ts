import type { Picture } from "./types";

const render = (name: string, alt: string): Picture => ({ src: `/images/materials/${name}.webp`, alt, width: 1600, height: 1391 });

/** Purpose-made 3D studies (art/roof.py). They illustrate a material type, not a product. */
export const materials = {
  asphalt: { name: "Architectural asphalt", image: render("asphalt", "3D study of layered charcoal asphalt shingles on a section of roof") },
  metal: { name: "Standing-seam metal", image: render("metal", "3D study of blue-gray metal roof panels with raised seams") },
  copper: { name: "Copper-toned standing-seam metal", image: render("copper", "3D study of copper-toned metal roof panels with raised seams") },
  cedar: { name: "Cedar shingle", image: render("cedar", "3D study of split cedar shingles in warm brown tones") },
  slate: { name: "Natural slate", image: render("slate", "3D study of natural slate tiles in gray, green and plum") },
} as const;

export type MaterialId = keyof typeof materials;

/** The layers of a typical asphalt roof, from the structure up. */
export const roofLayers = [
  { id: "deck", name: "Deck", text: "Wood panels fixed to the rafters. Everything above depends on it being sound and dry." },
  { id: "shield", name: "Ice and water shield", text: "A self-sealing membrane along the eaves, with a metal drip edge to carry water clear of the wood." },
  { id: "underlay", name: "Underlayment", text: "Overlapping sheets that shed any water finding its way past the shingles." },
  { id: "shingles", name: "Shingles", text: "The layer you see. Each course covers the fasteners of the one below." },
  { id: "ridge", name: "Ridge cap", text: "Folded shingles that close the peak, often over a vent that lets the attic breathe." },
] as const;

/** The picker on the home page. Traits are general knowledge about each material, not product claims. */
export const pickable = [
  { id: "asphalt", swatch: "#4b4f52", glow: "#c9d3d6", weight: "Medium", upkeep: "Low", suits: "Most homes" },
  { id: "metal", swatch: "#7f97a6", glow: "#b9d4e2", weight: "Light", upkeep: "Low", suits: "Simple rooflines" },
  { id: "cedar", swatch: "#a9683f", glow: "#f6cfa6", weight: "Light", upkeep: "Regular", suits: "Traditional homes" },
  { id: "slate", swatch: "#6f7a78", glow: "#cfd8cf", weight: "Heavy", upkeep: "Low", suits: "Strong structures" },
] as const satisfies readonly { id: MaterialId; [trait: string]: string }[];
