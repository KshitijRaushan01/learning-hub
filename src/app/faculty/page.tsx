'use client';

import { useState } from 'react';

const FACULTY = [
  { id: '1', name: 'Dr. Ananya Sharma', subject: 'Physics', department: 'Physics', qualification: 'Ph.D. Physics, IIT Delhi', experience: 12, branch: 'Patna' },
  { id: '2', name: 'Mr. Rahul Verma', subject: 'Mathematics', department: 'Mathematics', qualification: 'M.Sc. Mathematics, BHU', experience: 9, branch: 'Patna' },
  { id: '3', name: 'Ms. Priya Nair', subject: 'Biology', department: 'Biology', qualification: 'M.Sc. Biology, AIIMS alumnus', experience: 8, branch: 'Varanasi' },
  { id: '4', name: 'Mr. Arjun Mehta', subject: 'Banking & Reasoning', department: 'Banking & Reasoning', qualification: 'MBA, IBPS PO (Ex)', experience: 10, branch: 'New Delhi' },
  { id: '5', name: 'Dr. Sunita Rao', subject: 'Chemistry', department: 'Chemistry', qualification: 'Ph.D. Chemistry, IIT Bombay', experience: 11, branch: 'Patna' },
  { id: '6', name: 'Mr. Vikash Kumar', subject: 'English', department: 'English', qualification: 'M.A. English, DU', experience: 7, branch: 'Varanasi' },
  { id: '7', name: 'Dr. Neha Gupta', subject: 'Physics', department: 'Physics', qualification: 'M.Sc. Physics, IISc', experience: 6, branch: 'New Delhi' },
  { id: '8', name: 'Mr. Sanjay Mishra', subject: 'Mathematics', department: 'Mathematics', qualification: 'B.Tech, IIT Kanpur', experience: 13, branch: 'Patna' },
];

const DEPARTMENTS = ['All', 'Mathematics', 'Physics', 'Chemistry', 'Biology', 'Banking & Reasoning', 'English'] as const;
type Dept = (typeof DEPARTMENTS)[number];

export default function FacultyPage() {
  const [dept, setDept] = useState<Dept>('All');
  const filtered = dept === 'All' ? FACULTY : FACULTY.filter((f) => f.department === dept);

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
            key={f.id}
            className="rounded-2xl border border-hairline bg-card overflow-hidden"
          >
            <div className="aspect-[4/5] bg-surface flex items-center justify-center">
              <span className="text-sm text-text-secondary">Photo</span>
            </div>
            <div className="p-5">
              <h3 className="text-lg font-bold font-heading text-text-primary">{f.name}</h3>
              <p className="text-sm text-text-secondary mt-0.5">{f.subject}</p>
              <p className="text-xs text-text-secondary mt-2">{f.qualification}</p>
              <div className="flex items-center justify-between mt-3 pt-3 border-t border-hairline">
                <span className="text-xs text-text-secondary">{f.experience}+ yrs</span>
                <span className="text-xs font-medium text-brand-navy">{f.branch}</span>
              </div>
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
