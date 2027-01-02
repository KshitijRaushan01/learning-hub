// src/components/course/CourseExplorer.tsx
'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Clock, Users, Calendar, BookOpen } from 'lucide-react';

const COURSES = [
  {
    id: '10th',
    label: '10th',
    title: '10th Foundation',
    audience: 'Students preparing for Class 10 Board exams',
    duration: '10 months',
    batchMode: 'Small Batch (Offline)',
    nextBatchDate: 'Starting soon',
    highlights: [
      'Strong fundamentals across all subjects',
      'Regular mock tests & doubt sessions',
      'Board-pattern practice papers',
    ],
  },
  {
    id: '+2',
    label: '+2',
    title: '+2 Boards',
    audience: 'Class 12 students targeting board excellence',
    duration: '12 months',
    batchMode: 'Small Batch (Hybrid)',
    nextBatchDate: 'Starting soon',
    highlights: [
      'Subject-wise deep dives',
      'Board exam strategy & time management',
      'Weekly assessment & feedback',
    ],
  },
  {
    id: 'Banking',
    label: 'Banking',
    title: 'Banking (IBPS/SBI/RRB)',
    audience: 'Aspirants for IBPS PO/Clerk, SBI PO/Clerk, RRB',
    duration: '6 months',
    batchMode: 'Offline + Mock Series',
    nextBatchDate: 'Starting soon',
    highlights: [
      'Quant, Reasoning, English, GA',
      'Full-length mock tests',
      'Interview & GD preparation',
    ],
  },
  {
    id: 'NEET',
    label: 'NEET',
    title: 'NEET',
    audience: 'Medical aspirants targeting NEET-UG',
    duration: '24 months',
    batchMode: 'Small Batch (Offline)',
    nextBatchDate: 'Starting soon',
    highlights: [
      'Physics, Chemistry, Biology',
      'NCERT-focused + advanced practice',
      'Test series & analysis',
    ],
  },
  {
    id: 'JEE',
    label: 'JEE',
    title: 'JEE',
    audience: 'Engineering aspirants for JEE Main & Advanced',
    duration: '24 months',
    batchMode: 'Small Batch (Offline)',
    nextBatchDate: 'Starting soon',
    highlights: [
      'Physics, Chemistry, Mathematics',
      'Concept building + problem solving',
      'JEE-pattern mock tests',
    ],
  },
];

export default function CourseExplorer() {
  const [active, setActive] = useState(COURSES[0].id);
  const course = COURSES.find((c) => c.id === active)!;

  return (
    <section id="courses" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="mb-8">
        <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-text-primary">
          Explore our programs
        </h2>
        <p className="text-text-secondary mt-2 max-w-2xl">
          Choose a stream and see curriculum highlights, batch details, and the next batch date.
        </p>
      </div>

      <div className="flex flex-wrap gap-2 mb-8" role="tablist" aria-label="Course streams">
        {COURSES.map((c) => (
          <button
            key={c.id}
            type="button"
            role="tab"
            aria-selected={active === c.id}
            onClick={() => setActive(c.id)}
            className="relative px-5 py-2.5 rounded-full text-sm font-semibold min-h-11 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text-primary"
          >
            {active === c.id && (
              <motion.span
                layoutId="course-tab"
                className="absolute inset-0 rounded-full bg-brand-navy"
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
            )}
            <span className={`relative z-10 ${active === c.id ? 'text-white' : 'text-text-primary'}`}>
              {c.label}
            </span>
          </button>
        ))}
      </div>

      <motion.div
        key={course.id}
        initial={{ opacity: 0, y: 8, filter: 'blur(4px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        transition={{ type: 'spring', duration: 0.45, bounce: 0 }}
        className="grid gap-6 lg:grid-cols-[1.3fr_1fr]"
      >
        <div className="rounded-3xl bg-card border border-hairline p-6 sm:p-8 shadow-sm">
          <h3 className="text-2xl font-bold font-heading text-text-primary">{course.title}</h3>
          <p className="text-text-secondary mt-2">{course.audience}</p>

          <ul className="mt-6 space-y-3">
            {course.highlights.map((h) => (
              <li key={h} className="flex items-start gap-3 text-text-primary">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent-primary shrink-0" />
                <span>{h}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="#book-demo"
              className="inline-flex items-center justify-center min-h-12 px-6 rounded-full bg-accent-primary text-white font-semibold hover:bg-accent-primary/90 transition-colors"
            >
              Download Syllabus / Enquire
            </Link>
          </div>
        </div>

        <div className="rounded-3xl bg-card border border-hairline p-6 sm:p-8 shadow-sm space-y-5">
          <div className="flex items-center gap-3">
            <Clock className="w-5 h-5 text-brand-navy" aria-hidden="true" />
            <div>
              <p className="text-sm text-text-secondary">Duration</p>
              <p className="font-semibold text-text-primary">{course.duration}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Users className="w-5 h-5 text-brand-navy" aria-hidden="true" />
            <div>
              <p className="text-sm text-text-secondary">Batch Mode</p>
              <p className="font-semibold text-text-primary">{course.batchMode}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Calendar className="w-5 h-5 text-brand-navy" aria-hidden="true" />
            <div>
              <p className="text-sm text-text-secondary">Next Batch</p>
              <p className="font-semibold text-text-primary">{course.nextBatchDate}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <BookOpen className="w-5 h-5 text-brand-navy" aria-hidden="true" />
            <div>
              <p className="text-sm text-text-secondary">Stream</p>
              <p className="font-semibold text-text-primary">{course.title}</p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
