// src/lib/sanity/schema/siteSettings.ts
import { defineType, defineField } from 'sanity';

export default defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  fields: [
    defineField({
      name: 'brandName',
      title: 'Brand Name',
      type: 'string',
      initialValue: 'Learning HUB',
    }),
    defineField({
      name: 'phoneNumber',
      title: 'Phone Number',
      type: 'string',
      description: 'e.g., +91 98765 43210',
    }),
    defineField({
      name: 'whatsappNumber',
      title: 'WhatsApp Number',
      type: 'string',
      description: 'e.g., +91 98765 43210',
    }),
    defineField({
      name: 'address',
      title: 'Address',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'googleMapsLink',
      title: 'Google Maps Link',
      type: 'url',
    }),
    defineField({
      name: 'announcementBadge',
      title: 'Announcement Badge',
      type: 'string',
      description: 'Optional top pill text, e.g. "New JEE & NEET Batches Starting Soon"',
    }),
    defineField({
      name: 'heroStats',
      title: 'Hero Stats',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'heroStat',
          title: 'Stat',
          fields: [
            { name: 'label', title: 'Label', type: 'string', description: 'e.g., "12+ Years"' },
            { name: 'value', title: 'Value', type: 'string', description: 'e.g., "95%+ Pass Rate"' },
          ],
        },
      ],
    }),
  ],
  preview: {
    select: {
      title: 'brandName',
    },
  },
});
