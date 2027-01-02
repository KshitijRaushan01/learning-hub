// src/lib/sanity/client.ts
import { createClient } from '@sanity/client';
import imageUrlBuilder from '@sanity/image-url';

export const client = createClient({
  projectId: 'n7y9mpxl',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  useCdn: process.env.NODE_ENV === 'production',
  apiVersion: '2023-11-21',
  token: process.env.SANITY_API_READ_TOKEN,
});

export const imageBuilder = imageUrlBuilder(client);

export function urlFor(source: any) {
  return imageBuilder.image(source);
}
