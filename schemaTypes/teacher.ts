// src/lib/sanity/schema/teacher.ts
import { defineType, defineField } from 'sanity';

export default defineType({
  name: 'teacher',
  title: 'Faculty',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Full Name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'photo',
      title: 'Profile Photo',
      type: 'image',
      options: {
        hotspot: true,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'designation',
      title: 'Designation',
      type: 'string',
      description: 'e.g., Senior Physics Faculty',
    }),
    defineField({
      name: 'subjects',
      title: 'Subjects',
      type: 'array',
      of: [{ type: 'string' }],
      options: {
        list: [
          'Physics',
          'Chemistry',
          'Biology',
          'Mathematics',
          'English',
          'NEET',
          'JEE',
          'Banking',
          '10th',
          '+2',
        ],
      },
    }),
    defineField({
      name: 'experienceYears',
      title: 'Experience Years',
      type: 'number',
      initialValue: 0,
      validation: (rule) => rule.min(0),
    }),
    defineField({
      name: 'qualification',
      title: 'Qualification',
      type: 'string',
      description: 'e.g., M.Sc. Physics, IIT alumnus',
    }),
    defineField({
      name: 'bio',
      title: 'Bio',
      type: 'text',
      rows: 3,
      description: 'Short 2-line introduction',
    }),
    defineField({
      name: 'displayOrder',
      title: 'Display Order',
      type: 'number',
      initialValue: 0,
      description: 'Lower numbers appear first',
    }),
    defineField({
      name: 'isActive',
      title: 'Is Active',
      type: 'boolean',
      initialValue: true,
      description: 'Toggle to show/hide this teacher without deleting',
    }),
  ],
  preview: {
    select: {
      title: 'name',
      media: 'photo',
    },
  },
});
