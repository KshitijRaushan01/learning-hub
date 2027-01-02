'use client';

import { useState } from 'react';
import Link from 'next/link';

const COURSES = [
  {
    slug: 'class-10th',
    category: 'Class 10th',
    title: 'Class 10th Foundation',
    duration: '10 months',
    batchMode: 'Offline / Hybrid',
    targetExam: 'CBSE / ICSE / State Boards',
    feeRange: '₹18,000 – ₹24,000',
    branches: ['Patna', 'Varanasi', 'New Delhi'],
    highlights: ['Strong fundamentals across all subjects', 'Regular mock tests & doubt sessions', 'Board-pattern practice papers', 'Parent-teacher meetings'],
  },
  {
    slug: 'class-plus2',
    category: 'Class +2',
    title: 'Class +2 (Science / Commerce)',
    duration: '12 months',
    batchMode: 'Offline / Hybrid',
    targetExam: 'CBSE / State Boards',
    feeRange: '₹22,000 – ₹30,000',
    branches: ['Patna', 'Varanasi', 'New Delhi'],
    highlights: ['Subject-wise deep dives', 'Board exam strategy & time management', 'Weekly assessment & feedback', 'Career counselling'],
  },
  {
    slug: 'banking',
    category: 'Banking',
    title: 'Banking (IBPS / SBI / RRB)',
    duration: '6 months',
    batchMode: 'Offline / Online',
    targetExam: 'IBPS PO/Clerk, SBI PO/Clerk, RRB',
    feeRange: '₹12,000 – ₹18,000',
    branches: ['Patna', 'New Delhi'],
    highlights: ['Quant, Reasoning, English, GA', 'Full-length mock tests', 'Interview & GD preparation', 'Previous year paper analysis'],
  },
  {
    slug: 'neet',
    category: 'NEET',
    title: 'NEET-UG Preparation',
    duration: '24 months',
    batchMode: 'Offline (Small Batch)',
    targetExam: 'NEET-UG',
    feeRange: '₹45,000 – ₹60,000',
    branches: ['Patna', 'Varanasi', 'New Delhi'],
    highlights: ['Physics, Chemistry, Biology', 'NCERT-focused + advanced practice', 'Test series & analysis', 'Doubt-solving lab access'],
  },
  {
    slug: 'jee',
    category: 'JEE',
    title: 'JEE Main & Advanced',
    duration: '24 months',
    batchMode: 'Offline (Small Batch)',
    targetExam: 'JEE Main & Advanced',
    feeRange: '₹45,000 – ₹60,000',
    branches: ['Patna', 'Varanasi', 'New Delhi'],
    highlights: ['Physics, Chemistry, Mathematics', 'Concept building + problem solving', 'JEE-pattern mock tests', '1-on-1 doubt sessions'],
  },
];

const FILTERS = ['All', 'Class 10th', 'Class +2', 'Banking', 'NEET', 'JEE'] as const;
type Filter = (typeof FILTERS)[number];

export default function CoursesPage() {
  const [filter, setFilter] = useState<Filter>('All');
  const filtered = filter === 'All' ? COURSES : COURSES.filter((c) => c.category === filter);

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
            {f}
          </button>
        ))}
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((course) => (
          <article
            key={course.slug}
            className="rounded-2xl border border-hairline bg-card p-6 flex flex-col"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-medium uppercase tracking-widest text-text-secondary">
                {course.category}
              </span>
              <span className="text-xs text-text-secondary">{course.duration}</span>
            </div>

            <h3 className="text-xl font-bold font-heading text-text-primary mb-2">{course.title}</h3>
            <p className="text-sm text-text-secondary mb-4">Target: {course.targetExam}</p>

            <div className="flex flex-wrap gap-2 mb-4">
              <span className="px-2.5 py-1 text-xs font-medium bg-surface text-text-primary rounded-full">
                {course.batchMode}
              </span>
              {course.branches.map((b) => (
                <span
                  key={b}
                  className="px-2.5 py-1 text-xs font-medium border border-hairline text-text-primary rounded-full"
                >
                  {b}
                </span>
              ))}
            </div>

            <ul className="space-y-1.5 mb-6 flex-1">
              {course.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2 text-sm text-text-primary">
                  <span className="mt-1.5 w-1 h-1 rounded-full bg-accent-primary shrink-0" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <div className="flex items-center justify-between pt-4 border-t border-hairline">
              <span className="text-sm font-semibold text-text-primary">{course.feeRange}</span>
              <Link
                href={`/book-demo?course=${course.slug}`}
                className="inline-flex items-center min-h-10 px-4 rounded-full bg-accent-primary text-white text-sm font-semibold hover:bg-accent-primary/90 transition-colors"
              >
                Book Free Demo
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
