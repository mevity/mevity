
import type { Message, Conversation } from "@/contexts/MessageContext";

export type UserRole = 'practitioner' | 'member';

export type BaseUser = {
  id: string;
  name: string;
  username: string;
  avatarUrl: string;
  bannerUrl: string;
  role: UserRole;
};

export type Member = BaseUser & {
  role: 'member';
  bio: string;
};

export type Practitioner = BaseUser & {
  role: 'practitioner';
  specialty: string;
  singularSpecialty: string;
  bio: string;
  followers: number;
  rating: number;
  city: string;
  country: string;
  region: string;
  certifications?: string[];
  healthTopics?: string[];
};

export type User = Practitioner | Member;

export type Comment = {
  id:string;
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
  id?: string; // Document ID from Firestore
  name: string;
  code: string;
  flagUrl: string;
  states: State[];
};

export type Modality = {
  id: string; // slug
  name: string;
  singular: string;
  category: string;
  seo: {
    adjective: string;
    goals: string[];
  };
};

export type HealthTopic = {
  name: string;
  description: string;
};

export type HealthTopicCategory = {
  category: string;
  description: string;
  topics: HealthTopic[];
};


export const users: User[] = [
  {
    id: '1',
    name: 'Dr. Evelyn Reed',
    username: 'drevelynreed',
    avatarUrl: 'https://firebasestorage.googleapis.com/v0/b/mevity-connect.firebasestorage.app/o/Platform%2FEva.jpg?alt=media&token=bbf224b6-a703-4fc4-8b69-2b7d13fdbd94',
    bannerUrl: 'https://placehold.co/600x200.png',
    role: 'practitioner',
    specialty: 'Meditation Teachers',
    singularSpecialty: 'Meditation Teacher',
    bio: 'Guiding individuals to find peace and clarity through evidence-based mindfulness practices. Certified meditation coach with over 15 years of experience.',
    followers: 12500,
    rating: 4.9,
    city: 'New York',
    country: 'USA',
    region: 'NY',
    certifications: ['Certified Mindfulness Coach (CMC)', 'Meditation Specialist (MS-I)'],
    healthTopics: ['Stress & Anxiety', 'Emotional Resilience', 'Mindfulness & Meditation'],
  },
  {
    id: '2',
    name: 'Aromatherapy HQ',
    username: 'aromatherapyhq',
    avatarUrl: 'https://firebasestorage.googleapis.com/v0/b/mevity-connect.firebasestorage.app/o/Platform%2FLaura.jpg?alt=media&token=71034207-8fa5-4d3c-8317-4ec09d47f683',
    bannerUrl: 'https://placehold.co/600x200.png',
    role: 'practitioner',
    specialty: 'Aromatherapists',
    singularSpecialty: 'Aromatherapist',
    bio: 'Your source for high-quality essential oils and expert knowledge. We provide courses and workshops for all levels.',
    followers: 48200,
    rating: 4.8,
    city: 'London',
    country: 'UK',
    region: 'England',
    certifications: ['Certified Clinical Aromatherapist (CCA)'],
    healthTopics: ['Stress & Anxiety', 'Sleep Support', 'Emotional Resilience'],
  },
  {
    id: '3',
    name: 'Samir Joshi',
    username: 'samirjoshi',
    avatarUrl: 'https://firebasestorage.googleapis.com/v0/b/mevity-connect.firebasestorage.app/o/Platform%2FAdam.jpg?alt=media&token=2ff98f9a-c7de-4088-81c9-c9452e4913d4',
    bannerUrl: 'https://placehold.co/600x200.png',
    role: 'practitioner',
    specialty: 'Yoga Instructors',
    singularSpecialty: 'Yoga Instructor',
    bio: 'Hatha and Vinyasa yoga instructor focused on improving flexibility, strength, and mind-body connection. Join my daily live sessions!',
    followers: 8900,
    rating: 4.9,
    city: 'Toronto',
    country: 'Canada',
    region: 'ON',
    certifications: ['Registered Yoga Teacher (RYT 500)'],
    healthTopics: ['Mobility & Flexibility', 'Stress & Anxiety', 'Strength & Conditioning'],
  },
   {
    id: '4',
    name: 'Maria Flores',
    username: 'mariaflores',
    avatarUrl: 'https://firebasestorage.googleapis.com/v0/b/mevity-connect.firebasestorage.app/o/Platform%2FJane.jpg?alt=media&token=15afa75b-5f66-406c-84ec-b8d661d06852',
    bannerUrl: 'https://placehold.co/600x200.png',
    role: 'practitioner',
    specialty: 'Functional Nutritionists',
    singularSpecialty: 'Functional Nutritionist',
    bio: 'Helping you heal your gut and transform your health through personalized nutrition and lifestyle changes.',
    followers: 15000,
    rating: 5.0,
    city: 'Los Angeles',
    country: 'USA',
    region: 'CA',
    certifications: ['Certified Functional Nutrition Counselor (CFNC)'],
    healthTopics: ['Gut Health', 'Inflammation Reduction', 'Food Allergies & Intolerances'],
  },
  {
    id: '5',
    name: 'John Smith',
    username: 'johnsmith',
    avatarUrl: 'https://firebasestorage.googleapis.com/v0/b/mevity-connect.firebasestorage.app/o/Platform%2FCharles.jpg?alt=media&token=8dc57599-4db5-4bb4-bed7-08aa124dc08c',
    bannerUrl: 'https://placehold.co/600x200.png',
    role: 'practitioner',
    specialty: 'Weight Loss Coaches',
    singularSpecialty: 'Weight Loss Coach',
    bio: 'A holistic approach to weight loss that addresses the root causes and helps you build a healthy relationship with food.',
    followers: 22000,
    rating: 4.9,
    city: 'Sydney',
    country: 'Australia',
    region: 'NSW',
    certifications: ['Certified Health Coach (CHC)'],
    healthTopics: ['Weight Management', 'Healthy Eating & Meal Planning', 'Behavioral Change'],
  },
    {
    id: '6',
    name: 'Emily Chen',
    username: 'emilychen',
    avatarUrl: 'https://firebasestorage.googleapis.com/v0/b/mevity-connect.firebasestorage.app/o/Platform%2FEmily.jpg?alt=media&token=8cb43075-9ff0-4bd0-ac61-6342c78b3769',
    bannerUrl: 'https://placehold.co/600x200.png',
    role: 'practitioner',
    specialty: 'Weight Loss Coaches',
    singularSpecialty: 'Weight Loss Coach',
    bio: 'Certified personal trainer and nutritionist specializing in sustainable weight loss and hormone balance.',
    followers: 31000,
    rating: 4.8,
    city: 'Vancouver',
    country: 'Canada',
    region: 'BC',
    certifications: ['Certified Personal Trainer (CPT)', 'Precision Nutrition Level 1 (PN1)'],
    healthTopics: ['Weight Management', 'Hormone Balance', 'Strength & Conditioning'],
  },
  {
    id: '7',
    name: 'Ashley Green',
    username: 'ashleygreen',
    avatarUrl: 'https://firebasestorage.googleapis.com/v0/b/mevity-connect.firebasestorage.app/o/Platform%2FTina.jpg?alt=media&token=c44e10dc-4991-4721-9c21-62b114299d8f',
    bannerUrl: 'https://placehold.co/600x200.png',
    role: 'practitioner',
    specialty: 'Functional Medicine Practitioners',
    singularSpecialty: 'Functional Medicine Practitioner',
    bio: 'Empowering you to take control of your metabolic health for lasting energy and vitality.',
    followers: 18000,
    rating: 4.9,
    city: 'Auckland',
    country: 'New Zealand',
    region: 'Auckland',
    certifications: ['Institute for Functional Medicine Certified Practitioner (IFMCP)'],
    healthTopics: ['Metabolic Health', 'Thyroid Health', 'Nutrition for Energy'],
  },
  {
    id: '8',
    name: 'Jane Doe',
    username: 'janedoe',
    avatarUrl: 'https://firebasestorage.googleapis.com/v0/b/mevity-connect.firebasestorage.app/o/Platform%2FJane-Doe.jpg?alt=media&token=3cc590f1-4baf-47ee-b1b5-15f921af4a93',
    bannerUrl: 'https://placehold.co/600x200.png',
    role: 'member',
    bio: 'On a journey to find balance and wellness. Learning every day!',
  },
  {
    id: '9',
    name: 'John Wellness',
    username: 'johnwellness',
    avatarUrl: 'https://firebasestorage.googleapis.com/v0/b/mevity-connect.firebasestorage.app/o/Platform%2FJohn.jpg?alt=media&token=987f99ac-b8c0-4dc5-b609-1177802023ba',
    bannerUrl: 'https://placehold.co/600x200.png',
    role: 'member',
    bio: 'Exploring herbal remedies and natural living.',
  },
  {
    id: '10',
    name: 'Sara Johnson',
    username: 'sarajohnson',
    avatarUrl: 'https://placehold.co/100x100.png',
    bannerUrl: 'https://placehold.co/600x200.png',
    role: 'member',
    bio: 'Yoga enthusiast and tea lover.',
  },
  {
    id: '11',
    name: 'Mike Davis',
    username: 'mikedavis',
    avatarUrl: 'https://placehold.co/100x100.png',
    bannerUrl: 'https://placehold.co/600x200.png',
    role: 'member',
    bio: 'Discovering the power of meditation.',
  }
];

