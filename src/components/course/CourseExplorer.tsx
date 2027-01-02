// src/components/course/CourseExplorer.tsx
'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Clock, Users, Calendar, BookOpen } from 'lucide-react';
import { SEED_COURSES, type CourseData } from '@/lib/sanity/seed';

export default function CourseExplorer({ courses }: { courses?: CourseData[] }) {
  const list = courses?.length ? courses : SEED_COURSES;
  const [active, setActive] = useState(list[0]._id);
  const course = list.find((c) => c._id === active) ?? list[0];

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
        {list.map((c) => (
          <button
            key={c._id}
            type="button"
            role="tab"
            aria-selected={active === c._id}
            onClick={() => setActive(c._id)}
            className="relative px-5 py-2.5 rounded-full text-sm font-semibold min-h-11 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text-primary"
          >
            {active === c._id && (
              <motion.span
                layoutId="course-tab"
                className="absolute inset-0 rounded-full bg-brand-navy"
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
            )}
            <span className={`relative z-10 ${active === c._id ? 'text-white' : 'text-text-primary'}`}>
              {c.category}
            </span>
          </button>
        ))}
      </div>

      <motion.div
        key={course._id}
        initial={{ opacity: 0, y: 8, filter: 'blur(4px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        transition={{ type: 'spring', duration: 0.45, bounce: 0 }}
        className="grid gap-6 lg:grid-cols-[1.3fr_1fr]"
      >
        <div className="rounded-3xl bg-card border border-hairline p-6 sm:p-8 shadow-sm">
          <h3 className="text-2xl font-bold font-heading text-text-primary">{course.title}</h3>
          <p className="text-text-secondary mt-2">{course.category} program</p>

          <ul className="mt-6 space-y-3">
            {(course.keyHighlights ?? []).map((h) => (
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
              <p className="font-semibold text-text-primary">{course.nextBatchDate || 'Starting soon'}</p>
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
