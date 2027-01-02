'use client';

import { useState } from 'react';
import Link from 'next/link';
import type { CourseData } from '@/lib/sanity/seed';

const FILTERS = ['All', '10th', '+2', 'Banking', 'NEET', 'JEE'] as const;
type Filter = (typeof FILTERS)[number];

const FILTER_LABELS: Record<Filter, string> = {
  All: 'All',
  '10th': 'Class 10th',
  '+2': 'Class +2',
  Banking: 'Banking',
  NEET: 'NEET',
  JEE: 'JEE',
};

function matchesCategory(course: CourseData, filter: Filter): boolean {
  if (filter === 'All') return true;
  return course.category.toLowerCase().includes(filter.toLowerCase());
}

export default function CoursesPageClient({ courses }: { courses: CourseData[] }) {
  const [filter, setFilter] = useState<Filter>('All');
  const filtered = courses.filter((c) => matchesCategory(c, filter));

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="mb-8">
        <h1 className="text-4xl sm:text-5xl font-extrabold font-heading text-text-primary tracking-tight">
          Our courses
        </h1>
        <p className="text-text-secondary mt-3 max-w-2xl">
          Classroom and hybrid programs for Class 10th, +2, Banking, NEET, and JEE. Small batches, experienced faculty.
        </p>
      </div>

      <div className="flex flex-wrap gap-2 mb-10">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-full text-sm font-semibold min-h-10 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text-primary ${
              filter === f
                ? 'bg-brand-navy text-white'
                : 'bg-card text-text-primary border border-hairline hover:bg-surface'
            }`}
          >
            {FILTER_LABELS[f]}
          </button>
        ))}
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((course) => (
          <article
            key={course._id}
            id={course.category.toLowerCase()}
            className="rounded-2xl border border-hairline bg-card p-6 flex flex-col"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-medium uppercase tracking-widest text-text-secondary">
                {course.category}
              </span>
              <span className="text-xs text-text-secondary">{course.duration}</span>
            </div>

            <h3 className="text-xl font-bold font-heading text-text-primary mb-2">{course.title}</h3>

            <div className="flex flex-wrap gap-2 mb-4">
              <span className="px-2.5 py-1 text-xs font-medium bg-surface text-text-primary rounded-full">
                {course.batchMode}
              </span>
              {course.nextBatchDate && (
                <span className="px-2.5 py-1 text-xs font-medium border border-hairline text-text-primary rounded-full">
                  Next batch: {course.nextBatchDate}
                </span>
              )}
            </div>

            <ul className="space-y-1.5 mb-6 flex-1">
              {(course.keyHighlights ?? []).map((h) => (
                <li key={h} className="flex items-start gap-2 text-sm text-text-primary">
                  <span className="mt-1.5 w-1 h-1 rounded-full bg-accent-primary shrink-0" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <div className="flex items-center justify-end pt-4 border-t border-hairline">
              <Link
                href={`/book-demo?course=${encodeURIComponent(course.slug)}`}
                className="inline-flex items-center min-h-10 px-4 rounded-full bg-accent-primary text-white text-sm font-semibold hover:bg-accent-primary/90 transition-colors"
              >
                Book Free Demo
              </Link>
            </div>
          </article>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-center text-text-secondary py-12">No courses found for this category.</p>
      )}
    </section>
  );
}
