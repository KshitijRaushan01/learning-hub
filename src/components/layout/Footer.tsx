// src/components/layout/Footer.tsx
import Link from 'next/link';
import { MapPin, Phone, Mail } from 'lucide-react';

export default function Footer({
  brandName = 'Learning HUB',
  phoneNumber = '+91 98765 43210',
  address = 'Learning HUB, Main Road, Your City',
  googleMapsLink = 'https://maps.google.com',
}: {
  brandName?: string;
  phoneNumber?: string;
  address?: string;
  googleMapsLink?: string;
}) {
  const telHref = `tel:${phoneNumber.replace(/\s+/g, '')}`;
  return (
    <footer className="bg-card border-t border-hairline mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid gap-10 md:grid-cols-4">
        <div>
          <p className="text-xl font-bold font-heading text-text-primary">{brandName}</p>
          <p className="text-sm text-text-secondary mt-2 leading-relaxed">
            Premium coaching for 10th Boards, +2 Boards, Banking, NEET, and JEE preparation.
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold text-text-primary mb-3">Quick Links</p>
          <ul className="space-y-2 text-sm text-text-secondary">
            <li><Link href="/courses" className="hover:text-text-primary transition-colors">Courses</Link></li>
            <li><Link href="/results" className="hover:text-text-primary transition-colors">Results</Link></li>
            <li><Link href="/faculty" className="hover:text-text-primary transition-colors">Faculty</Link></li>
            <li><Link href="/about" className="hover:text-text-primary transition-colors">About</Link></li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold text-text-primary mb-3">Contact</p>
          <ul className="space-y-2 text-sm text-text-secondary">
            <li className="flex items-center gap-2">
              <Phone className="w-4 h-4" aria-hidden="true" />
              <a href={telHref} className="hover:text-text-primary transition-colors">{phoneNumber}</a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="w-4 h-4" aria-hidden="true" />
              <a href="mailto:hello@learninghub.example.com" className="hover:text-text-primary transition-colors">
                hello@learninghub.example.com
              </a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
              <span>{address}</span>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold text-text-primary mb-3">Visit Us</p>
          <a
            href={googleMapsLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center min-h-11 px-5 rounded-full bg-surface text-text-primary font-semibold border border-hairline hover:bg-card transition-colors"
          >
            Get Directions
          </a>
        </div>
      </div>

      <div className="border-t border-hairline">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-text-secondary">
          <p>© 2026 {brandName}. All rights reserved.</p>
          <p>
            Manage content at{' '}
            <Link href="/studio" className="hover:text-text-primary transition-colors">
              /studio
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
