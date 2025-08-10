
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

function clampAtWord(s: string, max: number): string {
  if (s.length <= max) return s;
  const cut = s.slice(0, max + 1);
  const lastSpace = cut.lastIndexOf(" ");
  return (lastSpace > 0 ? cut.slice(0, lastSpace) : s.slice(0, max)).trimEnd() + "…";
}

function buildDescription(opts: {
  fullName: string;
  city?: string;
  region?: string;
  modalityPlural: string;
  specs?: string[];
  maxLen?: number;
}) {
    const max = opts.maxLen ?? 160;
    const name = opts.fullName;
    const place = [opts.city, opts.region].filter(Boolean).join(", ");
    const specs = (opts.specs || []).filter(Boolean).map(s => s.toLowerCase());
    const specsStr = specs.slice(0, 2).join(" and ");
    const modPlural = opts.modalityPlural.toLowerCase();

    let body = `Connect with ${name}`;
    if (specsStr) body += ` specialising in ${specsStr}`;
    body += ` and other ${modPlural}`;
    if (place) body += ` in ${place}`;
    body += ` on Mevity.`;

    const ctas = [" Book your session today.", " Book your session.", " Book now."];
    for (const cta of ctas) {
        if (body.length + cta.length <= max) {
            const finalDesc = body + cta;
            return finalDesc.charAt(0).toUpperCase() + finalDesc.slice(1);
        }
    }

    if (specs.length > 1) {
        let shortBody = `Connect with ${name} specialising in ${specs[0]} and other ${modPlural}`;
        if (place) shortBody += ` in ${place}`;
        shortBody += ` on Mevity.`;

        for (const cta of ctas) {
            if (shortBody.length + cta.length <= max) {
                const finalDesc = shortBody + cta;
                return finalDesc.charAt(0).toUpperCase() + finalDesc.slice(1);
            }
        }
        const clampedShortBody = clampAtWord(shortBody, max);
        return clampedShortBody.charAt(0).toUpperCase() + clampedShortBody.slice(1);
    }
    
    const clampedBody = clampAtWord(body, max);
    return clampedBody.charAt(0).toUpperCase() + clampedBody.slice(1);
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
    const description = buildDescription({
        fullName: fullName,
        city: city,
        region: region,
        modalityPlural: modalityPlural,
        specs: allSpecialisations.filter(spec => spec.toLowerCase() !== modalityPlural.toLowerCase()),
    });

    return { title, description };
}
