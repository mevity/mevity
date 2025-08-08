

import type { Modality } from './mock-data';

export type ModalityMapping = {
  adjective: string;
  goals: string[];
};

type GenerateDescriptionParams = {
  modality: { name: string, seo: ModalityMapping };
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

  const adjective = modality.seo?.adjective || fallbackAdjective;
  const goals = (modality.seo?.goals && modality.seo.goals.length >= 3)
    ? modality.seo.goals.slice(0,3)
    : fallbackGoals.slice(0,3);

  const modalityLabel = modality.name; // already plural in your taxonomy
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