export const practitioners = users.filter(u => u.role === 'practitioner') as Practitioner[];
export const members = users.filter(u => u.role === 'member') as Member[];


export const stories: Story[] = [
  {
    id: '1',
    author: {
      name: 'Dr. Evelyn Reed',
      avatarUrl: 'https://placehold.co/100x100.png',
    },
    imageUrl: 'https://placehold.co/150x250.png',
    imageHint: 'nature yoga',
  },
  {
    id: '2',
    author: {
      name: 'John Wellness',
      avatarUrl: 'https://placehold.co/100x100.png',
    },
    imageUrl: 'https://placehold.co/150x250.png',
    imageHint: 'herbal tea',
  },
  {
    id: '3',
    author: {
      name: 'Aromatherapy HQ',
      avatarUrl: 'https://placehold.co/100x100.png',
    },
    imageUrl: 'https://placehold.co/150x250.png',
    imageHint: 'essential oils diffusion',
  },
  {
    id: '4',
    author: {
      name: 'Samir Joshi',
      avatarUrl: 'https://placehold.co/100x100.png',
    },
    imageUrl: 'https://placehold.co/150x250.png',
    imageHint: 'yoga pose sunset',
  },
  {
    id: '5',
    author: {
      name: 'Jane Doe',
      avatarUrl: 'https://placehold.co/100x100.png',
    },
    imageUrl: 'https://placehold.co/150x250.png',
    imageHint: 'healthy food bowl',
  },
];


