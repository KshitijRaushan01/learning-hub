// src/app/about/page.tsx
export default function About() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-8">
        <h2 className="text-4xl sm:text-5xl font-extrabold font-heading text-text-primary">
          About Learning HUB
        </h2>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-3xl bg-card border border-hairline p-6 sm:p-8 shadow-sm">
          <h3 className="text-2xl font-bold font-heading text-text-primary mb-3">Our Mission</h3>
          <p className="text-text-secondary leading-relaxed">
            To provide premium coaching that empowers students to achieve their academic and career
            aspirations through expert guidance, personalized attention, and proven teaching methods.
          </p>
        </div>
        <div className="rounded-3xl bg-card border border-hairline p-6 sm:p-8 shadow-sm">
          <h3 className="text-2xl font-bold font-heading text-text-primary mb-3">Why Choose Us</h3>
          <ul className="space-y-3 text-text-primary">
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-primary shrink-0" />
              <span className="text-base font-medium">Small batch sizes (1:12)</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-primary shrink-0" />
              <span className="text-base font-medium">Experienced faculty</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-primary shrink-0" />
              <span className="text-base font-medium">Comprehensive study material</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-primary shrink-0" />
              <span className="text-base font-medium">Proven results &amp; high pass rates</span>
            </li>
          </ul>
        </div>
        <div className="rounded-3xl bg-card border border-hairline p-6 sm:p-8 shadow-sm">
          <h3 className="text-2xl font-bold font-heading text-text-primary mb-3">Our Impact</h3>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-surface p-4">
              <p className="text-3xl font-bold font-heading text-text-primary">95%+</p>
              <p className="text-sm text-text-secondary">Pass Rate</p>
            </div>
            <div className="rounded-xl bg-surface p-4">
              <p className="text-3xl font-bold font-heading text-text-primary">12+</p>
              <p className="text-sm text-text-secondary">Years of Excellence</p>
            </div>
            <div className="rounded-xl bg-surface p-4">
              <p className="text-3xl font-bold font-heading text-text-primary">1:12</p>
              <p className="text-sm text-text-secondary">Max Batch</p>
            </div>
            <div className="rounded-xl bg-surface p-4">
              <p className="text-3xl font-bold font-heading text-text-primary">5000+</p>
              <p className="text-sm text-text-secondary">Students Coached</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
