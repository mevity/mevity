

export type ModalityMapping = {
  modality: string;
  adjective: string;
  goals: string[];
};

/** Modality mapping (trimmed for brevity) — extend as needed. */
const MODALITY_MAPPING: ModalityMapping[] = [
  // Massage & Bodywork Therapies
  { modality: "Massage Therapists", adjective: "qualified", goals: ["pain relief", "muscle recovery", "relaxation"] },
  { modality: "Swedish Massage Therapists", adjective: "qualified", goals: ["relaxation", "stress reduction", "muscle relief"] },
  { modality: "Deep Tissue Massage Therapists", adjective: "experienced", goals: ["pain relief", "injury recovery", "muscle release"] },
  { modality: "Sports Massage Therapists", adjective: "experienced", goals: ["muscle recovery", "injury prevention", "performance support"] },
  { modality: "Thai Massage Therapists", adjective: "qualified", goals: ["flexibility", "relaxation", "energy balance"] },
  { modality: "Cupping Therapists", adjective: "qualified", goals: ["pain relief", "blood flow", "muscle recovery"] },
  { modality: "Acupressure Therapists", adjective: "qualified", goals: ["pain relief", "energy flow", "relaxation"] },
  { modality: "Craniosacral Therapists", adjective: "qualified", goals: ["stress relief", "nervous system balance", "relaxation"] },
  { modality: "Rolfing Practitioners", adjective: "experienced", goals: ["posture improvement", "pain relief", "mobility"] },
  { modality: "Bowen Therapists", adjective: "qualified", goals: ["pain relief", "body alignment", "relaxation"] },
  { modality: "Myofascial Release Therapists", adjective: "experienced", goals: ["pain relief", "mobility", "muscle release"] },
  { modality: "Trigger Point Release Therapists", adjective: "qualified", goals: ["pain relief", "muscle relaxation", "mobility"] },

  // Energy Healing & Spiritual Therapies
  { modality: "Reiki Practitioners", adjective: "trusted", goals: ["energy balance", "emotional wellbeing", "relaxation"] },
  { modality: "Pranic Healing Practitioners", adjective: "trusted", goals: ["energy balance", "healing support", "stress relief"] },
  { modality: "Crystal Healers", adjective: "trusted", goals: ["energy balance", "spiritual wellbeing", "relaxation"] },
  { modality: "Sound Healers", adjective: "trusted", goals: ["relaxation", "emotional balance", "mindfulness"] },
  { modality: "Polarity Therapists", adjective: "trusted", goals: ["energy flow", "balance", "wellbeing"] },
  { modality: "Reflexologists", adjective: "experienced", goals: ["relaxation", "circulation", "stress relief"] },

  // Holistic Coaching & Wellness
  { modality: "Life Coaches", adjective: "trusted", goals: ["personal growth", "clarity", "life balance"] },
  { modality: "Health Coaches", adjective: "qualified", goals: ["healthy lifestyle", "motivation", "clarity"] },
  { modality: "Wellness Coaches", adjective: "qualified", goals: ["lifestyle balance", "wellbeing", "motivation"] },
  { modality: "Relationship Coaches", adjective: "trusted", goals: ["relationship clarity", "communication", "life balance"] },
  { modality: "NLP Coaches", adjective: "experienced", goals: ["mindset change", "clarity", "personal growth"] },
  { modality: "Spiritual Coaches", adjective: "trusted", goals: ["spiritual growth", "clarity", "life direction"] },

  // Pregnancy & Child Wellness Services
  { modality: "Prenatal Educators", adjective: "qualified", goals: ["prenatal care", "birth preparation", "confidence"] },
  { modality: "Doulas", adjective: "trusted", goals: ["birth support", "prenatal care", "emotional wellbeing"] },
  { modality: "Prenatal Yoga Instructors", adjective: "qualified", goals: ["prenatal fitness", "relaxation", "flexibility"] },
  { modality: "Infant Massage Therapists", adjective: "qualified", goals: ["bonding", "relaxation", "baby comfort"] },

  // Counselling & Mental Health
  { modality: "Counselors", adjective: "qualified", goals: ["emotional wellbeing", "mental clarity", "resilience"] },
  { modality: "Psychologists", adjective: "qualified", goals: ["mental health", "emotional balance", "resilience"] },
  { modality: "Psychotherapists", adjective: "qualified", goals: ["emotional wellbeing", "mental clarity", "healing"] },
  { modality: "Hypnotherapists", adjective: "experienced", goals: ["habit change", "stress relief", "clarity"] },

  // Holistic & Alternative Medicine
  { modality: "Ayurvedic Practitioners", adjective: "experienced", goals: ["natural healing", "balance", "wellbeing"] },
  { modality: "Ayurvedic Bodyworkers", adjective: "qualified", goals: ["relaxation", "detox", "balance"] },
  { modality: "Traditional Chinese Medicine Practitioners", adjective: "experienced", goals: ["natural healing", "balance", "prevention"] },
  { modality: "Acupuncturists", adjective: "qualified", goals: ["pain relief", "energy flow", "balance"] },
  { modality: "Naturopaths", adjective: "qualified", goals: ["natural healing", "prevention", "wellbeing"] },
  { modality: "Homeopaths", adjective: "qualified", goals: ["natural healing", "balance", "prevention"] },
  { modality: "Herbalists", adjective: "qualified", goals: ["herbal support", "natural healing", "prevention"] },
  { modality: "Integrative Medicine Practitioners", adjective: "experienced", goals: ["holistic care", "prevention", "wellbeing"] },
  { modality: "Functional Medicine Practitioners", adjective: "experienced", goals: ["root cause care", "prevention", "wellbeing"] },
  { modality: "Tibetan Medicine Practitioners", adjective: "experienced", goals: ["natural healing", "balance", "prevention"] },

  // Nutrition & Herbal Therapies
  { modality: "Aromatherapists", adjective: "qualified", goals: ["relaxation", "wellbeing", "balance"] },
  { modality: "Flower Essence Therapists", adjective: "qualified", goals: ["emotional balance", "relaxation", "wellbeing"] },
  { modality: "Nutritionists", adjective: "qualified", goals: ["better nutrition", "healthy lifestyle", "energy"] },
  { modality: "Functional Nutritionists", adjective: "qualified", goals: ["better nutrition", "energy", "wellbeing"] },
  { modality: "Ayurvedic Nutritionists", adjective: "qualified", goals: ["balance", "better nutrition", "energy"] },
  { modality: "Dietitians", adjective: "qualified", goals: ["nutrition guidance", "healthy lifestyle", "energy"] },
  { modality: "Weight Loss Coaches", adjective: "qualified", goals: ["healthy weight", "motivation", "energy"] },
  { modality: "Allergy Specialists", adjective: "qualified", goals: ["allergy relief", "prevention", "health"] },

  // Mind-Body & Movement Therapies
  { modality: "Meditation Teachers", adjective: "experienced", goals: ["mindfulness", "relaxation", "clarity"] },
  { modality: "Yoga Instructors", adjective: "experienced", goals: ["flexibility", "relaxation", "balance"] },
  { modality: "Pilates", adjective: "experienced", goals: ["core strength", "flexibility", "balance"] },
  { modality: "Tai Chi & Qigong Instructors", adjective: "experienced", goals: ["balance", "energy flow", "flexibility"] },
  { modality: "Breathwork Facilitators", adjective: "experienced", goals: ["relaxation", "clarity", "energy"] },
  { modality: "Somatic Therapists", adjective: "experienced", goals: ["body awareness", "healing", "relaxation"] },

  // Chiropractic & Osteopathy
  { modality: "Chiropractors", adjective: "qualified", goals: ["spinal health", "mobility", "pain relief"] },
  { modality: "Osteopaths", adjective: "qualified", goals: ["mobility", "pain relief", "balance"] },
  { modality: "Physical Therapists", adjective: "qualified", goals: ["mobility", "pain relief", "recovery"] },
  { modality: "Alexander Technique Teachers", adjective: "experienced", goals: ["posture", "mobility", "balance"] },
  { modality: "Feldenkrais Practitioners", adjective: "experienced", goals: ["mobility", "body awareness", "balance"] }
];

