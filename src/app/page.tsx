// src/app/page.tsx
import HeroSection from "@/components/hero/HeroSection";
import BentoProofHub from "@/components/bento/BentoProofHub";
import CourseExplorer from "@/components/course/CourseExplorer";
import FacultyGrid from "@/components/faculty/FacultyGrid";
import TestimonialWall from "@/components/testimonial/TestimonialWall";
import DemoBookingWidget from "@/components/demo/DemoBookingWidget";

const SEED_TEACHERS = [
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

const SEED_TESTIMONIALS = [
  {
    _id: 'tm1',
    studentName: 'Riya Kapoor',
    examStream: 'NEET',
    achievement: 'NEET 685/720',
    mediaType: 'video' as const,
    videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    thumbnailImage: { asset: { url: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600&h=450&fit=crop&crop=faces' } },
    quote: 'The faculty here made complex topics simple. I credit my NEET score to their guidance.',
  },
  {
    _id: 'tm2',
    studentName: 'Aditya Singh',
    examStream: 'JEE',
    achievement: 'JEE Main 99.2 percentile',
    mediaType: 'image' as const,
    thumbnailImage: { asset: { url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=450&fit=crop&crop=faces' } },
    quote: 'Small batches meant I got personal attention. The mock tests were exactly like the real exam.',
  },
  {
    _id: 'tm3',
    studentName: 'Sneha Gupta',
    examStream: 'Banking',
    achievement: 'SBI PO Selected',
    mediaType: 'image' as const,
    thumbnailImage: { asset: { url: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=600&h=450&fit=crop&crop=faces' } },
    quote: 'From zero banking knowledge to SBI PO in 8 months. The test series was a game changer.',
  },
  {
    _id: 'tm4',
    studentName: 'Karan Mehta',
    examStream: '10th',
    achievement: '96.4% in Class 10',
    mediaType: 'image' as const,
    thumbnailImage: { asset: { url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&h=450&fit=crop&crop=faces' } },
    quote: 'The teachers here genuinely care. My basics became rock solid.',
  },
];

export default function Home() {
  return (
    <>
      <HeroSection announcementBadge="New JEE & NEET Batches Starting Soon" />
      <BentoProofHub
        featuredVideo={{ studentName: 'Riya Kapoor', achievement: 'NEET 685/720' }}
        facultyAvatars={SEED_TEACHERS.map((t) => t.photo.asset.url)}
      />
      <CourseExplorer />
      <FacultyGrid teachers={SEED_TEACHERS} />
      <TestimonialWall testimonials={SEED_TESTIMONIALS} />
      <DemoBookingWidget />
    </>
  );
}
