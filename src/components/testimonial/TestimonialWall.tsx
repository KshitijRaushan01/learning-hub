'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PlayCircle, X, ChevronLeft, ChevronRight } from 'lucide-react';

type Testimonial = {
  _id: string;
  studentName: string;
  examStream: string;
  achievement: string;
  mediaType: 'video' | 'image';
  videoUrl?: string;
  thumbnailImage?: { asset?: { url?: string } };
  quote?: string;
};

const FILTERS = ['All', '10th', '+2', 'Banking', 'NEET', 'JEE'] as const;
type Filter = (typeof FILTERS)[number];

function getYouTubeId(url: string): string | null {
  const m = url.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
  return m ? m[1] : null;
}

export default function TestimonialWall({ testimonials }: { testimonials: Testimonial[] }) {
  const [filter, setFilter] = useState<Filter>('All');
  const [openVideo, setOpenVideo] = useState<Testimonial | null>(null);

  const filtered = filter === 'All'
    ? testimonials
    : testimonials.filter((t) => t.examStream === filter);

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

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="mb-8">
        <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-text-primary">
          Results &amp; student stories
        </h2>
        <p className="text-text-secondary mt-2 max-w-2xl">
          Real students, real results. Filter by stream to see relevant stories.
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
          {filtered.map((t, i) => {
            const thumb = t.thumbnailImage?.asset?.url;
            const isVideo = t.mediaType === 'video';
            return (
              <motion.article
                key={t._id}
                initial={{ opacity: 0, y: 8, filter: 'blur(4px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ type: 'spring', duration: 0.45, bounce: 0, delay: i * 0.05 }}
                className="snap-start shrink-0 w-[85vw] sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-14px)] rounded-3xl bg-card border border-hairline overflow-hidden shadow-sm flex flex-col"
              >
                <div className="relative aspect-[4/3] bg-surface">
                  {thumb ? (
                    <img
                      src={thumb}
                      alt={t.studentName}
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-text-secondary">
                      Photo
                    </div>
                  )}
                  {isVideo && (
                    <button
                      type="button"
                      onClick={() => setOpenVideo(t)}
                      aria-label={`Play testimonial video by ${t.studentName}`}
                      className="absolute inset-0 flex items-center justify-center bg-black/20 hover:bg-black/30 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      <span className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/90 text-brand-navy shadow-lg">
                        <PlayCircle className="w-8 h-8" aria-hidden="true" />
                      </span>
                    </button>
                  )}
                </div>
                <div className="p-5 flex flex-col gap-2 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-lg font-bold font-heading text-text-primary">{t.studentName}</h3>
                    <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-accent-primary/10 text-accent-primary">
                      {t.achievement}
                    </span>
                  </div>
                  <p className="text-xs font-medium text-text-secondary uppercase tracking-wide">
                    {t.examStream}
                  </p>
                  {t.quote && (
                    <p className="text-sm text-text-secondary leading-relaxed mt-1 line-clamp-3">
                      “{t.quote}”
                    </p>
                  )}
                </div>
              </motion.article>
            );
          })}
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
        {Array.from({ length: filtered.length }).map((_, i) => (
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

      <AnimatePresence>
        {openVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
            onClick={() => setOpenVideo(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`Testimonial video by ${openVideo.studentName}`}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ type: 'spring', duration: 0.4, bounce: 0 }}
              className="relative w-full max-w-3xl aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setOpenVideo(null)}
                aria-label="Close video"
                className="absolute top-3 right-3 z-10 inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/90 text-text-primary hover:bg-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>

              {openVideo.videoUrl && getYouTubeId(openVideo.videoUrl) ? (
                <iframe
                  src={`https://www.youtube.com/embed/${getYouTubeId(openVideo.videoUrl)}?autoplay=1&rel=0`}
                  title={openVideo.studentName}
                  allow="autoplay; encrypted-media; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              ) : openVideo.videoUrl ? (
                <video
                  src={openVideo.videoUrl}
                  poster={openVideo.thumbnailImage?.asset?.url}
                  controls
                  autoPlay
                  className="w-full h-full"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-white">
                  No video available
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
