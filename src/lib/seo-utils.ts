
import type { Modality, Practitioner } from './mock-data';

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

/**
 * Generates SEO meta title and description for a practitioner profile.
 * @param {Practitioner} p - The practitioner object.
 * @returns {{title: string, description: string}}
 */
export function generatePractitionerSEO(p: Practitioner): { title: string; description: string } {
    const fullName = p.name || "This Practitioner";
    const city = p.city;
    const region = p.region;
    const modalitySingular = p.singularSpecialty;
    const modalityPlural = p.specialty;
    const allSpecialisations = p.healthTopics || [];

    // Title Generation
    let locationForTitle = [city, region].filter(Boolean).join(', ');
    let title = `${fullName} – ${modalitySingular}${locationForTitle ? ` in ${locationForTitle}` : ''} | Mevity`;

    if (title.length > 65) {
        let shorterTitle = `${fullName} – ${modalitySingular}${city ? ` in ${city}` : ''} | Mevity`;
        if (shorterTitle.length <= 65) {
            title = shorterTitle;
        } else {
            shorterTitle = `${fullName} – ${modalitySingular} | Mevity`;
            if (shorterTitle.length <= 65) {
                title = shorterTitle;
            } else {
                const availableChars = 65 - ` – ${modalitySingular} | Mevity`.length;
                const shortenedName = fullName.length > availableChars ? fullName.substring(0, availableChars - 1) + '…' : fullName;
                title = `${shortenedName} – ${modalitySingular} | Mevity`;
            }
        }
    }

    // Description Generation
    const locationForDesc = [city, region].filter(Boolean).join(', ');
    const modalityPluralLower = modalityPlural.toLowerCase();
    
    const specialisations = allSpecialisations
        .filter(spec => spec.toLowerCase() !== modalityPluralLower)
        .slice(0, 2);

    let baseDesc;
    if (specialisations.length > 0) {
        const specsLower = specialisations.map(s => s.toLowerCase()).join(' and ');
        baseDesc = `connect with ${fullName} specialising in ${specsLower} and other ${modalityPluralLower}${locationForDesc ? ` in ${locationForDesc}` : ''} on Mevity. Book your session today.`;
    } else {
        baseDesc = `connect with ${fullName} and other ${modalityPluralLower}${locationForDesc ? ` in ${locationForDesc}` : ''} on Mevity. Book your session today.`;
    }
    
    let description = baseDesc.charAt(0).toUpperCase() + baseDesc.slice(1);

    if (description.length > 160) {
        description = description.substring(0, 157) + '...';
    }

    return { title, description };
}
