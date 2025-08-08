

export type UserRole = 'practitioner' | 'member';

export type BaseUser = {
  id: string;
  name: string;
  username: string;
  avatarUrl: string;
  role: UserRole;
};

export type Member = BaseUser & {
  role: 'member';
  bio: string;
};

export type Practitioner = BaseUser & {
  role: 'practitioner';
  specialty: string;
  bio: string;
  followers: number;
  rating: number;
};

export type User = Practitioner | Member;

export type Comment = {
  id: string;
  author: {
    name: string;
    avatarUrl: string;
  };
  content: string;
  createdAt: string;
}

export type Post = {
  id: string;
  author: {
    name: string;
    username: string;
    avatarUrl: string;
    role: UserRole;
  };
  content: string;
  imageUrl?: string;
  imageHint?: string;
  likes: number;
  comments: Comment[];
  shares: number;
  createdAt: string;
};

export type Course = {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  imageHint: string;
  price: number;
};

export type Event = {
  id: string;
  title: string;
  date: string;
  description: string;
  imageUrl: string;
  imageHint: string;
};

export type Group = {
  id: string;
  name: string;
  description: string;
  memberCount: number;
  coverImageUrl: string;
  imageHint: string;
};

export type Story = {
  id: string;
  author: {
    name: string;
    avatarUrl: string;
  };
  imageUrl: string;
  imageHint: string;
};

export type Review = {
  id: string;
  author: string;
  rating: number;
  content: string;
};

export type City = {
  name: string;
  population?: number;
  coordinates?: { lat: number; lng: number };
};

export type State = {
  name: string;
  code: string;
  cities: City[];
};

export type Country = {
  name: string;
  code: string;
  flagUrl: string;
  states: State[];
};

export const us_locations: Country = {
    name: 'United States',
    code: 'us',
    flagUrl: 'https://i.ibb.co/L0f4mJd/us-flag.png',
    states: [
      { name: 'Alabama', code: 'al', cities: [{ name: 'Birmingham' }, { name: 'Montgomery' }] },
      { name: 'Alaska', code: 'ak', cities: [{ name: 'Anchorage' }] },
      { name: 'Arizona', code: 'az', cities: [{ name: 'Phoenix' }, { name: 'Tucson' }] },
      { name: 'Arkansas', code: 'ar', cities: [{ name: 'Little Rock' }] },
      { name: 'California', code: 'ca', cities: [{ name: 'Los Angeles' }, { name: 'San Francisco' }, { name: 'San Diego' }] },
      { name: 'Colorado', code: 'co', cities: [{ name: 'Denver' }, { name: 'Colorado Springs' }] },
      { name: 'Connecticut', code: 'ct', cities: [{ name: 'Bridgeport' }, { name: 'New Haven' }] },
      { name: 'Delaware', code: 'de', cities: [{ name: 'Wilmington' }] },
      { name: 'Florida', code: 'fl', cities: [{ name: 'Miami' }, { name: 'Orlando' }, { name: 'Tampa' }] },
      { name: 'Georgia', code: 'ga', cities: [{ name: 'Atlanta' }] },
      { name: 'Hawaii', code: 'hi', cities: [{ name: 'Honolulu' }] },
      { name: 'Idaho', code: 'id', cities: [{ name: 'Boise' }] },
      { name: 'Illinois', code: 'il', cities: [{ name: 'Chicago' }] },
      { name: 'Indiana', code: 'in', cities: [{ name: 'Indianapolis' }] },
      { name: 'Iowa', code: 'ia', cities: [{ name: 'Des Moines' }] },
      { name: 'Kansas', code: 'ks', cities: [{ name: 'Wichita' }] },
      { name: 'Kentucky', code: 'ky', cities: [{ name: 'Louisville' }] },
      { name: 'Louisiana', code: 'la', cities: [{ name: 'New Orleans' }] },
      { name: 'Maine', code: 'me', cities: [{ name: 'Portland' }] },
      { name: 'Maryland', code: 'md', cities: [{ name: 'Baltimore' }] },
      { name: 'Massachusetts', code: 'ma', cities: [{ name: 'Boston' }] },
      { name: 'Michigan', code: 'mi', cities: [{ name: 'Detroit' }] },
      { name: 'Minnesota', code: 'mn', cities: [{ name: 'Minneapolis' }] },
      { name: 'Mississippi', code: 'ms', cities: [{ name: 'Jackson' }] },
      { name: 'Missouri', code: 'mo', cities: [{ name: 'Kansas City' }, { name: 'St. Louis' }] },
      { name: 'Montana', code: 'mt', cities: [{ name: 'Billings' }] },
      { name: 'Nebraska', code: 'ne', cities: [{ name: 'Omaha' }] },
      { name: 'Nevada', code: 'nv', cities: [{ name: 'Las Vegas' }, { name: 'Reno' }] },
      { name: 'New Hampshire', code: 'nh', cities: [{ name: 'Manchester' }] },
      { name: 'New Jersey', code: 'nj', cities: [{ name: 'Newark' }] },
      { name: 'New Mexico', code: 'nm', cities: [{ name: 'Albuquerque' }] },
      { name: 'New York', code: 'ny', cities: [{ name: 'New York City' }, { name: 'Buffalo' }] },
      { name: 'North Carolina', code: 'nc', cities: [{ name: 'Charlotte' }, { name: 'Raleigh' }] },
      { name: 'North Dakota', code: 'nd', cities: [{ name: 'Fargo' }] },
      { name: 'Ohio', code: 'oh', cities: [{ name: 'Columbus' }, { name: 'Cleveland' }] },
      { name: 'Oklahoma', code: 'ok', cities: [{ name: 'Oklahoma City' }] },
      { name: 'Oregon', code: 'or', cities: [{ name: 'Portland' }] },
      { name: 'Pennsylvania', code: 'pa', cities: [{ name: 'Philadelphia' }, { name: 'Pittsburgh' }] },
      { name: 'Rhode Island', code: 'ri', cities: [{ name: 'Providence' }] },
      { name: 'South Carolina', code: 'sc', cities: [{ name: 'Charleston' }] },
      { name: 'South Dakota', code: 'sd', cities: [{ name: 'Sioux Falls' }] },
      { name: 'Tennessee', code: 'tn', cities: [{ name: 'Nashville' }, { name: 'Memphis' }] },
      { name: 'Texas', code: 'tx', cities: [{ name: 'Houston' }, { name: 'Austin' }, { name: 'Dallas' }] },
      { name: 'Utah', code: 'ut', cities: [{ name: 'Salt Lake City' }] },
      { name: 'Vermont', code: 'vt', cities: [{ name: 'Burlington' }] },
      { name: 'Virginia', code: 'va', cities: [{ name: 'Virginia Beach' }] },
      { name: 'Washington', code: 'wa', cities: [{ name: 'Seattle' }] },
      { name: 'West Virginia', code: 'wv', cities: [{ name: 'Charleston' }] },
      { name: 'Wisconsin', code: 'wi', cities: [{ name: 'Milwaukee' }] },
      { name: 'Wyoming', code: 'wy', cities: [{ name: 'Cheyenne' }] },
    ],
  };

