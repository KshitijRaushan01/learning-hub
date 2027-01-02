'use client';

import { useState } from 'react';
import type { TeacherData } from '@/lib/sanity/seed';

const DEPARTMENTS = ['All', 'Mathematics', 'Physics', 'Chemistry', 'Biology', 'Banking', 'English', 'NEET', 'JEE'] as const;
type Dept = (typeof DEPARTMENTS)[number];

function matchesDept(teacher: TeacherData, dept: Dept): boolean {
  if (dept === 'All') return true;
  const hay = [teacher.designation, ...(teacher.subjects ?? [])].join(' ').toLowerCase();
  return hay.includes(dept.toLowerCase());
}

export default function FacultyPageClient({ teachers }: { teachers: TeacherData[] }) {
  const [dept, setDept] = useState<Dept>('All');
  const filtered = teachers.filter((t) => matchesDept(t, dept));

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="mb-8">
        <h1 className="text-4xl sm:text-5xl font-extrabold font-heading text-text-primary tracking-tight">
          Our faculty
        </h1>
        <p className="text-text-secondary mt-3 max-w-2xl">
          Experienced educators guiding students across every stream. Small batches, personal attention.
        </p>
      </div>

      <div className="flex flex-wrap gap-2 mb-10">
        {DEPARTMENTS.map((d) => (
          <button
            key={d}
            type="button"
            onClick={() => setDept(d)}
            className={`px-4 py-2 rounded-full text-sm font-semibold min-h-10 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text-primary ${
              dept === d
                ? 'bg-brand-navy text-white'
                : 'bg-card text-text-primary border border-hairline hover:bg-surface'
            }`}
          >
            {d}
          </button>
        ))}
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filtered.map((f) => (
          <article
            key={f._id}
            className="rounded-2xl border border-hairline bg-card overflow-hidden"
          >
            <div className="aspect-[4/5] bg-surface flex items-center justify-center overflow-hidden">
              {f.photo?.asset?.url ? (
                <img
                  src={f.photo.asset.url}
                  alt={f.name}
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <span className="text-sm text-text-secondary">Photo</span>
              )}
            </div>
            <div className="p-5">
              <h3 className="text-lg font-bold font-heading text-text-primary">{f.name}</h3>
              <p className="text-sm text-text-secondary mt-0.5">{f.designation}</p>
              {f.qualification && (
                <p className="text-xs text-text-secondary mt-2">{f.qualification}</p>
              )}
              <div className="flex flex-wrap gap-1.5 mt-3">
                {(f.subjects ?? []).slice(0, 3).map((s) => (
                  <span
                    key={s}
                    className="px-2 py-0.5 rounded-full text-xs bg-surface text-text-primary border border-hairline"
                  >
                    {s}
                  </span>
                ))}
              </div>
              {typeof f.experienceYears === 'number' && (
                <div className="flex items-center justify-between mt-3 pt-3 border-t border-hairline">
                  <span className="text-xs text-text-secondary">{f.experienceYears}+ yrs</span>
                </div>
              )}
            </div>
          </article>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-center text-text-secondary py-12">No faculty found for this department.</p>
      )}
    </section>
  );
}