/** Utils */
function normaliseModality(name?: string): string {
  return String(name || "").trim().toLowerCase();
}

function findMapping(modalityName: string): ModalityMapping | null {
  const n = normaliseModality(modalityName);
  return MODALITY_MAPPING.find(m => normaliseModality(m.modality) === n) || null;
}

type GenerateDescriptionParams = {
  modality: string;
  city?: string;
  region: string;
};

type GenerateDescriptionOptions = {
  enforce160?: boolean;
  fallbackAdjective?: string;
  fallbackGoals?: string[];
};

/**
 * Generate a dynamic description.
 * @param {Object} params
 * @param {string} params.modality - e.g., "Life Coaches"
 * @param {string} [params.city] - e.g., "Southaven"
 * @param {string} params.region - e.g., "Mississippi" or "NSW"
 * @param {Object} [opts]
 * @param {boolean} [opts.enforce160=true] - trim to <=160 chars
 * @param {string} [opts.fallbackAdjective="experienced"]
 * @param {Array<string>} [opts.fallbackGoals=["health", "balance", "wellbeing"]]
 * @returns {string}
 */
export function generateDescription(
  { modality, city, region }: GenerateDescriptionParams,
  opts: GenerateDescriptionOptions = {}
): string {
  const {
    enforce160 = true,
    fallbackAdjective = "experienced",
    fallbackGoals = ["health", "balance", "wellbeing"]
  } = opts;

  const map = findMapping(modality);
  const adjective = map?.adjective || fallbackAdjective;
  const goals = (map?.goals && map.goals.length >= 3)
    ? map.goals.slice(0,3)
    : fallbackGoals.slice(0,3);

  const modalityLabel = modality; // already plural in your taxonomy
  const location = [city, region].filter(Boolean).join(", ");

  let sentence = `Connect with ${adjective} ${modalityLabel} in ${location}. ` +
                 `Book sessions to support ${goals[0]}, ${goals[1]}, and ${goals[2]}.`;

  if (enforce160 && sentence.length > 160) {
    // Light trim rules: drop "overall", shorten "and" → "&", fall back to 2 goals if needed
    sentence = sentence
      .replace("overall ", "")
      .replace(" and ", " & ");

    if (sentence.length > 160) {
      sentence = `Connect with ${adjective} ${modalityLabel} in ${location}. ` +
                 `Book sessions to support ${goals[0]} & ${goals[1]}.`;
    }
    if (sentence.length > 160) {
      sentence = `Connect with ${adjective} ${modalityLabel} in ${location}. Book sessions to support ${goals[0]}.`;
    }
    if (sentence.length > 160) {
      // Last resort: hard cut with ellipsis
      sentence = sentence.slice(0, 157) + "...";
    }
  }

  return sentence;
}
