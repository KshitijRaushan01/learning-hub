import FacultyPageClient from '@/components/faculty/FacultyPageClient';
import { getTeachers } from '@/lib/sanity/fetch';

export default async function FacultyPage() {
  const teachers = await getTeachers();
  return <FacultyPageClient teachers={teachers} />;
}
