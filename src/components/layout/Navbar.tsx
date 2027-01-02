'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, Phone } from 'lucide-react';

const NAV_LINKS = [
  { href: '/courses', label: 'Courses' },
  { href: '/results', label: 'Results' },
  { href: '/faculty', label: 'Faculty' },
  { href: '/branches', label: 'Branches' },
  { href: '/about', label: 'About' },
];

export default function Navbar({ brandName = 'Learning HUB', phoneNumber = '+91 612 400 1122' }: { brandName?: string; phoneNumber?: string }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const telHref = `tel:${phoneNumber.replace(/\s+/g, '')}`;

  return (
    <header className="sticky top-0 z-50 bg-surface border-b border-hairline">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2" aria-label={`${brandName} home`}>
            <span className="text-xl font-bold font-heading tracking-tight text-text-primary">
              {brandName}
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-6" aria-label="Main navigation">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-text-secondary hover:text-text-primary transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <a
              href={telHref}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-text-secondary hover:text-text-primary transition-colors"
              aria-label="Call us"
            >
              <Phone className="w-4 h-4" />
              <span>Call Us</span>
            </a>
            <Link
              href="/book-demo"
              className="inline-flex items-center justify-center min-h-11 min-w-11 px-5 rounded-full bg-accent-primary text-white text-sm font-semibold hover:bg-accent-primary/90 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text-primary"
            >
              Book Free Demo
            </Link>
          </div>

          <button
            type="button"
            className="md:hidden inline-flex items-center justify-center min-h-11 min-w-11 rounded-full text-text-primary hover:bg-white/60 transition-colors"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div id="mobile-menu" className="md:hidden border-t border-hairline bg-card">
          <nav className="max-w-7xl mx-auto px-4 py-3 flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="px-3 py-3 rounded-xl text-base font-medium text-text-primary hover:bg-surface transition-colors min-h-11"
              >
                {link.label}
              </Link>
            ))}
            <a
              href={telHref}
              className="px-3 py-3 rounded-xl text-base font-medium text-text-primary hover:bg-surface transition-colors min-h-11"
            >
              Call Us
            </a>
            <Link
              href="/book-demo"
              onClick={() => setIsMenuOpen(false)}
              className="mt-1 px-3 py-3 rounded-xl bg-accent-primary text-white text-base font-semibold text-center min-h-11"
            >
              Book Free Demo
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