export const au_locations: Country = {
    name: 'Australia',
    code: 'au',
    flagUrl: 'https://i.ibb.co/M7HWKfq/au-flag.png',
    states: [
      { name: 'Australian Capital Territory', code: 'act', cities: [{ name: 'Canberra' }] },
      { name: 'New South Wales', code: 'nsw', cities: [{ name: 'Sydney' }, { name: 'Newcastle' }, { name: 'Wollongong' }] },
      { name: 'Northern Territory', code: 'nt', cities: [{ name: 'Darwin' }, { name: 'Alice Springs' }] },
      { name: 'Queensland', code: 'qld', cities: [{ name: 'Brisbane' }, { name: 'Gold Coast' }, { name: 'Cairns' }] },
      { name: 'South Australia', code: 'sa', cities: [{ name: 'Adelaide' }, { name: 'Mount Gambier' }] },
      { name: 'Tasmania', code: 'tas', cities: [{ name: 'Hobart' }, { name: 'Launceston' }] },
      { name: 'Victoria', code: 'vic', cities: [{ name: 'Melbourne' }, { name: 'Geelong' }, { name: 'Ballarat' }] },
      { name: 'Western Australia', code: 'wa', cities: [{ name: 'Perth' }, { name: 'Fremantle' }, { name: 'Mandurah' }] },
    ],
  };

export const nz_locations: Country = {
    name: 'New Zealand',
    code: 'nz',
    flagUrl: 'https://i.ibb.co/LdYvF7B/nz-flag.png',
    states: [
        { name: 'Auckland Region', code: 'auk', cities: [{ name: 'Auckland' }] },
        { name: 'Wellington Region', code: 'wtg', cities: [{ name: 'Wellington' }] },
    ]
  };

