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
      required: true,
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      required: true,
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
      required: true,
    }),
    defineField({
      name: 'duration',
      title: 'Duration',
      type: 'string',
      description: 'e.g., "6 months", "1 year"',
      required: true,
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
      required: true,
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
