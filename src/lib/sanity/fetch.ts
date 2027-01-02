import { cacheLife } from 'next/cache';
import { client } from './client';
import {
  coursesQuery,
  siteSettingsQuery,
  teachersQuery,
  testimonialsQuery,
} from './queries';
import {
  SEED_COURSES,
  SEED_SITE_SETTINGS,
  SEED_TEACHERS,
  SEED_TESTIMONIALS,
  type CourseData,
  type SiteSettingsData,
  type TeacherData,
  type TestimonialData,
} from './seed';

export async function getSiteSettings(): Promise<SiteSettingsData> {
  'use cache';
  cacheLife('minutes');
  try {
    const data = await client.fetch<SiteSettingsData | null>(siteSettingsQuery);
    if (!data) return SEED_SITE_SETTINGS;
    return {
      ...SEED_SITE_SETTINGS,
      ...Object.fromEntries(
        Object.entries(data).filter(([, value]) => value !== null && value !== undefined && value !== '')
      ),
    };
  } catch (error) {
    console.warn('Sanity siteSettings fetch failed, using fallback data:', error);
    return SEED_SITE_SETTINGS;
  }
}

export async function getTeachers(): Promise<TeacherData[]> {
  'use cache';
  cacheLife('minutes');
  try {
    const data = await client.fetch<TeacherData[]>(teachersQuery);
    if (!Array.isArray(data) || data.length === 0) return SEED_TEACHERS;
    return data.map((t) => ({
      ...t,
      subjects: t.subjects ?? [],
      designation: t.designation ?? 'Faculty',
    }));
  } catch (error) {
    console.warn('Sanity teachers fetch failed, using fallback data:', error);
    return SEED_TEACHERS;
  }
}

export async function getTestimonials(): Promise<TestimonialData[]> {
  'use cache';
  cacheLife('minutes');
  try {
    const data = await client.fetch<TestimonialData[]>(testimonialsQuery);
    if (!Array.isArray(data) || data.length === 0) return SEED_TESTIMONIALS;
    return data.map((t) => ({
      ...t,
      mediaType: t.mediaType === 'video' ? 'video' : 'image',
    }));
  } catch (error) {
    console.warn('Sanity testimonials fetch failed, using fallback data:', error);
    return SEED_TESTIMONIALS;
  }
}

export async function getCourses(): Promise<CourseData[]> {
  'use cache';
  cacheLife('minutes');
  try {
    const data = await client.fetch<CourseData[]>(coursesQuery);
    if (!Array.isArray(data) || data.length === 0) return SEED_COURSES;
    return data.map((c) => ({
      ...c,
      slug: c.slug || c._id,
      keyHighlights: c.keyHighlights ?? [],
    }));
  } catch (error) {
    console.warn('Sanity courses fetch failed, using fallback data:', error);
    return SEED_COURSES;
  }
}