export const ca_locations: Country = {
    name: 'Canada',
    code: 'ca',
    flagUrl: 'https://i.ibb.co/hK4fVv3/ca-flag.png',
    states: [
        { name: 'Ontario', code: 'on', cities: [{ name: 'Toronto' }] },
        { name: 'British Columbia', code: 'bc', cities: [{ name: 'Vancouver' }] },
        { name: 'Quebec', code: 'qc', cities: [{ name: 'Montreal' }] },
    ],
  };

export const gb_locations: Country = {
    name: 'United Kingdom',
    code: 'gb',
    flagUrl: 'https://i.ibb.co/v4t3zTT/gb-flag.png',
    states: [
        { name: 'England', code: 'eng', cities: [{ name: 'London' }, { name: 'Manchester' }] },
        { name: 'Scotland', code: 'sct', cities: [{ name: 'Glasgow' }, { name: 'Edinburgh' }] },
    ],
  };


export const countries: Country[] = [
  us_locations,
  au_locations,
  nz_locations,
  ca_locations,
  gb_locations
];

export const popularModalities = [
    "Yoga",
    "Meditation",
    "Acupuncture",
    "Massage Therapy",
    "Reiki",
    "Naturopathy",
    "Bowen Therapists"
]


export const users: User[] = [
  {
    id: '1',
    name: 'Dr. Evelyn Reed',
    username: 'drevelynreed',
    avatarUrl: 'https://i.ibb.co/L89XJpP/practitioner-1.png',
    role: 'practitioner',
    specialty: 'Mindfulness & Meditation',
    bio: 'Guiding individuals to find peace and clarity through evidence-based mindfulness practices. Certified meditation coach with over 15 years of experience.',
    followers: 12500,
    rating: 4.9,
  },
  {
    id: '2',
    name: 'Aromatherapy HQ',
    username: 'aromatherapyhq',
    avatarUrl: 'https://i.ibb.co/frv3F4k/practitioner-2.png',
    role: 'practitioner',
    specialty: 'Essential Oils & Aromatherapy',
    bio: 'Your source for high-quality essential oils and expert knowledge. We provide courses and workshops for all levels.',
    followers: 48200,
    rating: 4.8,
  },
  {
    id: '3',
    name: 'Samir Joshi',
    username: 'samirjoshi',
    avatarUrl: 'https://i.ibb.co/b3wHwHw/practitioner-3.png',
    role: 'practitioner',
    specialty: 'Yoga & Flexibility',
    bio: 'Hatha and Vinyasa yoga instructor focused on improving flexibility, strength, and mind-body connection. Join my daily live sessions!',
    followers: 8900,
    rating: 4.9,
  },
   {
    id: '4',
    name: 'Maria Flores',
    username: 'mariaflores',
    avatarUrl: 'https://i.ibb.co/yQjJ1c2/practitioner-4.png',
    role: 'practitioner',
    specialty: 'Gut Health',
    bio: 'Helping you heal your gut and transform your health through personalized nutrition and lifestyle changes.',
    followers: 15000,
    rating: 5.0,
  },
  {
    id: '5',
    name: 'Kathleen Smith',
    username: 'kathleensmith',
    avatarUrl: 'https://i.ibb.co/C0W2gjg/practitioner-5.png',
    role: 'practitioner',
    specialty: 'Weight Loss',
    bio: 'A holistic approach to weight loss that addresses the root causes and helps you build a healthy relationship with food.',
    followers: 22000,
    rating: 4.9,
  },
    {
    id: '6',
    name: 'Emily Chen',
    username: 'emilychen',
    avatarUrl: 'https://i.ibb.co/vDY3zTf/practitioner-6.png',
    role: 'practitioner',
    specialty: 'Weight Loss',
    bio: 'Certified personal trainer and nutritionist specializing in sustainable weight loss and hormone balance.',
    followers: 31000,
    rating: 4.8,
  },
  {
    id: '7',
    name: 'Ashley Green',
    username: 'ashleygreen',
    avatarUrl: 'https://i.ibb.co/3kCbcC9/image.png',
    role: 'practitioner',
    specialty: 'Metabolic Health',
    bio: 'Empowering you to take control of your metabolic health for lasting energy and vitality.',
    followers: 18000,
    rating: 4.9,
  },
  {
    id: '8',
    name: 'Jane Doe',
    username: 'janedoe',
    avatarUrl: 'https://i.ibb.co/72jHj3T/member-1.png',
    role: 'member',
    bio: 'On a journey to find balance and wellness. Learning every day!',
  },
  {
    id: '9',
    name: 'John Wellness',
    username: 'johnwellness',
    avatarUrl: 'https://i.ibb.co/dKqfKGM/member-2.png',
    role: 'member',
    bio: 'Exploring herbal remedies and natural living.',
  }
];

