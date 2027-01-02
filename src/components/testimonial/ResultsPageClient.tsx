'use client';

import { useState } from 'react';
import type { TestimonialData } from '@/lib/sanity/seed';

const EXAM_FILTERS = ['All', '10th', '+2', 'Banking', 'NEET', 'JEE'] as const;
type ExamFilter = (typeof EXAM_FILTERS)[number];

export default function ResultsPageClient({ testimonials }: { testimonials: TestimonialData[] }) {
  const [exam, setExam] = useState<ExamFilter>('All');

  const filtered = exam === 'All'
    ? testimonials
    : testimonials.filter((t) => t.examStream === exam);

  const totalSelections = testimonials.length;
  const boardScorers = testimonials.filter((t) => t.examStream === '10th' || t.examStream === '+2').length;
  const neetJee = testimonials.filter((t) => t.examStream === 'NEET' || t.examStream === 'JEE').length;
  const banking = testimonials.filter((t) => t.examStream === 'Banking').length;

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="mb-8">
        <h1 className="text-4xl sm:text-5xl font-extrabold font-heading text-text-primary tracking-tight">
          Results &amp; toppers
        </h1>
        <p className="text-text-secondary mt-3 max-w-2xl">
          Real students, real results. Filter by exam stream.
        </p>
      </div>

      {/* Summary metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10 border-y border-hairline py-6">
        <div>
          <p className="text-3xl font-bold font-heading text-text-primary tabular-nums">{totalSelections}+</p>
          <p className="text-sm text-text-secondary">Featured stories</p>
        </div>
        <div>
          <p className="text-3xl font-bold font-heading text-text-primary tabular-nums">{boardScorers}</p>
          <p className="text-sm text-text-secondary">Board scorers</p>
        </div>
        <div>
          <p className="text-3xl font-bold font-heading text-text-primary tabular-nums">{neetJee}</p>
          <p className="text-sm text-text-secondary">NEET / JEE qualifiers</p>
        </div>
        <div>
          <p className="text-3xl font-bold font-heading text-text-primary tabular-nums">{banking}</p>
          <p className="text-sm text-text-secondary">Banking selections</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2 mb-8">
        {EXAM_FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setExam(f)}
            className={`px-4 py-2 rounded-full text-sm font-semibold min-h-10 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text-primary ${
              exam === f
                ? 'bg-brand-navy text-white'
                : 'bg-card text-text-primary border border-hairline hover:bg-surface'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Topper cards */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filtered.map((t) => (
          <article
            key={t._id}
            className="rounded-2xl border border-hairline bg-card overflow-hidden"
          >
            <div className="aspect-[4/5] bg-surface flex items-center justify-center overflow-hidden">
              {t.thumbnailImage?.asset?.url ? (
                <img
                  src={t.thumbnailImage.asset.url}
                  alt={t.studentName}
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <span className="text-sm text-text-secondary">Photo</span>
              )}
            </div>
            <div className="p-5">
              <h3 className="text-lg font-bold font-heading text-text-primary">{t.studentName}</h3>
              <div className="flex items-center gap-2 mt-1">
                <span className="px-2.5 py-1 text-xs font-semibold bg-accent-primary/10 text-accent-primary rounded-full">
                  {t.achievement}
                </span>
                <span className="text-xs text-text-secondary">{t.examStream}</span>
              </div>
              {t.quote && (
                <p className="text-sm text-text-secondary mt-3 leading-relaxed">“{t.quote}”</p>
              )}
            </div>
          </article>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-center text-text-secondary py-12">No results found for this filter.</p>
      )}
    </section>
  );
}
