// src/lib/sanity/queries.ts
import { groq } from 'next-sanity';

export const siteSettingsQuery = groq`*[_type == "siteSettings" && isActive == true][0]`;

export const teachersQuery = groq`*[_type == "teacher" && isActive == true] | order(displayOrder asc)`;

export const featuredTeacherQuery = groq`*[_type == "teacher" && isActive == true] | order(displayOrder asc)[0]`;

export const testimonialsQuery = groq`*[_type == "testimonial"] | order(_createdAt desc)`;

export const featuredTestimonialQuery = groq`*[_type == "testimonial" && isFeatured == true] | order(_createdAt desc)[0]`;

export const allTestimonialsQuery = groq`*[_type == "testimonial" && isFeatured == false] | order(_createdAt desc)`;

export const coursesQuery = groq`*[_type == "course"] | order(title asc)`;
