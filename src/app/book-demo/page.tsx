'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';

const COURSES = ['Class 10th', 'Class +2', 'Banking', 'NEET', 'JEE'];
const BRANCHES = ['Patna', 'Varanasi', 'New Delhi'];
const MODES = ['Offline', 'Online'];
const TIME_SLOTS = ['Morning (7–9 AM)', 'Afternoon (12–2 PM)', 'Evening (4–6 PM)', 'Weekend'];

function DemoForm() {
  const searchParams = useSearchParams();
  const [course, setCourse] = useState(searchParams.get('course') || '');
  const [branch, setBranch] = useState(searchParams.get('branch') || '');
  const [mode, setMode] = useState('');
  const [timeSlot, setTimeSlot] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const c = searchParams.get('course');
    const b = searchParams.get('branch');
    if (c) setCourse(c);
    if (b) setBranch(b);
  }, [searchParams]);

  const canSubmit =
    name.trim().length >= 2 &&
    phone.trim().length >= 10 &&
    email.includes('@') &&
    course &&
    branch &&
    mode &&
    timeSlot;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 rounded-full bg-brand-emerald/10 flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-brand-emerald" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-xl font-bold font-heading text-text-primary">Demo booked!</h3>
        <p className="text-text-secondary mt-2">
          We'll confirm your free demo class at {branch} for {course} shortly.
        </p>
        <Link
          href="/"
          className="inline-flex items-center min-h-11 px-5 rounded-full bg-brand-navy text-white text-sm font-semibold hover:bg-brand-navy/90 transition-colors mt-6"
        >
          Back to home
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label className="block text-sm font-medium text-text-primary mb-1.5">Full Name</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your full name"
          className="w-full min-h-12 px-4 rounded-xl border border-hairline bg-surface text-text-primary placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-brand-navy"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-text-primary mb-1.5">Phone Number</label>
        <input
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="+91 98765 43210"
          className="w-full min-h-12 px-4 rounded-xl border border-hairline bg-surface text-text-primary placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-brand-navy"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-text-primary mb-1.5">Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="w-full min-h-12 px-4 rounded-xl border border-hairline bg-surface text-text-primary placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-brand-navy"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-text-primary mb-1.5">Course</label>
        <select
          value={course}
          onChange={(e) => setCourse(e.target.value)}
          className="w-full min-h-12 px-4 rounded-xl border border-hairline bg-surface text-text-primary focus:outline-none focus:ring-2 focus:ring-brand-navy"
        >
          <option value="">Select a course</option>
          {COURSES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-text-primary mb-1.5">Branch</label>
        <select
          value={branch}
          onChange={(e) => setBranch(e.target.value)}
          className="w-full min-h-12 px-4 rounded-xl border border-hairline bg-surface text-text-primary focus:outline-none focus:ring-2 focus:ring-brand-navy"
        >
          <option value="">Select a branch</option>
          {BRANCHES.map((b) => (
            <option key={b} value={b}>{b}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-text-primary mb-1.5">Preferred Mode</label>
        <div className="flex gap-2">
          {MODES.map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              className={`flex-1 min-h-12 rounded-xl text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text-primary ${
                mode === m
                  ? 'bg-brand-navy text-white'
                  : 'bg-surface text-text-primary border border-hairline hover:bg-card'
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-text-primary mb-1.5">Preferred Time Slot</label>
        <select
          value={timeSlot}
          onChange={(e) => setTimeSlot(e.target.value)}
          className="w-full min-h-12 px-4 rounded-xl border border-hairline bg-surface text-text-primary focus:outline-none focus:ring-2 focus:ring-brand-navy"
        >
          <option value="">Select a time slot</option>
          {TIME_SLOTS.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
      </div>

      <button
        type="submit"
        disabled={!canSubmit}
        className="w-full min-h-12 rounded-xl bg-accent-primary text-white font-semibold hover:bg-accent-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text-primary"
      >
        Book Free Demo
      </button>
    </form>
  );
}

export default function BookDemoPage() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="mb-8">
        <h1 className="text-4xl sm:text-5xl font-extrabold font-heading text-text-primary tracking-tight">
          Book a free demo class
        </h1>
        <p className="text-text-secondary mt-3 max-w-2xl">
          Experience our teaching style. No commitment, just clarity.
        </p>
      </div>

      <div className="grid gap-10 lg:grid-cols-2">
        <div className="space-y-6">
          <div className="border-l-2 border-brand-navy pl-6">
            <h2 className="text-xl font-bold font-heading text-text-primary mb-3">What you get</h2>
            <ul className="space-y-3 text-text-primary">
              <li className="flex items-start gap-3">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent-primary shrink-0" />
                <span>One full class with our faculty</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent-primary shrink-0" />
                <span>Personalized study plan discussion</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent-primary shrink-0" />
                <span>Branch tour and facility overview</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent-primary shrink-0" />
                <span>No obligation to enroll</span>
              </li>
            </ul>
          </div>

          <div className="border-l-2 border-brand-navy pl-6">
            <h2 className="text-xl font-bold font-heading text-text-primary mb-3">What to bring</h2>
            <ul className="space-y-3 text-text-primary">
              <li className="flex items-start gap-3">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent-primary shrink-0" />
                <span>Your recent mark sheet or report card</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent-primary shrink-0" />
                <span>A notebook and pen</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent-primary shrink-0" />
                <span>A parent or guardian (for school students)</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="rounded-2xl border border-hairline bg-card p-6 sm:p-8">
          <Suspense fallback={<div className="text-text-secondary">Loading form…</div>}>
            <DemoForm />
          </Suspense>
        </div>
      </div>
    </section>
  );
}
