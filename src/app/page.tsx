import HeroSection from '@/components/hero/HeroSection';
import BentoProofHub from '@/components/bento/BentoProofHub';
import CourseExplorer from '@/components/course/CourseExplorer';
import FacultyGrid from '@/components/faculty/FacultyGrid';
import TestimonialWall from '@/components/testimonial/TestimonialWall';
import DemoBookingWidget from '@/components/demo/DemoBookingWidget';
import {
  getCourses,
  getSiteSettings,
  getTeachers,
  getTestimonials,
} from '@/lib/sanity/fetch';

export default async function Home() {
  const [siteSettings, teachers, testimonials, courses] = await Promise.all([
    getSiteSettings(),
    getTeachers(),
    getTestimonials(),
    getCourses(),
  ]);

  const featuredTestimonial =
    testimonials.find((t) => t.isFeatured) ?? testimonials[0];

  return (
    <>
      <HeroSection
        announcementBadge={siteSettings.announcementBadge}
        heroStats={siteSettings.heroStats}
      />
      <BentoProofHub
        featuredVideo={
          featuredTestimonial
            ? {
                studentName: featuredTestimonial.studentName,
                achievement: featuredTestimonial.achievement,
                thumbnail: featuredTestimonial.thumbnailImage?.asset?.url,
              }
            : undefined
        }
        heroStats={siteSettings.heroStats}
        facultyAvatars={teachers
          .map((t) => t.photo?.asset?.url)
          .filter((url): url is string => Boolean(url))}
      />
      <CourseExplorer courses={courses} />
      <FacultyGrid teachers={teachers} />
      <TestimonialWall testimonials={testimonials} />
      <DemoBookingWidget />
    </>
  );
}
