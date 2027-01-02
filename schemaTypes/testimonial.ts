// src/lib/sanity/schema/testimonial.ts
import { defineType, defineField } from 'sanity';

export default defineType({
  name: 'testimonial',
  title: 'Testimonial',
  type: 'document',
  fields: [
    defineField({
      name: 'studentName',
      title: 'Student Name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'examStream',
      title: 'Exam Stream',
      type: 'string',
      options: {
        list: [
          { title: '10th', value: '10th' },
          { title: '+2', value: '+2' },
          { title: 'Banking', value: 'Banking' },
          { title: 'NEET', value: 'NEET' },
          { title: 'JEE', value: 'JEE' },
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'achievement',
      title: 'Achievement',
      type: 'string',
      description: 'e.g., "96.4% in Class 12", "NEET 685/720", "SBI PO Selected"',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'mediaType',
      title: 'Media Type',
      type: 'string',
      options: {
        list: [
          { title: 'Video', value: 'video' },
          { title: 'Image', value: 'image' },
        ],
        layout: 'radio',
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'videoUrl',
      title: 'Video URL',
      type: 'url',
      description: 'YouTube Shorts/Video URL or direct MP4 URL',
    }),
    defineField({
      name: 'thumbnailImage',
      title: 'Thumbnail Image',
      type: 'image',
      options: {
        hotspot: true,
      },
      description: 'Used as video poster or image-only testimonial',
    }),
    defineField({
      name: 'quote',
      title: 'Quote',
      type: 'text',
      rows: 3,
      description: 'Short written testimonial',
    }),
    defineField({
      name: 'isFeatured',
      title: 'Is Featured',
      type: 'boolean',
      initialValue: false,
      description: 'Pin to the homepage Bento grid',
    }),
  ],
  preview: {
    select: {
      title: 'studentName',
      media: 'thumbnailImage',
    },
  },
});
