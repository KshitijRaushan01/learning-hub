'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

type Teacher = {
  _id: string;
  name: string;
  photo?: { asset?: { url?: string } };
  designation: string;
  subjects: string[];
  experienceYears?: number;
  qualification?: string;
};

const FILTERS = ['All', '10th / +2', 'NEET / JEE', 'Banking'] as const;
type Filter = (typeof FILTERS)[number];

function matchesFilter(teacher: Teacher, filter: Filter): boolean {
  if (filter === 'All') return true;
  const subs = (teacher.subjects || []).map((s) => s.toLowerCase());
  if (filter === '10th / +2') return subs.some((s) => s.includes('10th') || s.includes('+2') || s.includes('boards'));
  if (filter === 'NEET / JEE') return subs.some((s) => s.includes('neet') || s.includes('jee'));
  if (filter === 'Banking') return subs.some((s) => s.includes('banking'));
  return true;
}

export default function FacultyGrid({ teachers }: { teachers: Teacher[] }) {
  const [filter, setFilter] = useState<Filter>('All');
  const filtered = teachers.filter((t) => matchesFilter(t, filter));

  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);

  const updateScrollState = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
    const cardWidth = el.querySelector('article')?.clientWidth ?? 300;
    const gap = 20;
    const index = Math.round(el.scrollLeft / (cardWidth + gap));
    setActiveIndex(Math.min(index, filtered.length - 1));
  }, [filtered.length]);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    updateScrollState();
    el.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState);
    return () => {
      el.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
    };
  }, [updateScrollState]);

  const scrollBy = (direction: 'left' | 'right') => {
    const el = scrollRef.current;
    if (!el) return;
    const cardWidth = el.querySelector('article')?.clientWidth ?? 300;
    const gap = 20;
    const amount = cardWidth + gap;
    el.scrollBy({ left: direction === 'left' ? -amount : amount, behavior: 'smooth' });
  };

  const totalDots = filtered.length;

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="mb-8">
        <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-text-primary">
          Meet our faculty
        </h2>
        <p className="text-text-secondary mt-2 max-w-2xl">
          Experienced educators guiding students across every stream.
        </p>
      </div>

      <div className="flex flex-wrap gap-2 mb-8">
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

      <div className="relative">
        <div
          ref={scrollRef}
          className="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 -mx-4 px-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          <style>{`.hide-scrollbar::-webkit-scrollbar { display: none; }`}</style>
          {filtered.map((teacher, i) => (
            <motion.article
              key={teacher._id}
              initial={{ opacity: 0, y: 8, filter: 'blur(4px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ type: 'spring', duration: 0.45, bounce: 0, delay: i * 0.05 }}
              className="snap-start shrink-0 w-[85vw] sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-14px)] rounded-3xl bg-card border border-hairline overflow-hidden shadow-sm"
            >
              <div className="aspect-[4/5] bg-surface relative">
                {teacher.photo?.asset?.url ? (
                  <img
                    src={teacher.photo.asset.url}
                    alt={teacher.name}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-text-secondary">
                    Photo
                  </div>
                )}
              </div>
              <div className="p-5 space-y-2">
                <h3 className="text-lg font-bold font-heading text-text-primary">{teacher.name}</h3>
                <p className="text-sm text-text-secondary">{teacher.designation}</p>
                {teacher.qualification && (
                  <p className="text-xs text-text-secondary">{teacher.qualification}</p>
                )}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {teacher.subjects?.slice(0, 4).map((s) => (
                    <span
                      key={s}
                      className="px-2.5 py-1 rounded-full text-xs font-medium bg-surface text-text-primary border border-hairline"
                    >
                      {s}
                    </span>
                  ))}
                </div>
                {typeof teacher.experienceYears === 'number' && (
                  <p className="text-xs text-text-secondary pt-1">
                    {teacher.experienceYears}+ years experience
                  </p>
                )}
              </div>
            </motion.article>
          ))}
        </div>

        {/* Arrows */}
        <button
          type="button"
          onClick={() => scrollBy('left')}
          disabled={!canScrollLeft}
          aria-label="Previous"
          className="hidden sm:flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 w-10 h-10 items-center justify-center rounded-full bg-card border border-hairline text-text-primary shadow-sm disabled:opacity-30 disabled:cursor-not-allowed hover:bg-surface transition-colors"
        >
          <ChevronLeft className="w-5 h-5" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => scrollBy('right')}
          disabled={!canScrollRight}
          aria-label="Next"
          className="hidden sm:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 w-10 h-10 items-center justify-center rounded-full bg-card border border-hairline text-text-primary shadow-sm disabled:opacity-30 disabled:cursor-not-allowed hover:bg-surface transition-colors"
        >
          <ChevronRight className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>

      {/* Dots */}
      <div className="flex items-center justify-center gap-2 mt-6">
        {Array.from({ length: totalDots }).map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => {
              const el = scrollRef.current;
              if (!el) return;
              const cardWidth = el.querySelector('article')?.clientWidth ?? 300;
              const gap = 20;
              el.scrollTo({ left: i * (cardWidth + gap), behavior: 'smooth' });
            }}
            aria-label={`Go to slide ${i + 1}`}
            className={`h-2 rounded-full transition-all ${
              i === activeIndex ? 'w-6 bg-brand-navy' : 'w-2 bg-hairline'
            }`}
          />
        ))}
      </div>
    </section>
  );
}