export const posts: Post[] = [
  {
    id: '1',
    author: {
      name: 'Dr. Evelyn Reed',
      username: 'drevelynreed',
      avatarUrl: 'https://placehold.co/100x100.png',
      role: 'practitioner',
    },
    content: 'Just published a new guide on the benefits of mindful meditation for stress reduction. It includes simple exercises you can do anywhere. Check it out in my courses section! #meditation #mindfulness #stressfree',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'meditation nature',
    likes: 120,
    comments: [
      { id: 'c1', author: { name: 'John Wellness', avatarUrl: 'https://placehold.co/100x100.png' }, content: 'This is amazing, thank you for sharing!', createdAt: '1h ago' },
      { id: 'c2', author: { name: 'Jane Doe', avatarUrl: 'https://placehold.co/100x100.png' }, content: 'I was just looking for something like this.', createdAt: '45m ago' },
    ],
    shares: 22,
    createdAt: '2h ago',
  },
  {
    id: '2',
    author: {
      name: 'John Wellness',
      username: 'johnwellness',
      avatarUrl: 'https://placehold.co/100x100.png',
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
      avatarUrl: 'https://placehold.co/100x100.png',
      role: 'practitioner',
    },
    content: 'Our live workshop on essential oils for focus and concentration is happening this Friday! We\'ll explore the science behind scents like rosemary and peppermint. Limited spots available, link in bio to register. #aromatherapy #essentialoils #focus',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'essential oils',
    likes: 250,
    comments: [
      { id: 'c3', author: { name: 'Dr. Evelyn Reed', avatarUrl: 'https://placehold.co/100x100.png' }, content: 'Can\'t wait to join!', createdAt: '2h ago' },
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
    imageUrl: 'https://placehold.co/300x200.png',
    imageHint: 'meditation',
    price: 49.99,
  },
  {
    id: '2',
    title: 'Advanced Aromatherapy Techniques',
    description: 'Deepen your understanding of essential oil blending and application.',
    imageUrl: 'https://placehold.co/300x200.png',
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
    imageUrl: 'https://placehold.co/300x200.png',
    imageHint: 'questions answers',
  },
  {
    id: '2',
    title: 'Yoga for Flexibility Workshop',
    date: 'Dec 18, 2023 - 10:00 AM PST',
    description: 'A 2-hour workshop with Samir Joshi focusing on key poses to improve flexibility.',
    imageUrl: 'https://placehold.co/300x200.png',
    imageHint: 'yoga stretching',
  },
];

export const groups: Group[] = [
  {
    id: '1',
    name: 'Yoga for Beginners',
    description: 'A friendly community to start your yoga journey. Share tips, ask questions, and grow together.',
    memberCount: 1200,
    coverImageUrl: 'https://placehold.co/400x200.png',
    imageHint: 'yoga class',
  },
  {
    id: '2',
    name: 'Herbal Remedies',
    description: 'Explore the world of natural medicine with fellow herbal enthusiasts.',
    memberCount: 5600,
    coverImageUrl: 'https://placehold.co/400x200.png',
    imageHint: 'herbs spices',
  },
  {
    id: '3',
    name: 'Meditation & Mindfulness',
    description: 'A space for daily practice, discussion, and finding inner peace.',
    memberCount: 8900,
    coverImageUrl: 'https://placehold.co/400x200.png',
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

export const healthTopicsData: HealthTopicCategory[] = [
  {
    category: 'Mental & Emotional Wellbeing',
    description: 'Explore practical guidance, expert support, and community resources on mental and emotional wellbeing. Discover trusted information, events, and courses to help you build resilience and live with balance.',
    topics: [
      { name: 'Stress & Anxiety', description: 'Explore practical guidance, expert support, and community resources on stress and anxiety. Discover trusted information, events, and courses to help you find calm and reduce daily pressures.' },
      { name: 'Depression Support', description: 'Explore practical guidance, expert support, and community resources on depression support. Discover trusted information, events, and courses to help you find hope and improve emotional health.' },
      { name: 'Mindfulness & Meditation', description: 'Explore practical guidance, expert support, and community resources on mindfulness and meditation. Discover trusted information, events, and courses to help you improve focus and reduce stress.' },
      { name: 'Emotional Resilience', description: 'Explore practical guidance, expert support, and community resources on emotional resilience. Discover trusted information, events, and courses to help you adapt and thrive in challenging times.' },
      { name: 'ADHD & Focus', description: 'Explore practical guidance, expert support, and community resources on ADHD and focus. Discover trusted information, events, and courses to help you improve attention and daily productivity.' },
      { name: 'Trauma & PTSD Support', description: 'Explore practical guidance, expert support, and community resources on trauma and PTSD support. Discover trusted information, events, and courses to help you heal and build emotional safety.' },
      { name: 'Grief & Loss Support', description: 'Explore practical guidance, expert support, and community resources on grief and loss support. Discover trusted information, events, and courses to help you cope and find comfort.' },
    ],
  },
  {
    category: 'Physical Health & Chronic Conditions',
    description: 'Explore practical guidance, expert support, and community resources on physical health and chronic conditions. Discover trusted information, events, and courses to help you manage and improve wellbeing.',
    topics: [
      { name: 'Chronic Pain', description: 'Explore practical guidance, expert support, and community resources on chronic pain. Discover trusted information, events, and courses to help you manage discomfort and stay active.' },
      { name: 'Autoimmune Conditions', description: 'Explore practical guidance, expert support, and community resources on autoimmune conditions. Discover trusted information, events, and courses to help you support immune balance.' },
      { name: 'Arthritis & Joint Health', description: 'Explore practical guidance, expert support, and community resources on arthritis and joint health. Discover trusted information, events, and courses to help you improve mobility and reduce discomfort.' },
      { name: 'Cardiovascular Health', description: 'Explore practical guidance, expert support, and community resources on cardiovascular health. Discover trusted information, events, and courses to help you support heart health.' },
      { name: 'Diabetes Support', description: 'Explore practical guidance, expert support, and community resources on diabetes support. Discover trusted information, events, and courses to help you manage blood sugar and overall health.' },
      { name: 'Respiratory Health (Asthma, COPD)', description: 'Explore practical guidance, expert support, and community resources on respiratory health. Discover trusted information, events, and courses to help you improve breathing and lung function.' },
      { name: 'Cancer Support & Recovery', description: 'Explore practical guidance, expert support, and community resources on cancer support and recovery. Discover trusted information, events, and courses to help you manage treatment and recovery.' },
    ],
  },
  {
    category: 'Nutrition & Digestive Health',
    description: 'Explore practical guidance, expert support, and community resources on nutrition and digestive health. Discover trusted information, events, and courses to help you improve gut function and energy.',
    topics: [
      { name: 'Gut Health', description: 'Explore practical guidance, expert support, and community resources on gut health. Discover trusted information, events, and courses to help you improve digestion and overall wellbeing.' },
      { name: 'Healthy Eating & Meal Planning', description: 'Explore practical guidance, expert support, and community resources on healthy eating and meal planning. Discover trusted information, events, and courses to help you enjoy balanced nutrition.' },
      { name: 'Food Allergies & Intolerances', description: 'Explore practical guidance, expert support, and community resources on food allergies and intolerances. Discover trusted information, events, and courses to help you eat safely and confidently.' },
      { name: 'Weight Management', description: 'Explore practical guidance, expert support, and community resources on weight management. Discover trusted information, events, and courses to help you reach and maintain a healthy weight.' },
      { name: 'Detox & Cleansing', description: 'Explore practical guidance, expert support, and community resources on detox and cleansing. Discover trusted information, events, and courses to help you support natural detox processes.' },
      { name: 'Nutrition for Energy', description: 'Explore practical guidance, expert support, and community resources on nutrition for energy. Discover trusted information, events, and courses to help you feel more energised and focused.' },
    ],
  },
  {
    category: 'Hormonal & Reproductive Health',
    description: 'Explore practical guidance, expert support, and community resources on hormonal and reproductive health. Discover trusted information, events, and courses to help you maintain balance.',
    topics: [
      { name: 'Hormone Balance', description: 'Explore practical guidance, expert support, and community resources on hormone balance. Discover trusted information, events, and courses to help you improve energy, mood, and wellbeing.' },
      { name: 'Thyroid Health', description: 'Explore practical guidance, expert support, and community resources on thyroid health. Discover trusted information, events, and courses to help you support metabolism and energy.' },
      { name: 'Menopause & Perimenopause', description: 'Explore practical guidance, expert support, and community resources on menopause and perimenopause. Discover trusted information, events, and courses to help you navigate hormonal changes.' },
      { name: 'PCOS Support', description: 'Explore practical guidance, expert support, and community resources on PCOS support. Discover trusted information, events, and courses to help you manage symptoms and improve health.' },
      { name: 'Fertility & Reproductive Health', description: 'Explore practical guidance, expert support, and community resources on fertility and reproductive health. Discover trusted information, events, and courses to help you on your journey.' },
      { name: 'Pregnancy & Postnatal Care', description: 'Explore practical guidance, expert support, and community resources on pregnancy and postnatal care. Discover trusted information, events, and courses to help you support maternal and infant wellbeing.' },
    ],
  },
  {
    category: 'Sleep & Recovery',
    description: 'Explore practical guidance, expert support, and community resources on sleep and recovery. Discover trusted information, events, and courses to help you restore energy and improve rest.',
    topics: [
      { name: 'Sleep Support', description: 'Explore practical guidance, expert support, and community resources on sleep support. Discover trusted information, events, and courses to help you sleep better and wake refreshed.' },
      { name: 'Insomnia Solutions', description: 'Explore practical guidance, expert support, and community resources on insomnia solutions. Discover trusted information, events, and courses to help you improve sleep quality and duration.' },
      { name: 'Rest & Recovery Strategies', description: 'Explore practical guidance, expert support, and community resources on rest and recovery strategies. Discover trusted information, events, and courses to help you recharge effectively.' },
    ],
  },
  {
    category: 'Immune & Preventive Health',
    description: 'Explore practical guidance, expert support, and community resources on immune and preventive health. Discover trusted information, events, and courses to help you strengthen your body’s defences.',
    topics: [
      { name: 'Immune Health', description: 'Explore practical guidance, expert support, and community resources on immune health. Discover trusted information, events, and courses to help you stay strong year-round.' },
      { name: 'Preventive Wellness', description: 'Explore practical guidance, expert support, and community resources on preventive wellness. Discover trusted information, events, and courses to help you reduce risk and maintain health.' },
      { name: 'Inflammation Reduction', description: 'Explore practical guidance, expert support, and community resources on inflammation reduction. Discover trusted information, events, and courses to help you lower inflammation and improve wellbeing.' },
    ],
  },
  {
    category: 'Fitness & Movement',
    description: 'Explore practical guidance, expert support, and community resources on fitness and movement. Discover trusted information, events, and courses to help you stay active and healthy.',
    topics: [
      { name: 'Strength & Conditioning', description: 'Explore practical guidance, expert support, and community resources on strength and conditioning. Discover trusted information, events, and courses to help you build power and endurance.' },
      { name: 'Mobility & Flexibility', description: 'Explore practical guidance, expert support, and community resources on mobility and flexibility. Discover trusted information, events, and courses to help you move with ease.' },
      { name: 'Sports Performance', description: 'Explore practical guidance, expert support, and community resources on sports performance. Discover trusted information, events, and courses to help you train smarter and compete better.' },
      { name: 'Injury Prevention & Recovery', description: 'Explore practical guidance, expert support, and community resources on injury prevention and recovery. Discover trusted information, events, and courses to help you stay healthy and heal effectively.' },
    ],
  },
  {
    category: 'Lifestyle & Personal Growth',
    description: 'Explore practical guidance, expert support, and community resources on lifestyle and personal growth. Discover trusted information, events, and courses to help you create positive change.',
    topics: [
      { name: 'Workplace Wellness', description: 'Explore practical guidance, expert support, and community resources on workplace wellness. Discover trusted information, events, and courses to help you improve health and productivity at work.' },
      { name: 'Healthy Relationships', description: 'Explore practical guidance, expert support, and community resources on healthy relationships. Discover trusted information, events, and courses to help you strengthen connection and communication.' },
      { name: 'Self-Care Practices', description: 'Explore practical guidance, expert support, and community resources on self-care practices. Discover trusted information, events, and courses to help you restore balance and wellbeing.' },
      { name: 'Digital Detox', description: 'Explore practical guidance, expert support, and community resources on digital detox. Discover trusted information, events, and courses to help you reduce screen time and reconnect with life.' },
      { name: 'Life Transitions & Change Management', description: 'Explore practical guidance, expert support, and community resources on life transitions and change management. Discover trusted information, events, and courses to help you adapt with confidence.' },
    ],
  },
];

const createSlug = (text: string) => {
  return text.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-');
}

export const allModalities: Modality[] = [
    // Massage & Bodywork Therapies
    { name: "Massage Therapists", singular: "Massage Therapist", category: 'Massage & Bodywork Therapies', seo: { adjective: "qualified", goals: ["pain relief", "muscle recovery", "relaxation"] }},
    { name: "Swedish Massage Therapists", singular: "Swedish Massage Therapist", category: 'Massage & Bodywork Therapies', seo: { adjective: "qualified", goals: ["relaxation", "stress reduction", "muscle relief"] }},
    { name: "Deep Tissue Massage Therapists", singular: "Deep Tissue Massage Therapist", category: 'Massage & Bodywork Therapies', seo: { adjective: "experienced", goals: ["pain relief", "injury recovery", "muscle release"] }},
    { name: "Sports Massage Therapists", singular: "Sports Massage Therapist", category: 'Massage & Bodywork Therapies', seo: { adjective: "experienced", goals: ["muscle recovery", "injury prevention", "performance support"] }},
    { name: "Thai Massage Therapists", singular: "Thai Massage Therapist", category: 'Massage & Bodywork Therapies', seo: { adjective: "qualified", goals: ["flexibility", "relaxation", "energy balance"] }},
    { name: "Cupping Therapists", singular: "Cupping Therapist", category: 'Massage & Bodywork Therapies', seo: { adjective: "qualified", goals: ["pain relief", "blood flow", "muscle recovery"] }},
    { name: "Acupressure Therapists", singular: "Acupressure Therapist", category: 'Massage & Bodywork Therapies', seo: { adjective: "qualified", goals: ["pain relief", "energy flow", "relaxation"] }},
    { name: "Craniosacral Therapists", singular: "Craniosacral Therapist", category: 'Massage & Bodywork Therapies', seo: { adjective: "qualified", goals: ["stress relief", "nervous system balance", "relaxation"] }},
    { name: "Rolfing Practitioners", singular: "Rolfing Practitioner", category: 'Massage & Bodywork Therapies', seo: { adjective: "experienced", goals: ["posture improvement", "pain relief", "mobility"] }},
    { name: "Bowen Therapists", singular: "Bowen Therapist", category: 'Massage & Bodywork Therapies', seo: { adjective: "qualified", goals: ["pain relief", "body alignment", "relaxation"] }},
    { name: "Myofascial Release Therapists", singular: "Myofascial Release Therapist", category: 'Massage & Bodywork Therapies', seo: { adjective: "experienced", goals: ["pain relief", "mobility", "muscle release"] }},
    { name: "Trigger Point Release Therapists", singular: "Trigger Point Release Therapist", category: 'Massage & Bodywork Therapies', seo: { adjective: "qualified", goals: ["pain relief", "muscle relaxation", "mobility"] }},
    { name: "Lymphatic Drainage Therapists", singular: "Lymphatic Drainage Therapist", category: 'Massage & Bodywork Therapies', seo: { adjective: "qualified", goals: ["detoxification", "immune support", "relaxation"] }},
    { name: "Shiatsu Practitioners", singular: "Shiatsu Practitioner", category: 'Massage & Bodywork Therapies', seo: { adjective: "experienced", goals: ["energy balance", "relaxation", "stress relief"] }},
    { name: "Trigger Point Therapists", singular: "Trigger Point Therapist", category: 'Massage & Bodywork Therapies', seo: { adjective: "qualified", goals: ["pain relief", "muscle tension", "mobility"] }},
    
    // Mind-Body & Movement Therapies
    { name: "Meditation Teachers", singular: "Meditation Teacher", category: 'Mind-Body & Movement Therapies', seo: { adjective: "experienced", goals: ["mindfulness", "relaxation", "clarity"] }},
    { name: "Yoga Instructors", singular: "Yoga Instructor", category: 'Mind-Body & Movement Therapies', seo: { adjective: "experienced", goals: ["flexibility", "relaxation", "balance"] }},
    { name: "Pilates", singular: "Pilates Instructor", category: 'Mind-Body & Movement Therapies', seo: { adjective: "experienced", goals: ["core strength", "flexibility", "balance"] }},
    { name: "Tai Chi & Qigong Instructors", singular: "Tai Chi & Qigong Instructor", category: 'Mind-Body & Movement Therapies', seo: { adjective: "experienced", goals: ["balance", "energy flow", "flexibility"] }},
    { name: "Breathwork Facilitators", singular: "Breathwork Facilitator", category: 'Mind-Body & Movement Therapies', seo: { adjective: "experienced", goals: ["relaxation", "clarity", "energy"] }},
    { name: "Somatic Therapists", singular: "Somatic Therapist", category: 'Mind-Body & Movement Therapies', seo: { adjective: "experienced", goals: ["body awareness", "healing", "relaxation"] }},
    { name: "Dance Movement Therapists", singular: "Dance Movement Therapist", category: 'Mind-Body & Movement Therapies', seo: { adjective: "qualified", goals: ["emotional expression", "body awareness", "healing"] }},
    { name: "Qi Gong Instructors", singular: "Qi Gong Instructor", category: 'Mind-Body & Movement Therapies', seo: { adjective: "experienced", goals: ["energy flow", "balance", "vitality"] }},

    // Counseling & Mental Health
    { name: "Counselors", singular: "Counselor", category: 'Counseling & Mental Health', seo: { adjective: "qualified", goals: ["emotional wellbeing", "mental clarity", "resilience"] }},
    { name: "Psychologists", singular: "Psychologist", category: 'Counseling & Mental Health', seo: { adjective: "qualified", goals: ["mental health", "emotional balance", "resilience"] }},
    { name: "Psychotherapists", singular: "Psychotherapist", category: 'Counseling & Mental Health', seo: { adjective: "qualified", goals: ["emotional wellbeing", "mental clarity", "healing"] }},
    { name: "Hypnotherapists", singular: "Hypnotherapist", category: 'Counseling & Mental Health', seo: { adjective: "experienced", goals: ["habit change", "stress relief", "clarity"] }},
    { name: "Art Therapists", singular: "Art Therapist", category: 'Counseling & Mental Health', seo: { adjective: "qualified", goals: ["self-expression", "emotional healing", "creativity"] }},
    { name: "Music Therapists", singular: "Music Therapist", category: 'Counseling & Mental Health', seo: { adjective: "qualified", goals: ["emotional expression", "healing", "wellbeing"] }},
    { name: "Play Therapists", singular: "Play Therapist", category: 'Counseling & Mental Health', seo: { adjective: "qualified", goals: ["child development", "emotional expression", "healing"] }},

    // Holistic & Alternative Medicine
    { name: "Ayurvedic Practitioners", singular: "Ayurvedic Practitioner", category: 'Holistic & Alternative Medicine', seo: { adjective: "experienced", goals: ["natural healing", "balance", "wellbeing"] }},
    { name: "Ayurvedic Bodyworkers", singular: "Ayurvedic Bodyworker", category: 'Holistic & Alternative Medicine', seo: { adjective: "qualified", goals: ["relaxation", "detox", "balance"] }},
    { name: "Traditional Chinese Medicine Practitioners", singular: "Traditional Chinese Medicine Practitioner", category: 'Holistic & Alternative Medicine', seo: { adjective: "experienced", goals: ["natural healing", "balance", "prevention"] }},
    { name: "Acupuncturists", singular: "Acupuncturist", category: 'Holistic & Alternative Medicine', seo: { adjective: "qualified", goals: ["pain relief", "energy flow", "balance"] }},
    { name: "Naturopaths", singular: "Naturopath", category: 'Holistic & Alternative Medicine', seo: { adjective: "qualified", goals: ["natural healing", "prevention", "wellbeing"] }},
    { name: "Homeopaths", singular: "Homeopath", category: 'Holistic & Alternative Medicine', seo: { adjective: "qualified", goals: ["natural healing", "balance", "prevention"] }},
    { name: "Herbalists", singular: "Herbalist", category: 'Holistic & Alternative Medicine', seo: { adjective: "qualified", goals: ["herbal support", "natural healing", "prevention"] }},
    { name: "Integrative Medicine Practitioners", singular: "Integrative Medicine Practitioner", category: 'Holistic & Alternative Medicine', seo: { adjective: "experienced", goals: ["holistic care", "prevention", "wellbeing"] }},
    { name: "Functional Medicine Practitioners", singular: "Functional Medicine Practitioner", category: 'Holistic & Alternative Medicine', seo: { adjective: "experienced", goals: ["root cause care", "prevention", "wellbeing"] }},
    { name: "Tibetan Medicine Practitioners", singular: "Tibetan Medicine Practitioner", category: 'Holistic & Alternative Medicine', seo: { adjective: "experienced", goals: ["natural healing", "balance", "prevention"] }},
    { name: "Unani Practitioners", singular: "Unani Practitioner", category: 'Holistic & Alternative Medicine', seo: { adjective: "experienced", goals: ["natural healing", "balance", "holistic health"] }},

    // Holistic Coaching & Wellness
    { name: "Life Coaches", singular: "Life Coach", category: 'Holistic Coaching & Wellness', seo: { adjective: "trusted", goals: ["personal growth", "clarity", "life balance"] }},
    { name: "Health Coaches", singular: "Health Coach", category: 'Holistic Coaching & Wellness', seo: { adjective: "qualified", goals: ["healthy lifestyle", "motivation", "clarity"] }},
    { name: "Wellness Coaches", singular: "Wellness Coach", category: 'Holistic Coaching & Wellness', seo: { adjective: "qualified", goals: ["lifestyle balance", "wellbeing", "motivation"] }},
    { name: "Relationship Coaches", singular: "Relationship Coach", category: 'Holistic Coaching & Wellness', seo: { adjective: "trusted", goals: ["relationship clarity", "communication", "life balance"] }},
    { name: "NLP Coaches", singular: "NLP Coach", category: 'Holistic Coaching & Wellness', seo: { adjective: "experienced", goals: ["mindset change", "clarity", "personal growth"] }},
    { name: "Spiritual Coaches", singular: "Spiritual Coach", category: 'Holistic Coaching & Wellness', seo: { adjective: "trusted", goals: ["spiritual growth", "clarity", "life direction"] }},
    { name: "Business Coaches", singular: "Business Coach", category: 'Holistic Coaching & Wellness', seo: { adjective: "experienced", goals: ["professional growth", "strategy", "success"] }},
    { name: "Career Coaches", singular: "Career Coach", category: 'Holistic Coaching & Wellness', seo: { adjective: "experienced", goals: ["career development", "clarity", "transition"] }},

    // Pregnancy & Child Wellness Services
    { name: "Prenatal Educators", singular: "Prenatal Educator", category: 'Pregnancy & Child Wellness Services', seo: { adjective: "qualified", goals: ["prenatal care", "birth preparation", "confidence"] }},
    { name: "Doulas", singular: "Doula", category: 'Pregnancy & Child Wellness Services', seo: { adjective: "trusted", goals: ["birth support", "prenatal care", "emotional wellbeing"] }},
    { name: "Prenatal Yoga Instructors", singular: "Prenatal Yoga Instructor", category: 'Pregnancy & Child Wellness Services', seo: { adjective: "qualified", goals: ["prenatal fitness", "relaxation", "flexibility"] }},
    { name: "Infant Massage Therapists", singular: "Infant Massage Therapist", category: 'Pregnancy & Child Wellness Services', seo: { adjective: "qualified", goals: ["bonding", "relaxation", "baby comfort"] }},
    { name: "Lactation Consultants", singular: "Lactation Consultant", category: 'Pregnancy & Child Wellness Services', seo: { adjective: "certified", goals: ["breastfeeding support", "infant nutrition", "confidence"] }},
    { name: "Childbirth Educators", singular: "Childbirth Educator", category: 'Pregnancy & Child Wellness Services', seo: { adjective: "certified", goals: ["informed birth", "preparation", "empowerment"] }},

    // Nutrition & Herbal Therapies
    { name: "Aromatherapists", singular: "Aromatherapist", category: 'Nutrition & Herbal Therapies', seo: { adjective: "qualified", goals: ["relaxation", "wellbeing", "balance"] }},
    { name: "Flower Essence Therapists", singular: "Flower Essence Therapist", category: 'Nutrition & Herbal Therapies', seo: { adjective: "qualified", goals: ["emotional balance", "relaxation", "wellbeing"] }},
    { name: "Nutritionists", singular: "Nutritionist", category: 'Nutrition & Herbal Therapies', seo: { adjective: "qualified", goals: ["better nutrition", "healthy lifestyle", "energy"] }},
    { name: "Functional Nutritionists", singular: "Functional Nutritionist", category: 'Nutrition & Herbal Therapies', seo: { adjective: "qualified", goals: ["better nutrition", "energy", "wellbeing"] }},
    { name: "Ayurvedic Nutritionists", singular: "Ayurvedic Nutritionist", category: 'Nutrition & Herbal Therapies', seo: { adjective: "qualified", goals: ["balance", "better nutrition", "energy"] }},
    { name: "Dietitians", singular: "Dietitian", category: 'Nutrition & Herbal Therapies', seo: { adjective: "qualified", goals: ["nutrition guidance", "healthy lifestyle", "energy"] }},
    { name: "Weight Loss Coaches", singular: "Weight Loss Coach", category: 'Nutrition & Herbal Therapies', seo: { adjective: "qualified", goals: ["healthy weight", "motivation", "energy"] }},
    { name: "Allergy Specialists", singular: "Allergy Specialist", category: 'Nutrition & Herbal Therapies', seo: { adjective: "qualified", goals: ["allergy relief", "prevention", "health"] }},
    { name: "Sports Nutritionists", singular: "Sports Nutritionist", category: 'Nutrition & Herbal Therapies', seo: { adjective: "certified", goals: ["athletic performance", "recovery", "nutrition planning"] }},
    { name: "Clinical Nutritionists", singular: "Clinical Nutritionist", category: 'Nutrition & Herbal Therapies', seo: { adjective: "qualified", goals: ["medical nutrition therapy", "health management", "dietary planning"] }},

    // Energy Healing & Spiritual Therapies
    { name: "Reiki Practitioners", singular: "Reiki Practitioner", category: 'Energy Healing & Spiritual Therapies', seo: { adjective: "trusted", goals: ["energy balance", "emotional wellbeing", "relaxation"] }},
    { name: "Pranic Healing Practitioners", singular: "Pranic Healing Practitioner", category: 'Energy Healing & Spiritual Therapies', seo: { adjective: "trusted", goals: ["energy balance", "healing support", "stress relief"] }},
    { name: "Crystal Healers", singular: "Crystal Healer", category: 'Energy Healing & Spiritual Therapies', seo: { adjective: "trusted", goals: ["energy balance", "spiritual wellbeing", "relaxation"] }},
    { name: "Sound Healers", singular: "Sound Healer", category: 'Energy Healing & Spiritual Therapies', seo: { adjective: "trusted", goals: ["relaxation", "emotional balance", "mindfulness"] }},
    { name: "Polarity Therapists", singular: "Polarity Therapist", category: 'Energy Healing & Spiritual Therapies', seo: { adjective: "trusted", goals: ["energy flow", "balance", "wellbeing"] }},
    { name: "Reflexologists", singular: "Reflexologist", category: 'Energy Healing & Spiritual Therapies', seo: { adjective: "experienced", goals: ["relaxation", "circulation", "stress relief"] }},
    { name: "Shamanic Practitioners", singular: "Shamanic Practitioner", category: 'Energy Healing & Spiritual Therapies', seo: { adjective: "experienced", goals: ["spiritual healing", "personal transformation", "soul retrieval"] }},
    { name: "Chakra Healers", singular: "Chakra Healer", category: 'Energy Healing & Spiritual Therapies', seo: { adjective: "experienced", goals: ["energy alignment", "balance", "vitality"] }},
    { name: "Theta Healing Practitioners", singular: "Theta Healing Practitioner", category: 'Energy Healing & Spiritual Therapies', seo: { adjective: "certified", goals: ["subconscious reprogramming", "emotional healing", "empowerment"] }},

    // Chiropractic & Osteopathy
    { name: "Chiropractors", singular: "Chiropractor", category: 'Chiropractic & Osteopathy', seo: { adjective: "qualified", goals: ["spinal health", "mobility", "pain relief"] }},
    { name: "Osteopaths", singular: "Osteopath", category: 'Chiropractic & Osteopathy', seo: { adjective: "qualified", goals: ["mobility", "pain relief", "balance"] }},
    { name: "Physical Therapists", singular: "Physical Therapist", category: 'Chiropractic & Osteopathy', seo: { adjective: "qualified", goals: ["mobility", "pain relief", "recovery"] }},
    { name: "Alexander Technique Teachers", singular: "Alexander Technique Teacher", category: 'Chiropractic & Osteopathy', seo: { adjective: "experienced", goals: ["posture", "mobility", "balance"] }},
    { name: "Feldenkrais Practitioners", singular: "Feldenkrais Practitioner", category: 'Chiropractic & Osteopathy', seo: { adjective: "experienced", goals: ["mobility", "body awareness", "balance"] }},
    { name: "Kinesiologists", singular: "Kinesiologist", category: 'Chiropractic & Osteopathy', seo: { adjective: "certified", goals: ["movement analysis", "injury prevention", "performance enhancement"] }},
    { name: "Sports Therapists", singular: "Sports Therapist", category: 'Chiropractic & Osteopathy', seo: { adjective: "certified", goals: ["injury rehabilitation", "sports performance", "pain management"] }}
].map(m => ({ ...m, id: createSlug(m.name) }));


const initialConversationsData = [
  {
    id: '1',
    name: 'Dr. Evelyn Reed',
    username: 'drevelynreed',
    role: 'practitioner' as UserRole,
    avatarUrl: 'https://placehold.co/100x100.png',
    lastMessage: 'Sounds great, thank you!',
    date: 'Aug 7',
    unreadCount: 0,
  },
  {
    id: '2',
    name: 'Samir Joshi',
    username: 'samirjoshi',
    role: 'practitioner' as UserRole,
    avatarUrl: 'https://placehold.co/100x100.png',
    lastMessage: 'Yes, the session is still on for tomorrow.',
    date: 'Jul 31',
    unreadCount: 2,
  },
  {
    id: '3',
    name: 'Jane Doe',
    username: 'janedoe',
    role: 'member' as UserRole,
    avatarUrl: 'https://placehold.co/100x100.png',
    lastMessage: 'Haha, that\'s hilarious!',
    date: 'Jul 28',
    unreadCount: 0,
  },
];

export const conversations: Conversation[] = initialConversationsData.map(c => {
    const user = users.find(u => u.username === c.username);
    return {
        ...c,
        role: user?.role || 'member',
    }
});

export const messages: Record<string, Message[]> = {
  '1': [
    { id: 'm1-1', senderId: '1', text: 'Hi Jane, just confirming our session for Friday at 10 AM.', timestamp: '2023-08-07T10:00:00Z' },
    { id: 'm1-2', senderId: 'me', text: 'Hi Dr. Reed! Yes, I have it in my calendar. Looking forward to it.', timestamp: '2023-08-07T10:01:00Z' },
    { id: 'm1-3', senderId: '1', text: 'Sounds great, thank you!', timestamp: '2023-08-07T10:02:00Z' },
  ],
  '2': [
    { id: 'm2-1', senderId: '2', text: 'The yoga workshop was great! Do you have the recording?', timestamp: '2023-07-31T15:00:00Z' },
    { id: 'm2-2', senderId: 'me', text: 'So glad you enjoyed it! Yes, I\'ll be sending out the link to all attendees this evening.', timestamp: '2023-07-31T15:01:00Z' },
    { id: 'm2-3', senderId: '2', text: 'Perfect, thanks Samir!', timestamp: '2023-07-31T15:02:00Z' },
     { id: 'm2-4', senderId: '2', text: 'By the way, I had a question about one of the poses.', timestamp: '2023-07-31T18:00:00Z' },
    { id: 'm2-5', senderId: '2', text: 'Yes, the session is still on for tomorrow.', timestamp: '2023-07-31T18:01:00Z' },
  ],
  '3': [
     { id: 'm3-1', senderId: 'me', text: 'Hey, did you see that new documentary about gut health?', timestamp: '2023-07-28T11:00:00Z' },
    { id: 'm3-2', senderId: '3', text: 'No, which one?', timestamp: '2023-07-28T11:01:00Z' },
    { id: 'm3-3', senderId: 'me', text: 'It\'s called "The Gut Feeling". It was fascinating!', timestamp: '2023-07-28T11:02:00Z' },
    { id: 'm3-4', senderId: '3', text: 'Haha, that\'s hilarious!', timestamp: '2023-07-28T11:03:00Z' },
  ]
};

    

    




    

    
