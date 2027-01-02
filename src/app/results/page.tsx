'use client';

import { useState } from 'react';

const TOPPERS = [
  { id: '1', name: 'Riya Kapoor', exam: 'NEET', score: '685/720', year: '2026', branch: 'Patna', quote: 'Faculty made complex topics simple.' },
  { id: '2', name: 'Aditya Singh', exam: 'JEE', score: '99.2 percentile', year: '2026', branch: 'Varanasi', quote: 'Small batches meant personal attention.' },
  { id: '3', name: 'Sneha Gupta', exam: 'Banking', score: 'SBI PO Selected', year: '2026', branch: 'New Delhi', quote: 'Test series was a game changer.' },
  { id: '4', name: 'Karan Mehta', exam: '10th', score: '96.4%', year: '2025', branch: 'Patna', quote: 'Teachers genuinely care.' },
  { id: '5', name: 'Ananya Roy', exam: '+2', score: '97.2%', year: '2025', branch: 'Varanasi', quote: 'Concept clarity was outstanding.' },
  { id: '6', name: 'Vikram Singh', exam: 'NEET', score: '670/720', year: '2025', branch: 'New Delhi', quote: 'Mock tests matched real exam.' },
  { id: '7', name: 'Priya Sharma', exam: 'JEE', score: '98.8 percentile', year: '2024', branch: 'Patna', quote: 'Problem-solving approach helped.' },
  { id: '8', name: 'Rahul Verma', exam: 'Banking', score: 'IBPS PO Selected', year: '2024', branch: 'Varanasi', quote: 'Complete preparation in 6 months.' },
];

const EXAM_FILTERS = ['All', '10th', '+2', 'Banking', 'NEET', 'JEE'] as const;
const YEAR_FILTERS = ['All', '2026', '2025', '2024'] as const;
type ExamFilter = (typeof EXAM_FILTERS)[number];
type YearFilter = (typeof YEAR_FILTERS)[number];

export default function ResultsPage() {
  const [exam, setExam] = useState<ExamFilter>('All');
  const [year, setYear] = useState<YearFilter>('All');

  const filtered = TOPPERS.filter((t) => {
    const examMatch = exam === 'All' || t.exam === exam;
    const yearMatch = year === 'All' || t.year === year;
    return examMatch && yearMatch;
  });

  const totalSelections = TOPPERS.length;
  const boardScorers = TOPPERS.filter((t) => t.exam === '10th' || t.exam === '+2').length;
  const neetJee = TOPPERS.filter((t) => t.exam === 'NEET' || t.exam === 'JEE').length;
  const banking = TOPPERS.filter((t) => t.exam === 'Banking').length;

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="mb-8">
        <h1 className="text-4xl sm:text-5xl font-extrabold font-heading text-text-primary tracking-tight">
          Results &amp; toppers
        </h1>
        <p className="text-text-secondary mt-3 max-w-2xl">
          Real students, real results. Filter by exam and year.
        </p>
      </div>

      {/* Summary metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10 border-y border-hairline py-6">
        <div>
          <p className="text-3xl font-bold font-heading text-text-primary tabular-nums">{totalSelections}+</p>
          <p className="text-sm text-text-secondary">Total selections</p>
        </div>
        <div>
          <p className="text-3xl font-bold font-heading text-text-primary tabular-nums">{boardScorers}</p>
          <p className="text-sm text-text-secondary">Board scorers (95%+)</p>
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
      <div className="flex flex-wrap items-center gap-6 mb-8">
        <div className="flex flex-wrap gap-2">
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
        <div className="flex flex-wrap gap-2">
          {YEAR_FILTERS.map((y) => (
            <button
              key={y}
              type="button"
              onClick={() => setYear(y)}
              className={`px-4 py-2 rounded-full text-sm font-semibold min-h-10 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text-primary ${
                year === y
                  ? 'bg-accent-primary text-white'
                  : 'bg-card text-text-primary border border-hairline hover:bg-surface'
              }`}
            >
              {y}
            </button>
          ))}
        </div>
      </div>

      {/* Topper cards */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filtered.map((t) => (
          <article
            key={t.id}
            className="rounded-2xl border border-hairline bg-card overflow-hidden"
          >
            <div className="aspect-[4/5] bg-surface flex items-center justify-center">
              <span className="text-sm text-text-secondary">Photo</span>
            </div>
            <div className="p-5">
              <h3 className="text-lg font-bold font-heading text-text-primary">{t.name}</h3>
              <div className="flex items-center gap-2 mt-1">
                <span className="px-2.5 py-1 text-xs font-semibold bg-accent-primary/10 text-accent-primary rounded-full">
                  {t.score}
                </span>
                <span className="text-xs text-text-secondary">{t.exam}</span>
              </div>
              <p className="text-xs text-text-secondary mt-2">{t.branch} • {t.year}</p>
              <p className="text-sm text-text-secondary mt-3 leading-relaxed">“{t.quote}”</p>
            </div>
          </article>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-center text-text-secondary py-12">No toppers found for this filter.</p>
      )}
    </section>
  );
}
