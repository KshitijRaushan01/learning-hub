// src/lib/sanity/schema/course.ts
import { defineType, defineField } from 'sanity';

export default defineType({
  name: 'course',
  title: 'Course',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          { title: '10th Foundation', value: '10th' },
          { title: '+2 Boards', value: '+2' },
          { title: 'Banking (IBPS/SBI/RRB)', value: 'Banking' },
          { title: 'NEET', value: 'NEET' },
          { title: 'JEE', value: 'JEE' },
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'duration',
      title: 'Duration',
      type: 'string',
      description: 'e.g., "6 months", "1 year"',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'batchMode',
      title: 'Batch Mode',
      type: 'string',
      options: {
        list: [
          { title: 'Offline', value: 'Offline' },
          { title: 'Hybrid', value: 'Hybrid' },
          { title: 'Small Batch', value: 'Small Batch' },
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'keyHighlights',
      title: 'Key Highlights',
      type: 'array',
      of: [{ type: 'string' }],
      description: 'Curriculum highlights',
    }),
    defineField({
      name: 'nextBatchDate',
      title: 'Next Batch Date',
      type: 'date',
    }),
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'category',
    },
  },
});
