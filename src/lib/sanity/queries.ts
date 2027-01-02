import { groq } from 'next-sanity';

export const siteSettingsQuery = groq`*[_type == "siteSettings"][0]{
  _id,
  brandName,
  phoneNumber,
  whatsappNumber,
  address,
  googleMapsLink,
  announcementBadge,
  heroStats
}`;

export const teachersQuery = groq`*[_type == "teacher" && isActive != false] | order(displayOrder asc){
  _id,
  name,
  photo{ asset->{ url } },
  designation,
  subjects,
  experienceYears,
  qualification,
  bio,
  displayOrder,
  isActive
}`;

export const featuredTeacherQuery = groq`*[_type == "teacher" && isActive != false] | order(displayOrder asc)[0]{
  _id,
  name,
  photo{ asset->{ url } },
  designation,
  subjects,
  experienceYears,
  qualification,
  bio
}`;

export const testimonialsQuery = groq`*[_type == "testimonial"] | order(_createdAt desc){
  _id,
  studentName,
  examStream,
  achievement,
  mediaType,
  videoUrl,
  thumbnailImage{ asset->{ url } },
  quote,
  isFeatured,
  _createdAt
}`;

export const featuredTestimonialQuery = groq`*[_type == "testimonial" && isFeatured == true] | order(_createdAt desc)[0]{
  _id,
  studentName,
  examStream,
  achievement,
  mediaType,
  videoUrl,
  thumbnailImage{ asset->{ url } },
  quote,
  isFeatured
}`;

export const coursesQuery = groq`*[_type == "course"] | order(title asc){
  _id,
  title,
  "slug": slug.current,
  category,
  duration,
  batchMode,
  keyHighlights,
  nextBatchDate
}`;