export const practitioners = users.filter(u => u.role === 'practitioner') as Practitioner[];
export const members = users.filter(u => u.role === 'member') as Member[];


export const stories: Story[] = [
  {
    id: '1',
    author: {
      name: 'Dr. Evelyn Reed',
      avatarUrl: 'https://i.ibb.co/L89XJpP/practitioner-1.png',
    },
    imageUrl: 'https://i.ibb.co/bJC2SjJ/story-1.png',
    imageHint: 'nature yoga',
  },
  {
    id: '2',
    author: {
      name: 'John Wellness',
      avatarUrl: 'https://i.ibb.co/dKqfKGM/member-2.png',
    },
    imageUrl: 'https://i.ibb.co/Q8M9s6T/story-2.png',
    imageHint: 'herbal tea',
  },
  {
    id: '3',
    author: {
      name: 'Aromatherapy HQ',
      avatarUrl: 'https://i.ibb.co/frv3F4k/practitioner-2.png',
    },
    imageUrl: 'https://i.ibb.co/P9tGq7w/story-3.png',
    imageHint: 'essential oils diffusion',
  },
  {
    id: '4',
    author: {
      name: 'Samir Joshi',
      avatarUrl: 'https://i.ibb.co/b3wHwHw/practitioner-3.png',
    },
    imageUrl: 'https://i.ibb.co/Qn1xS4B/story-4.png',
    imageHint: 'yoga pose sunset',
  },
  {
    id: '5',
    author: {
      name: 'Jane Doe',
      avatarUrl: 'https://i.ibb.co/72jHj3T/member-1.png',
    },
    imageUrl: 'https://i.ibb.co/N2DmzTr/story-5.png',
    imageHint: 'healthy food bowl',
  },
];


export const posts: Post[] = [
  {
    id: '1',
    author: {
      name: 'Dr. Evelyn Reed',
      username: 'drevelynreed',
      avatarUrl: 'https://i.ibb.co/L89XJpP/practitioner-1.png',
      role: 'practitioner',
    },
    content: 'Just published a new guide on the benefits of mindful meditation for stress reduction. It includes simple exercises you can do anywhere. Check it out in my courses section! #meditation #mindfulness #stressfree',
    imageUrl: 'https://i.ibb.co/6y4jQPQ/post-1.png',
    imageHint: 'meditation nature',
    likes: 120,
    comments: [
      { id: 'c1', author: { name: 'John Wellness', avatarUrl: 'https://i.ibb.co/dKqfKGM/member-2.png' }, content: 'This is amazing, thank you for sharing!', createdAt: '1h ago' },
      { id: 'c2', author: { name: 'Jane Doe', avatarUrl: 'https://i.ibb.co/72jHj3T/member-1.png' }, content: 'I was just looking for something like this.', createdAt: '45m ago' },
    ],
    shares: 22,
    createdAt: '2h ago',
  },
  {
    id: '2',
    author: {
      name: 'John Wellness',
      username: 'johnwellness',
      avatarUrl: 'https://i.ibb.co/dKqfKGM/member-2.png',
      role: 'member',
    },
    content: 'Starting my journey with herbal remedies. Any tips for a beginner? I\'m particularly interested in ingredients for better sleep. 😴 #herbalremedies #naturalsleep',
    likes: 58,
    comments: [],
    shares: 5,
    createdAt: '5h ago',
  },
  {
    id: '3',
    author: {
      name: 'Aromatherapy HQ',
      username: 'aromatherapyhq',
      avatarUrl: 'https://i.ibb.co/frv3F4k/practitioner-2.png',
      role: 'practitioner',
    },
    content: 'Our live workshop on essential oils for focus and concentration is happening this Friday! We\'ll explore the science behind scents like rosemary and peppermint. Limited spots available, link in bio to register. #aromatherapy #essentialoils #focus',
    imageUrl: 'https://i.ibb.co/b3y5W84/post-2.png',
    imageHint: 'essential oils',
    likes: 250,
    comments: [
      { id: 'c3', author: { name: 'Dr. Evelyn Reed', avatarUrl: 'https://i.ibb.co/L89XJpP/practitioner-1.png' }, content: 'Can\'t wait to join!', createdAt: '2h ago' },
    ],
    shares: 41,
    createdAt: '1d ago',
  },
];

