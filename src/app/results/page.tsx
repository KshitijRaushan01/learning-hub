import ResultsPageClient from '@/components/testimonial/ResultsPageClient';
import { getTestimonials } from '@/lib/sanity/fetch';

export default async function ResultsPage() {
  const testimonials = await getTestimonials();
  return <ResultsPageClient testimonials={testimonials} />;
}
