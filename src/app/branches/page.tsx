'use client';

import { useState } from 'react';
import Link from 'next/link';
import { MapPin, Phone, Mail, Clock, BookOpen } from 'lucide-react';
import { BRANCHES } from '@/data/branches';

const CITIES = ['All', 'Patna', 'Varanasi', 'New Delhi'] as const;
type City = (typeof CITIES)[number];

export default function BranchesPage() {
  const [city, setCity] = useState<City>('All');
  const filtered = city === 'All' ? BRANCHES : BRANCHES.filter((b) => b.city === city);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="mb-8">
        <h1 className="text-4xl sm:text-5xl font-extrabold font-heading text-text-primary tracking-tight">
          Our branches
        </h1>
        <p className="text-text-secondary mt-3 max-w-2xl">
          Three centers across Patna, Varanasi, and New Delhi. Find the one nearest to you.
        </p>
      </div>

      <div className="flex flex-wrap gap-2 mb-10">
        {CITIES.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCity(c)}
            className={`px-4 py-2 rounded-full text-sm font-semibold min-h-10 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text-primary ${
              city === c
                ? 'bg-brand-navy text-white'
                : 'bg-card text-text-primary border border-hairline hover:bg-surface'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="space-y-8">
        {filtered.map((branch) => (
          <article
            key={branch.id}
            className="rounded-2xl border border-hairline bg-card overflow-hidden"
          >
            <div className="p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
                <div>
                  <h2 className="text-2xl font-bold font-heading text-text-primary">{branch.name}</h2>
                  <p className="text-sm text-text-secondary mt-1">{branch.address}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <a
                    href={`tel:${branch.phone.replace(/\s/g, '')}`}
                    className="inline-flex items-center gap-2 min-h-11 px-4 rounded-full bg-text-primary text-white text-sm font-semibold hover:bg-text-primary/90 transition-colors"
                  >
                    <Phone className="w-4 h-4" aria-hidden="true" />
                    Call Branch
                  </a>
                  <Link
                    href={`/book-demo?branch=${branch.city}`}
                    className="inline-flex items-center gap-2 min-h-11 px-4 rounded-full bg-accent-primary text-white text-sm font-semibold hover:bg-accent-primary/90 transition-colors"
                  >
                    Book Demo
                  </Link>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-6">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-brand-navy shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-text-secondary">Address</p>
                    <p className="text-sm font-medium text-text-primary">{branch.address}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-brand-navy shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-text-secondary">Phone</p>
                    <p className="text-sm font-medium text-text-primary">{branch.phone}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-brand-navy shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-text-secondary">Email</p>
                    <p className="text-sm font-medium text-text-primary">{branch.email}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-brand-navy shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-text-secondary">Timings</p>
                    <p className="text-sm font-medium text-text-primary">{branch.timings}</p>
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <p className="text-sm font-medium text-text-primary mb-2">Courses offered</p>
                <div className="flex flex-wrap gap-2">
                  {branch.courses.map((c) => (
                    <span
                      key={c}
                      className="px-3 py-1.5 text-xs font-medium bg-surface text-text-primary rounded-full"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <p className="text-sm font-medium text-text-primary mb-2">Facilities</p>
                <div className="flex flex-wrap gap-2">
                  {branch.facilities.map((f) => (
                    <span
                      key={f}
                      className="px-3 py-1.5 text-xs font-medium border border-hairline text-text-primary rounded-full"
                    >
                      {f}
                    </span>
                  ))}
                </div>
              </div>

              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-brand-navy hover:underline"
              >
                <MapPin className="w-4 h-4" aria-hidden="true" />
                Get Directions
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
