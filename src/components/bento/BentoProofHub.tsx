// src/components/bento/BentoProofHub.tsx
'use client';

import Link from 'next/link';
import { PlayCircle } from 'lucide-react';

type Props = {
  featuredVideo?: { studentName: string; achievement: string; thumbnail?: string };
  heroStats?: { label: string; value: string }[];
  facultyAvatars?: string[];
};

export default function BentoProofHub({ featuredVideo, heroStats, facultyAvatars }: Props) {
  const stats = heroStats?.length
    ? heroStats
    : [
        { label: 'Pass rate', value: '95%+' },
        { label: 'Years', value: '12+' },
        { label: 'Max batch', value: '1:12' },
      ];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border-hairline rounded-2xl overflow-hidden">
        {/* Featured video — spans 2 columns */}
        <div className="md:col-span-2 md:row-span-2 bg-brand-navy relative min-h-[280px] overflow-hidden">
          {featuredVideo?.thumbnail && (
            <img
              src={featuredVideo.thumbnail}
              alt={featuredVideo.studentName}
              className="absolute inset-0 w-full h-full object-cover object-top"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
          <div className="absolute inset-0 flex items-center justify-center">
            <button
              type="button"
              aria-label="Play featured testimonial video"
              className="w-14 h-14 rounded-full border-2 border-white/80 bg-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/20 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <PlayCircle className="w-7 h-7" aria-hidden="true" />
            </button>
          </div>
          <div className="absolute bottom-0 left-0 right-0 p-5">
            <p className="text-white font-semibold text-lg">
              {featuredVideo?.studentName ?? 'Featured student story'}
            </p>
            <p className="text-white/80 text-sm">
              {featuredVideo?.achievement ?? 'NEET 685/720'}
            </p>
          </div>
        </div>

        {/* Stat tiles */}
        {stats.slice(0, 3).map((stat, i) => (
          <div
            key={i}
            className="bg-card p-6 flex flex-col justify-center"
          >
            <p className="text-3xl font-bold font-heading text-text-primary tabular-nums">{stat.value}</p>
            <p className="text-sm text-text-secondary mt-1">{stat.label}</p>
          </div>
        ))}

        {/* Course quick-jump */}
        <div className="bg-card p-6">
          <p className="text-sm font-medium text-text-primary mb-3">Quick jump</p>
          <div className="flex flex-wrap gap-2">
            {['10th', '+2', 'Banking', 'NEET', 'JEE'].map((c) => (
              <Link
                key={c}
                href={`/courses#${c.toLowerCase()}`}
                className="px-3 py-1.5 text-xs font-medium text-text-primary hover:text-brand-navy transition-colors border-b border-transparent hover:border-brand-navy"
              >
                {c}
              </Link>
            ))}
          </div>
        </div>

        {/* Faculty spotlight */}
        <div className="bg-card p-6">
          <p className="text-sm font-medium text-text-primary mb-3">Faculty</p>
          <div className="flex -space-x-2">
            {facultyAvatars && facultyAvatars.length > 0
              ? facultyAvatars.slice(0, 4).map((avatar, i) => (
                  <img
                    key={i}
                    src={avatar}
                    alt=""
                    className="w-10 h-10 rounded-full object-cover object-top border-2 border-card"
                  />
                ))
              : [1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-full bg-surface border-2 border-card flex items-center justify-center text-xs text-text-secondary"
                  >
                    T{i}
                  </div>
                ))}
          </div>
          <p className="text-xs text-text-secondary mt-3">
            Experienced faculty with years of results.
          </p>
        </div>
      </div>
    </section>
  );
}
