// src/components/hero/HeroSection.tsx
'use client';

import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';

type Props = {
  announcementBadge?: string;
};

export default function HeroSection({ announcementBadge }: Props) {
  return (
    <section className="relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16 sm:pt-16 sm:pb-24">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div className="space-y-6">
            {announcementBadge && (
              <p className="inline-flex items-center gap-2 rounded-full border border-hairline bg-card px-3 py-1.5 text-sm font-medium text-text-secondary shadow-sm">
                <Sparkles className="w-4 h-4 text-accent-primary" aria-hidden="true" />
                {announcementBadge}
              </p>
            )}

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-heading leading-[1.05] tracking-tight text-text-primary max-w-2xl">
              Coaching that gets you to your{' '}
              <span className="text-brand-navy">board, entrance &amp; job</span> goal.
            </h1>

            <p className="text-lg text-text-secondary max-w-xl leading-relaxed">
              Learning HUB is a premium coaching center for 10th Boards, +2 (Class 12 Boards),
              Banking (IBPS/SBI/RRB), NEET, and JEE preparation. Experienced faculty, small
              batches, and a clear path to your results.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="#book-demo"
                className="inline-flex items-center justify-center gap-2 min-h-12 px-6 rounded-full bg-accent-primary text-white font-semibold hover:bg-accent-primary/90 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text-primary"
              >
                Book a Free Demo Class
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/courses"
                className="inline-flex items-center justify-center min-h-12 px-6 rounded-full bg-card text-text-primary font-semibold border border-hairline hover:bg-surface transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text-primary"
              >
                Explore Courses
              </Link>
            </div>
          </div>

          <div className="relative lg:pl-6">
            <div className="border-l-2 border-brand-navy pl-6 sm:pl-8 py-2">
              <p className="text-xs font-medium uppercase tracking-widest text-text-secondary mb-4">
                By the numbers
              </p>
              <dl className="space-y-4">
                <div className="flex items-baseline gap-3">
                  <dt className="text-4xl font-bold font-heading text-text-primary tabular-nums">95%+</dt>
                  <dd className="text-sm text-text-secondary">pass rate across batches</dd>
                </div>
                <div className="flex items-baseline gap-3">
                  <dt className="text-4xl font-bold font-heading text-text-primary tabular-nums">12+</dt>
                  <dd className="text-sm text-text-secondary">years of coaching</dd>
                </div>
                <div className="flex items-baseline gap-3">
                  <dt className="text-4xl font-bold font-heading text-text-primary tabular-nums">1:12</dt>
                  <dd className="text-sm text-text-secondary">maximum batch size</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
