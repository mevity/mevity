
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

const modalities = [
    {
      category: 'Holistic & Alternative Medicine',
      items: [
        'Ayurvedic Practitioners',
        'Ayurvedic Bodyworkers',
        'Traditional Chinese Medicine Practitioners',
        'Acupuncturists',
        'Naturopaths',
        'Homeopaths',
        'Herbalists',
        'Integrative Medicine Practitioners',
        'Functional Medicine Practitioners',
        'Tibetan Medicine Practitioners',
      ],
    },
    {
      category: 'Massage & Bodywork Therapies',
      items: [
        'Massage Therapists',
        'Swedish Massage Therapists',
        'Deep Tissue Massage Therapists',
        'Sports Massage Therapists',
        'Thai Massage Therapists',
        'Cupping Therapists',
        'Craniosacral Therapists',
        'Rolfing Practitioners',
        'Bowen Therapists',
        'Myofascial Release Therapists',
        'Trigger Point Release Therapists',
        'Acupressure Therapists',
      ],
    },
    {
      category: 'Holistic Coaching & Wellness',
      items: [
        'Life Coaches',
        'Health Coaches',
        'Wellness Coaches',
        'Relationship Coaches',
        'NLP Coaches',
        'Spiritual Coaches',
      ],
    },
    {
      category: 'Energy Healing & Spiritual Therapies',
      items: [
        'Reiki Practitioners',
        'Pranic Healing Practitioners',
        'Crystal Healers',
        'Sound Healers',
        'Polarity Therapists',
        'Reflexologists',
      ],
    },
    {
      category: 'Chiropractic & Osteopathy',
      items: [
        'Chiropractors',
        'Osteopaths',
        'Physical Therapists',
        'Alexander Technique Teachers',
        'Feldenkrais Practitioners',
      ],
    },
    {
        category: 'Mind-Body & Movement Therapies',
        items: [
          'Meditation Teachers',
          'Yoga Instructors',
          'Tai Chi & Qigong Instructors',
          'Breathwork Facilitators',
          'Somatic Therapists',
        ],
      },
      {
        category: 'Counseling & Mental Health',
        items: [
          'Counselors',
          'Psychologists',
          'Psychotherapists',
          'Hypnotherapists',
        ],
      },
      {
        category: 'Pregnancy & Child Wellness Services',
        items: [
          'Prenatal Educators',
          'Doulas',
          'Prenatal Yoga Instructors',
          'Infant Massage Therapists',
        ],
      },
      {
        category: 'Nutrition & Herbal Therapies',
        items: [
          'Aromatherapists',
          'Flower Essence Therapists',
          'Nutritionists',
          'Functional Nutritionists',
          'Ayurvedic Nutritionists',
          'Dietitians',
          'Weight Loss Coaches',
          'Allergy Specialists',
        ],
      },
  ];
  
  // Distribute categories into three columns
  const columns: typeof modalities[] = [[], [], []];
  const groupSizes = [4, 3, 2]; 

  let currentCategoryIndex = 0;
  for (let i = 0; i < 3; i++) {
    const groupSize = groupSizes[i];
    columns[i] = modalities.slice(currentCategoryIndex, currentCategoryIndex + groupSize);
    currentCategoryIndex += groupSize;
  }
  

export default function ModalityList() {
  return (
    <Card>
      <CardHeader className="bg-muted/30 p-8">
        <div className="flex items-center justify-between">
            <div>
                <CardTitle className="text-3xl font-bold font-headline">Find Trusted Wellness & Alternative Health Practitioners by Category</CardTitle>
                <CardDescription className="max-w-2xl mt-2 text-base">
                Explore our comprehensive directory of wellness and alternative health practices, organized by category, to easily find the right practitioner for your needs today.
                </CardDescription>
            </div>
            <div className="hidden lg:block">
                <svg width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-primary/10">
                    <path d="M60 10C87.6142 10 110 32.3858 110 60C110 87.6142 87.6142 110 60 110C32.3858 110 10 87.6142 10 60C10 44.2029 17.6534 30.1418 29.2893 21.0557M60 10C51.6468 10 43.6335 12.2889 36.6667 16.3333C36.6667 34.4118 46.8889 50.4444 60 55.6667C73.1111 50.4444 83.3333 34.4118 83.3333 16.3333C76.3665 12.2889 68.3532 10 60 10Z" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M60 55.6667V110" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M29.2893 21.0557C37.5641 33.3195 44.5204 47.9272 50.7107 63.3333M90.7107 21.0557C82.4359 33.3195 75.4796 47.9272 69.2893 63.3333" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
            </div>
        </div>
      </CardHeader>
      <CardContent className="p-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-4">
          {columns.map((column, colIndex) => (
            <div key={colIndex} className="space-y-6">
              {column.map((category) => (
                <div key={category.category}>
                  <h3 className="text-lg font-bold font-headline mb-3">{category.category}</h3>
                  <ul className="space-y-2">
                    {category.items.map((item) => (
                      <li key={item}>
                        <Link href={`/practitioners?modality=${encodeURIComponent(item)}`}>
                          <p className="text-muted-foreground hover:text-primary hover:underline underline-offset-4 pb-2 border-b border-transparent hover:border-primary/20 transition-all duration-300">
                            {item}
                          </p>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
