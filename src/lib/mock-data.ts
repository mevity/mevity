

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
    avatarUrl: string;
    practitionerId?: string;
  };
  content: string;
  imageUrl?: string;
  imageHint?: string;
  likes: number;
  comments: Comment[];
  shares: number;
  createdAt: string;
};

export type Practitioner = {
  id: string;
  name: string;
  avatarUrl: string;
  specialty: string;
  specialties: string[];
  bio: string;
  followers: number;
  rating: number;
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

export const stories: Story[] = [
  {
    id: '1',
    author: {
      name: 'Dr. Evelyn Reed',
      avatarUrl: 'https://i.ibb.co/3kCbcC9/image.png',
    },
    imageUrl: 'https://placehold.co/300x500.png',
    imageHint: 'nature yoga',
  },
  {
    id: '2',
    author: {
      name: 'John Wellness',
      avatarUrl: 'https://i.ibb.co/3kCbcC9/image.png',
    },
    imageUrl: 'https://placehold.co/300x500.png',
    imageHint: 'herbal tea',
  },
  {
    id: '3',
    author: {
      name: 'Aromatherapy HQ',
      avatarUrl: 'https://i.ibb.co/3kCbcC9/image.png',
    },
    imageUrl: 'https://placehold.co/300x500.png',
    imageHint: 'essential oils diffusion',
  },
  {
    id: '4',
    author: {
      name: 'Samir Joshi',
      avatarUrl: 'https://i.ibb.co/3kCbcC9/image.png',
    },
    imageUrl: 'https://placehold.co/300x500.png',
    imageHint: 'yoga pose sunset',
  },
  {
    id: '5',
    author: {
      name: 'Jane Doe',
      avatarUrl: 'https://i.ibb.co/3kCbcC9/image.png',
    },
    imageUrl: 'https://placehold.co/300x500.png',
    imageHint: 'healthy food bowl',
  },
];


export const posts: Post[] = [
  {
    id: '1',
    author: {
      name: 'Dr. Evelyn Reed',
      avatarUrl: 'https://i.ibb.co/3kCbcC9/image.png',
      practitionerId: '1',
    },
    content: 'Just published a new guide on the benefits of mindful meditation for stress reduction. It includes simple exercises you can do anywhere. Check it out in my courses section! #meditation #mindfulness #stressfree',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'meditation nature',
    likes: 120,
    comments: [
      { id: 'c1', author: { name: 'John Wellness', avatarUrl: 'https://i.ibb.co/3kCbcC9/image.png' }, content: 'This is amazing, thank you for sharing!', createdAt: '1h ago' },
      { id: 'c2', author: { name: 'Jane Doe', avatarUrl: 'https://i.ibb.co/3kCbcC9/image.png' }, content: 'I was just looking for something like this.', createdAt: '45m ago' },
    ],
    shares: 22,
    createdAt: '2h ago',
  },
  {
    id: '2',
    author: {
      name: 'John Wellness',
      avatarUrl: 'https://i.ibb.co/3kCbcC9/image.png',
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
      avatarUrl: 'https://i.ibb.co/3kCbcC9/image.png',
      practitionerId: '2',
    },
    content: 'Our live workshop on essential oils for focus and concentration is happening this Friday! We\'ll explore the science behind scents like rosemary and peppermint. Limited spots available, link in bio to register. #aromatherapy #essentialoils #focus',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'essential oils',
    likes: 250,
    comments: [
      { id: 'c3', author: { name: 'Dr. Evelyn Reed', practitionerId: '1', avatarUrl: 'https://i.ibb.co/3kCbcC9/image.png' }, content: 'Can\'t wait to join!', createdAt: '2h ago' },
    ],
    shares: 41,
    createdAt: '1d ago',
  },
];

export const practitioners: Practitioner[] = [
  {
    id: '1',
    name: 'Dr. Evelyn Reed',
    avatarUrl: 'https://i.ibb.co/3kCbcC9/image.png',
    specialty: 'Mindfulness & Meditation',
    specialties: ['Mindfulness', 'Meditation', 'Stress Reduction', 'Anxiety Relief'],
    bio: 'Guiding individuals to find peace and clarity through evidence-based mindfulness practices. Certified meditation coach with over 15 years of experience.',
    followers: 12500,
    rating: 4.9,
  },
  {
    id: '2',
    name: 'Aromatherapy HQ',
    avatarUrl: 'https://i.ibb.co/3kCbcC9/image.png',
    specialty: 'Essential Oils & Aromatherapy',
    specialties: ['Essential Oils', 'Aromatherapy', 'Natural Perfumery'],
    bio: 'Your source for high-quality essential oils and expert knowledge. We provide courses and workshops for all levels.',
    followers: 48200,
    rating: 4.8,
  },
  {
    id: '3',
    name: 'Samir Joshi',
    avatarUrl: 'https://i.ibb.co/3kCbcC9/image.png',
    specialty: 'Yoga & Flexibility',
    specialties: ['Hatha Yoga', 'Vinyasa Yoga', 'Flexibility'],
    bio: 'Hatha and Vinyasa yoga instructor focused on improving flexibility, strength, and mind-body connection. Join my daily live sessions!',
    followers: 8900,
    rating: 4.9,
  },
   {
    id: '4',
    name: 'Maria',
    avatarUrl: 'https://i.ibb.co/3kCbcC9/image.png',
    specialty: 'Gut Health',
    specialties: ['Gut Health', 'GI Disorders', 'Nutrition', 'Wellness Coaching', 'Meal Planning'],
    bio: 'Helping you heal your gut and transform your health through personalized nutrition and lifestyle changes.',
    followers: 15000,
    rating: 5.0,
  },
  {
    id: '5',
    name: 'Kathleen',
    avatarUrl: 'https://i.ibb.co/3kCbcC9/image.png',
    specialty: 'Weight Loss',
    specialties: ['Weight Loss', 'GI Disorders', 'Holistic Nutrition'],
    bio: 'A holistic approach to weight loss that addresses the root causes and helps you build a healthy relationship with food.',
    followers: 22000,
    rating: 4.9,
  },
    {
    id: '6',
    name: 'Emily',
    avatarUrl: 'https://i.ibb.co/3kCbcC9/image.png',
    specialty: 'Weight Loss',
    specialties: ['Weight Loss', 'GI Disorders', 'Hormone Health', 'Fitness', 'Yoga', 'Pilates'],
    bio: 'Certified personal trainer and nutritionist specializing in sustainable weight loss and hormone balance.',
    followers: 31000,
    rating: 4.8,
  },
  {
    id: '7',
    name: 'Ashley',
    avatarUrl: 'https://i.ibb.co/3kCbcC9/image.png',
    specialty: 'Metabolic Health',
    specialties: ['Metabolic Health', 'Blood Sugar Balance', 'Keto Coaching'],
    bio: 'Empowering you to take control of your metabolic health for lasting energy and vitality.',
    followers: 18000,
    rating: 4.9,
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
    coverImageUrl: 'https://placehold.co/800x200.png',
    imageHint: 'yoga class',
  },
  {
    id: '2',
    name: 'Herbal Remedies',
    description: 'Explore the world of natural medicine with fellow herbal enthusiasts.',
    memberCount: 5600,
    coverImageUrl: 'https://placehold.co/800x200.png',
    imageHint: 'herbs spices',
  },
  {
    id: '3',
    name: 'Meditation & Mindfulness',
    description: 'A space for daily practice, discussion, and finding inner peace.',
    memberCount: 8900,
    coverImageUrl: 'https://placehold.co/800x200.png',
    imageHint: 'zen stones',
  },
];
