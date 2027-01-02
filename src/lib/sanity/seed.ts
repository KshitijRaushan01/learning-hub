export type HeroStat = {
  label: string;
  value: string;
};

export type SiteSettingsData = {
  brandName?: string;
  phoneNumber?: string;
  whatsappNumber?: string;
  address?: string;
  googleMapsLink?: string;
  announcementBadge?: string;
  heroStats?: HeroStat[];
};

export type TeacherData = {
  _id: string;
  name: string;
  photo?: { asset?: { url?: string } };
  designation: string;
  subjects: string[];
  experienceYears?: number;
  qualification?: string;
  bio?: string;
};

export type TestimonialData = {
  _id: string;
  studentName: string;
  examStream: string;
  achievement: string;
  mediaType: 'video' | 'image';
  videoUrl?: string;
  thumbnailImage?: { asset?: { url?: string } };
  quote?: string;
  isFeatured?: boolean;
  _createdAt?: string;
};

export type CourseData = {
  _id: string;
  title: string;
  slug: string;
  category: string;
  duration: string;
  batchMode: string;
  keyHighlights?: string[];
  nextBatchDate?: string;
};

export const SEED_SITE_SETTINGS: SiteSettingsData = {
  brandName: 'Learning HUB',
  phoneNumber: '+91 98765 43210',
  whatsappNumber: '+91 98765 43210',
  address: 'Learning HUB, Main Road, Your City',
  googleMapsLink: 'https://maps.google.com',
  announcementBadge: 'New JEE & NEET Batches Starting Soon',
  heroStats: [
    { label: 'Pass rate', value: '95%+' },
    { label: 'Years', value: '12+' },
    { label: 'Max batch', value: '1:12' },
  ],
};

export const SEED_TEACHERS: TeacherData[] = [
  {
    _id: 't1',
    name: 'Dr. Ananya Sharma',
    photo: { asset: { url: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=500&fit=crop&crop=faces' } },
    designation: 'Senior Physics Faculty',
    subjects: ['Physics', 'NEET', 'JEE'],
    experienceYears: 12,
    qualification: 'Ph.D. Physics, IIT Delhi',
  },
  {
    _id: 't2',
    name: 'Mr. Rahul Verma',
    photo: { asset: { url: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=500&fit=crop&crop=faces' } },
    designation: 'Mathematics Faculty',
    subjects: ['Mathematics', 'JEE', '+2'],
    experienceYears: 9,
    qualification: 'M.Sc. Mathematics, BHU',
  },
  {
    _id: 't3',
    name: 'Ms. Priya Nair',
    photo: { asset: { url: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=500&fit=crop&crop=faces' } },
    designation: 'Biology Faculty',
    subjects: ['Biology', 'NEET', '10th'],
    experienceYears: 8,
    qualification: 'M.Sc. Biology, AIIMS alumnus',
  },
  {
    _id: 't4',
    name: 'Mr. Arjun Mehta',
    photo: { asset: { url: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=500&fit=crop&crop=faces' } },
    designation: 'Banking & Aptitude Faculty',
    subjects: ['Banking', 'Reasoning', 'Quant'],
    experienceYears: 10,
    qualification: 'MBA, IBPS PO (Ex)',
  },
];

export const SEED_TESTIMONIALS: TestimonialData[] = [
  {
    _id: 'tm1',
    studentName: 'Riya Kapoor',
    examStream: 'NEET',
    achievement: 'NEET 685/720',
    mediaType: 'video',
    videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    thumbnailImage: { asset: { url: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600&h=450&fit=crop&crop=faces' } },
    quote: 'The faculty here made complex topics simple. I credit my NEET score to their guidance.',
    isFeatured: true,
    _createdAt: '2026-06-01T00:00:00Z',
  },
  {
    _id: 'tm2',
    studentName: 'Aditya Singh',
    examStream: 'JEE',
    achievement: 'JEE Main 99.2 percentile',
    mediaType: 'image',
    thumbnailImage: { asset: { url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=450&fit=crop&crop=faces' } },
    quote: 'Small batches meant I got personal attention. The mock tests were exactly like the real exam.',
    _createdAt: '2026-05-15T00:00:00Z',
  },
  {
    _id: 'tm3',
    studentName: 'Sneha Gupta',
    examStream: 'Banking',
    achievement: 'SBI PO Selected',
    mediaType: 'image',
    thumbnailImage: { asset: { url: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=600&h=450&fit=crop&crop=faces' } },
    quote: 'From zero banking knowledge to SBI PO in 8 months. The test series was a game changer.',
    _createdAt: '2026-04-20T00:00:00Z',
  },
  {
    _id: 'tm4',
    studentName: 'Karan Mehta',
    examStream: '10th',
    achievement: '96.4% in Class 10',
    mediaType: 'image',
    thumbnailImage: { asset: { url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&h=450&fit=crop&crop=faces' } },
    quote: 'The teachers here genuinely care. My basics became rock solid.',
    _createdAt: '2025-05-10T00:00:00Z',
  },
];

export const SEED_COURSES: CourseData[] = [
  {
    _id: 'c1',
    slug: 'class-10th',
    category: '10th',
    title: 'Class 10th Foundation',
    duration: '10 months',
    batchMode: 'Offline',
    keyHighlights: [
      'Strong fundamentals across all subjects',
      'Regular mock tests & doubt sessions',
      'Board-pattern practice papers',
      'Parent-teacher meetings',
    ],
    nextBatchDate: 'Starting soon',
  },
  {
    _id: 'c2',
    slug: 'class-plus2',
    category: '+2',
    title: 'Class +2 (Science / Commerce)',
    duration: '12 months',
    batchMode: 'Hybrid',
    keyHighlights: [
      'Subject-wise deep dives',
      'Board exam strategy & time management',
      'Weekly assessment & feedback',
      'Career counselling',
    ],
    nextBatchDate: 'Starting soon',
  },
  {
    _id: 'c3',
    slug: 'banking',
    category: 'Banking',
    title: 'Banking (IBPS / SBI / RRB)',
    duration: '6 months',
    batchMode: 'Offline',
    keyHighlights: [
      'Quant, Reasoning, English, GA',
      'Full-length mock tests',
      'Interview & GD preparation',
      'Previous year paper analysis',
    ],
    nextBatchDate: 'Starting soon',
  },
  {
    _id: 'c4',
    slug: 'neet',
    category: 'NEET',
    title: 'NEET-UG Preparation',
    duration: '24 months',
    batchMode: 'Small Batch',
    keyHighlights: [
      'Physics, Chemistry, Biology',
      'NCERT-focused + advanced practice',
      'Test series & analysis',
      'Doubt-solving lab access',
    ],
    nextBatchDate: 'Starting soon',
  },
  {
    _id: 'c5',
    slug: 'jee',
    category: 'JEE',
    title: 'JEE Main & Advanced',
    duration: '24 months',
    batchMode: 'Small Batch',
    keyHighlights: [
      'Physics, Chemistry, Mathematics',
      'Concept building + problem solving',
      'JEE-pattern mock tests',
      '1-on-1 doubt sessions',
    ],
    nextBatchDate: 'Starting soon',
  },
];
