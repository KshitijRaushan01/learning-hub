// src/data/branches.ts
export interface Branch {
  id: string;
  city: string;
  name: string;
  address: string;
  phone: string;
  email: string;
  timings: string;
  courses: string[];
  facilities: string[];
}

export const BRANCHES: Branch[] = [
  {
    id: 'patna',
    city: 'Patna',
    name: 'Patna (Main Center)',
    address: '2nd Floor, Vidya Arcade, Boring Road Crossing, Patna, Bihar 800001',
    phone: '+91 612 400 1122',
    email: 'patna@learninghub.edu.in',
    timings: 'Mon–Sat, 7:00 AM – 8:00 PM',
    courses: ['Class 10th', 'Class +2', 'Banking', 'NEET', 'JEE'],
    facilities: ['Smart classrooms', 'Doubt-solving lab', 'Library', 'Test series hall'],
  },
  {
    id: 'varanasi',
    city: 'Varanasi',
    name: 'Varanasi Center',
    address: 'Plot 14, Mahmoorganj Road, Near Sigra Crossing, Varanasi, Uttar Pradesh 221010',
    phone: '+91 542 400 3344',
    email: 'varanasi@learninghub.edu.in',
    timings: 'Mon–Sat, 7:30 AM – 8:00 PM',
    courses: ['Class 10th', 'Class +2', 'NEET', 'JEE'],
    facilities: ['Smart classrooms', 'Doubt-solving lab', 'Library', 'Test series hall'],
  },
  {
    id: 'delhi',
    city: 'New Delhi',
    name: 'New Delhi Center',
    address: '3rd Floor, Saraswati Plaza, Kalu Sarai, Hauz Khas, New Delhi 110016',
    phone: '+91 11 4000 5566',
    email: 'delhi@learninghub.edu.in',
    timings: 'Mon–Sun, 7:00 AM – 8:30 PM',
    courses: ['Banking', 'NEET', 'JEE', 'Foundation (+2)'],
    facilities: ['Smart classrooms', 'Doubt-solving lab', 'Library', 'Test series hall'],
  },
];
