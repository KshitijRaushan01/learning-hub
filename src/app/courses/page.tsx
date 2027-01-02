import CoursesPageClient from '@/components/course/CoursesPageClient';
import { getCourses } from '@/lib/sanity/fetch';

export default async function CoursesPage() {
  const courses = await getCourses();
  return <CoursesPageClient courses={courses} />;
}
