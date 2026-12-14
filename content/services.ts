import type { Picture } from "./types";

export interface Service {
  slug: "roof-replacement" | "roof-repair" | "storm-damage";
  /** Short name used in navigation, cards and the form. */
  title: string;
  headline: string;
  summary: string;
  intro: string;
  image: Picture;
  linkLabel: string;
  ctaLabel: string;
  reasons: { title: string; text: string }[];
  steps: { title: string; text: string }[];
  considerations: { heading: string; items: { title: string; text: string }[] };
  notice?: string;
  faqIds: string[];
  metaDescription: string;
}

const photo = (name: string, alt: string): Picture => ({ src: `/images/services/${name}.webp`, alt, width: 2200, height: 1650 });

export const services: Service[] = [
  {
    slug: "roof-replacement",
    title: "Roof replacement",
    headline: "A new roof, planned before anyone climbs a ladder.",
    summary: "Compare material options and understand when replacing the whole roof makes more sense than another repair.",
    intro:
      "Replacing a roof is a big decision with a lot of small ones inside it. This is how the conversation should go: what’s up there now, what the house needs, which materials suit it, and what the work involves.",
    image: photo("roof-replacement", "Close view of overlapping charcoal architectural shingles in daylight"),
    linkLabel: "Explore roof replacement",
    ctaLabel: "Request a replacement estimate",
    metaDescription: "When a full roof replacement makes sense, what the work involves and how four common roofing materials compare.",
    reasons: [
      { title: "Repairs keep coming back", text: "Leaks or lifted shingles that return in different places can point to a covering that is wearing out as a whole." },
      { title: "The surface is visibly worn", text: "Curling edges, bare patches and granules collecting in the gutters are worth having looked at in person." },
      { title: "You’re changing the house", text: "An addition, new dormers or solar panels are often the right moment to think about the roof beneath them." },
      { title: "You’d rather plan than react", text: "Asking early leaves time to compare materials and choose a season, with no bucket in the hallway." },
    ],
    steps: [
      { title: "Look at the whole roof", text: "A contractor inspects the covering, flashing, ventilation and, where it can be reached, the deck from inside." },
      { title: "Write down the scope", text: "You receive a description of what comes off, what stays, what goes on, and what happens if damaged decking turns up." },
      { title: "Choose the material", text: "Samples are compared for weight, look, upkeep and how they suit the pitch of the roof." },
      { title: "Agree on the schedule", text: "Dates, access, protection for the garden and daily clean-up are settled before work starts." },
    ],
    considerations: {
      heading: "Four materials, honestly compared.",
      items: [
        { title: "Architectural asphalt", text: "The most common choice on American homes. Wide color range, straightforward to repair, suits most pitches." },
        { title: "Standing-seam metal", text: "Long panels with raised, hidden-fastener seams. Sheds snow and rain well and reads crisp on simple rooflines." },
        { title: "Cedar shingle", text: "Warm, textured and weathers to silver. Needs airflow beneath it and regular care. Local fire codes may limit it." },
        { title: "Natural slate", text: "Stone, with the longest pedigree of the four. It’s heavy, so the structure has to be checked first." },
      ],
    },
    faqIds: ["repair-or-replace", "materials", "duration"],
  },
  {
    slug: "roof-repair",
    title: "Roof repair",
    headline: "Find the cause first. Then fix it.",
    summary: "Leaks, damaged shingles and worn flashing, and why each one starts with an inspection instead of a guess.",
    intro:
      "Water rarely shows up directly under the place it got in. A good repair starts by tracing the problem to its source, then replacing only what needs replacing.",
    image: photo("roof-repair", "Roofer wearing a safety harness and rope, walking along a brown shingle roof beside a large tree"),
    linkLabel: "Explore roof repair",
    ctaLabel: "Request a repair estimate",
    metaDescription: "Common reasons homeowners ask for a roof repair, what an inspection covers and what to do before anyone arrives.",
    reasons: [
      { title: "A stain on the ceiling", text: "New, spreading or returning marks suggest water is getting in. The entry point may be some distance away." },
      { title: "Missing or lifted shingles", text: "Gaps leave the layers below exposed to the next rain, even when nothing is dripping yet." },
      { title: "Worn flashing", text: "The metal around chimneys, skylights and valleys is a frequent place for leaks to begin." },
      { title: "Gutters pulling away", text: "Sagging gutters can send water back under the roof edge and into the wood behind them." },
    ],
    steps: [
      { title: "Describe what you’ve seen", text: "Where the mark or damage is, when you noticed it, and whether it changes with the weather." },
      { title: "Inspect inside and out", text: "A contractor checks the roof surface, flashing and attic to find where water is entering." },
      { title: "Explain the repair", text: "You’re shown what was found and what the repair would include, with the option to wait where that’s reasonable." },
      { title: "Repair and check", text: "Damaged parts are replaced, matched as closely as the material allows, and the area is checked again." },
    ],
    considerations: {
      heading: "What shapes a repair.",
      items: [
        { title: "Age of the roof", text: "A repair on a sound roof can last well. On a worn one it may only buy time, and you should be told which." },
        { title: "Matching the material", text: "Sun changes color over the years, so new shingles may stand out at first." },
        { title: "What’s underneath", text: "Soft decking or wet insulation can’t be confirmed until the covering is lifted." },
        { title: "Access and weather", text: "Steep pitches, height and wet surfaces affect how and when the work can be done safely." },
      ],
    },
    notice:
      "A website can’t tell you whether a roof is safe. If water is near electrics, a ceiling is sagging or something is at risk of falling, keep clear of the area and call your local emergency services or a qualified professional nearby.",
    faqIds: ["repair-or-replace", "estimate-visit", "coverage"],
  },
  {
    slug: "storm-damage",
    title: "Storm damage",
    headline: "After the storm, start with a careful look.",
    summary: "What a visual inspection covers after hail, wind or a fallen branch, and how repairs are planned from there.",
    intro:
      "Storm damage isn’t always obvious from the driveway. An inspection records what changed, separates the urgent from the cosmetic, and gives you something clear to plan from.",
    image: photo("storm-damage", "Dark gabled houses on a grassy ridge beneath heavy storm clouds"),
    linkLabel: "Explore storm damage",
    ctaLabel: "Request an inspection",
    metaDescription: "What a roof inspection after a storm covers, what to note down yourself from the ground and how repairs are planned.",
    reasons: [
      { title: "Hail", text: "Bruised shingles and dented metal can be hard to see from the ground." },
      { title: "High wind", text: "Edges and ridges take the most force, and shingles may lift without blowing off." },
      { title: "Fallen branches", text: "Even a small impact can crack the decking beneath an intact-looking surface." },
      { title: "Driven rain", text: "Wind can push water beneath materials that normally keep it out." },
    ],
    steps: [
      { title: "Stay on the ground", text: "Take photos of anything you can see safely from outside. Don’t climb up to check." },
      { title: "Request an inspection", text: "Share the date of the storm, what kind of weather it was and what you’ve noticed since." },
      { title: "Get it documented", text: "A contractor photographs the condition of the roof and explains what is storm-related and what is ordinary wear." },
      { title: "Plan the repair", text: "Temporary protection comes first if it’s needed, then a written scope for the permanent work." },
    ],
    considerations: {
      heading: "Worth knowing before you call.",
      items: [
        { title: "Insurance is separate", text: "Coverage is decided by your insurer and your policy. A roofer can document damage but can’t promise an outcome." },
        { title: "Take your time", text: "Be careful with anyone who arrives uninvited after a storm and wants a signature that day." },
        { title: "Temporary cover", text: "A tarp limits further damage while plans are made. It isn’t a repair." },
        { title: "Keep a record", text: "Dates, photos and receipts make every later conversation easier." },
      ],
    },
    notice:
      "If a tree or power line is on the house, or part of the roof has given way, leave the building and call 911. This demonstration does not offer emergency service.",
    faqIds: ["storm", "estimate-visit", "coverage"],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
