// src/components/demo/DemoBookingWidget.tsx
'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, ArrowRight, MessageCircle } from 'lucide-react';

const COURSES = ['10th', '+2', 'Banking', 'NEET', 'JEE'];
const TIMINGS = ['Morning (7–9 AM)', 'Afternoon (12–2 PM)', 'Evening (4–6 PM)', 'Weekend'];

export default function DemoBookingWidget() {
  const [step, setStep] = useState(1);
  const [course, setCourse] = useState<string>('');
  const [timing, setTiming] = useState<string>('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const canNext1 = !!course;
  const canNext2 = !!timing;
  const canSubmit = name.trim().length >= 2 && phone.trim().length >= 10;

  const handleSubmit = () => {
    const msg = encodeURIComponent(
      `Hi, I'd like to book a free demo class.\n\nName: ${name}\nCourse: ${course}\nPreferred timing: ${timing}\nPhone: ${phone}`
    );
    window.open(`https://wa.me/919876543210?text=${msg}`, '_blank');
    setSubmitted(true);
  };

  return (
    <section id="book-demo" className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="rounded-3xl bg-card border border-hairline shadow-sm p-6 sm:p-8">
        <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-text-primary">
          Quick Demo &amp; Guidance Finder
        </h2>
        <p className="text-text-secondary mt-2">
          Book a free demo class in 3 quick steps.
        </p>

        <div className="mt-6 flex items-center gap-2" aria-label="Progress">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`h-1.5 flex-1 rounded-full transition-colors ${
                s <= step ? 'bg-brand-navy' : 'bg-surface'
              }`}
            />
          ))}
        </div>

        <AnimatePresence mode="wait">
          {!submitted ? (
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 8, filter: 'blur(4px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -8, filter: 'blur(4px)' }}
              transition={{ type: 'spring', duration: 0.4, bounce: 0 }}
              className="mt-6"
            >
              {step === 1 && (
                <>
                  <p className="font-semibold text-text-primary mb-3">Step 1: Select your course</p>
                  <div className="flex flex-wrap gap-2">
                    {COURSES.map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => setCourse(c)}
                        className={`px-4 py-2.5 rounded-full text-sm font-semibold min-h-11 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text-primary ${
                          course === c
                            ? 'bg-brand-navy text-white'
                            : 'bg-surface text-text-primary border border-hairline hover:bg-card'
                        }`}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                  <div className="mt-6 flex justify-end">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      disabled={!canNext1}
                      className="inline-flex items-center gap-2 min-h-12 px-6 rounded-full bg-accent-primary text-white font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-accent-primary/90 transition-colors"
                    >
                      Next <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </>
              )}

              {step === 2 && (
                <>
                  <p className="font-semibold text-text-primary mb-3">Step 2: Preferred batch timing</p>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {TIMINGS.map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setTiming(t)}
                        className={`px-4 py-3 rounded-2xl text-sm font-semibold min-h-11 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text-primary ${
                          timing === t
                            ? 'bg-brand-navy text-white'
                            : 'bg-surface text-text-primary border border-hairline hover:bg-card'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                  <div className="mt-6 flex justify-between">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="min-h-12 px-5 rounded-full text-text-primary font-semibold hover:bg-surface transition-colors"
                    >
                      Back
                    </button>
                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      disabled={!canNext2}
                      className="inline-flex items-center gap-2 min-h-12 px-6 rounded-full bg-accent-primary text-white font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-accent-primary/90 transition-colors"
                    >
                      Next <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </>
              )}

              {step === 3 && (
                <>
                  <p className="font-semibold text-text-primary mb-3">Step 3: Your details</p>
                  <div className="space-y-4">
                    <label className="block">
                      <span className="text-sm font-medium text-text-primary">Name</span>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your full name"
                        className="mt-1.5 w-full min-h-12 px-4 rounded-2xl border border-hairline bg-surface text-text-primary placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-brand-navy"
                      />
                    </label>
                    <label className="block">
                      <span className="text-sm font-medium text-text-primary">WhatsApp Number</span>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className="mt-1.5 w-full min-h-12 px-4 rounded-2xl border border-hairline bg-surface text-text-primary placeholder:text-text-secondary focus:outline-none focus:ring-2 focus:ring-brand-navy"
                      />
                    </label>
                  </div>
                  <div className="mt-6 flex justify-between">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="min-h-12 px-5 rounded-full text-text-primary font-semibold hover:bg-surface transition-colors"
                    >
                      Back
                    </button>
                    <button
                      type="button"
                      onClick={handleSubmit}
                      disabled={!canSubmit}
                      className="inline-flex items-center gap-2 min-h-12 px-6 rounded-full bg-accent-primary text-white font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-accent-primary/90 transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      Confirm on WhatsApp
                    </button>
                  </div>
                </>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mt-6 text-center py-8"
            >
              <CheckCircle2 className="w-12 h-12 text-brand-emerald mx-auto" aria-hidden="true" />
              <h3 className="text-xl font-bold font-heading text-text-primary mt-3">
                Demo request sent!
              </h3>
              <p className="text-text-secondary mt-2">
                We&apos;ll confirm your free demo class on WhatsApp shortly.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setStep(1);
                  setCourse('');
                  setTiming('');
                  setName('');
                  setPhone('');
                }}
                className="mt-4 min-h-11 px-5 rounded-full text-brand-navy font-semibold hover:bg-surface transition-colors"
              >
                Book another
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