export const courses: Course[] = [
  {
    id: '1',
    title: 'Mindful Meditation for Beginners',
    description: 'Learn the fundamentals of meditation in this 4-week course.',
    imageUrl: 'https://i.ibb.co/cQhTfQ2/course-1.png',
    imageHint: 'meditation',
    price: 49.99,
  },
  {
    id: '2',
    title: 'Advanced Aromatherapy Techniques',
    description: 'Deepen your understanding of essential oil blending and application.',
    imageUrl: 'https://i.ibb.co/dJqYpS6/course-2.png',
    imageHint: 'oils bottle',
    price: 99.99,
  },
];

export const events: Event[] = [
  {
    id: '1',
    title: 'Live Q&A: Stress Management',
    date: 'Dec 15, 2023 - 7:00 PM EST',
    description: 'Join Dr. Evelyn Reed for a live session answering your questions on stress.',
    imageUrl: 'https://i.ibb.co/RHYgT15/event-1.png',
    imageHint: 'questions answers',
  },
  {
    id: '2',
    title: 'Yoga for Flexibility Workshop',
    date: 'Dec 18, 2023 - 10:00 AM PST',
    description: 'A 2-hour workshop with Samir Joshi focusing on key poses to improve flexibility.',
    imageUrl: 'https://i.ibb.co/hZJ4wVz/event-2.png',
    imageHint: 'yoga stretching',
  },
];

export const groups: Group[] = [
  {
    id: '1',
    name: 'Yoga for Beginners',
    description: 'A friendly community to start your yoga journey. Share tips, ask questions, and grow together.',
    memberCount: 1200,
    coverImageUrl: 'https://i.ibb.co/wJvjZgC/group-1.png',
    imageHint: 'yoga class',
  },
  {
    id: '2',
    name: 'Herbal Remedies',
    description: 'Explore the world of natural medicine with fellow herbal enthusiasts.',
    memberCount: 5600,
    coverImageUrl: 'https://i.ibb.co/0Vp9v6G/group-2.png',
    imageHint: 'herbs spices',
  },
  {
    id: '3',
    name: 'Meditation & Mindfulness',
    description: 'A space for daily practice, discussion, and finding inner peace.',
    memberCount: 8900,
    coverImageUrl: 'https://i.ibb.co/8mjcBDg/group-3.png',
    imageHint: 'zen stones',
  },
];

export const reviews: Review[] = [
  {
    id: '1',
    author: 'Jane Doe',
    rating: 5,
    content: "Dr. Reed's guidance has been life-changing. Her mindfulness techniques helped me navigate a very stressful period in my life with a sense of calm I never thought possible.",
  },
  {
    id: '2',
    author: 'John Wellness',
    rating: 5,
    content: 'The "Mindful Meditation for Beginners" course was the perfect introduction. Clear, concise, and incredibly effective. I feel more centered and focused every day.',
  },
  {
    id: '3',
    author: 'Alex Johnson',
    rating: 4,
    content: "A wealth of knowledge and a truly compassionate practitioner. The sessions are insightful and have given me practical tools to manage my anxiety.",
  },
  {
    id: '4',
    author: 'Samantha Lee',
    rating: 5,
    content: "I was skeptical about online sessions, but Dr. Reed creates a warm and supportive environment. I've learned so much and highly recommend her.",
  }
];

export const modalitiesData = [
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
    category: 'Mind-Body & Movement Therapies',
    items: [
      'Meditation Teachers',
      'Yoga Instructors',
      'Pilates',
      'Tai Chi & Qigong Instructors',
      'Breathwork Facilitators',
      'Somatic Therapists',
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
    category: 'Massage & Bodywork Therapies',
    items: [
      'Massage Therapists',
      'Swedish Massage Therapists',
      'Deep Tissue Massage Therapists',
      'Sports Massage Therapists',
      'Thai Massage Therapists',
      'Cupping Therapists',
      'Acupressure Therapists',
      'Craniosacral Therapists',
      'Rolfing Practitioners',
      'Bowen Therapists',
      'Myofascial Release Therapists',
      'Trigger Point Release Therapists',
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
    category: 'Pregnancy & Child Wellness Services',
    items: [
      'Prenatal Educators',
      'Doulas',
      'Prenatal Yoga Instructors',
      'Infant Massage Therapists',
    ],
  },
];
