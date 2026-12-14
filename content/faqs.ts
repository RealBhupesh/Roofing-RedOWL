export interface Faq {
  id: string;
  question: string;
  answer: string;
}

export const faqs: Faq[] = [
  {
    id: "repair-or-replace",
    question: "How do I know whether my roof needs repair or replacement?",
    answer:
      "It depends on the age of the roof, how widespread the wear is and what’s happening underneath. A single damaged area on an otherwise sound roof can often be repaired. Problems in several places may point toward replacement. An in-person inspection is the only reliable way to tell.",
  },
  {
    id: "estimate-visit",
    question: "What happens during an estimate?",
    answer:
      "A contractor typically asks what you’ve noticed, looks at the roof and, where possible, the attic, then explains what they found. You should come away with a written scope that says what is included, what isn’t and what could change the price.",
  },
  {
    id: "materials",
    question: "What roofing materials can I consider?",
    answer:
      "Asphalt shingle, standing-seam metal, cedar and slate are common options for pitched roofs. The right one depends on the pitch, the structure, your climate, local codes, any homeowners association rules and how much upkeep you want to take on.",
  },
  {
    id: "duration",
    question: "How long does a roof replacement take?",
    answer:
      "It varies with the size and complexity of the roof, the material, the weather and whether hidden damage is found once the old covering is removed. Ask for an expected schedule in writing, and for what happens if rain interrupts the work.",
  },
  {
    id: "storm",
    question: "Can I request an inspection after a storm?",
    answer:
      "Yes, that’s a common reason to get in touch. Stay off the roof, take photos from the ground if it’s safe and note the date. For immediate danger, contact local emergency services first. Whether repairs are covered is a question for your insurer.",
  },
  {
    id: "coverage",
    question: "How do I check whether you serve my location?",
    answer:
      "Enter the property’s ZIP code in the estimate request. A contractor would use it to confirm whether the address is within their area before arranging a visit. In this demonstration, no area is actually served.",
  },
];

export const getFaqs = (ids: string[]) => ids.map((id) => faqs.find((f) => f.id === id)!);
