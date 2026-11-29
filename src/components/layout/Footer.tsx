import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { SITE_BRAND } from '../../data/siteContent';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-slate-200 text-slate-600">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand & Placeholder Clarification */}
          <div className="space-y-3">
            <Link
              to="/"
              className="inline-block text-lg font-bold tracking-tight text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 rounded-sm"
            >
              {SITE_BRAND.name}
            </Link>
            <p className="text-sm leading-relaxed text-slate-600">
              {SITE_BRAND.tagline}
            </p>
            <p className="text-xs leading-relaxed text-slate-500">
              {SITE_BRAND.domainNote}
            </p>
          </div>

          {/* Product Navigation */}
          <div>
            <h2 className="text-sm font-semibold text-slate-900 mb-4">Product</h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-slate-900 transition-colors">
                  Overview
                </Link>
              </li>
              <li>
                <Link to="/features" className="hover:text-slate-900 transition-colors">
                  Features
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="hover:text-slate-900 transition-colors">
                  Pricing
                </Link>
              </li>
              <li>
                <Link to="/auth" className="hover:text-slate-900 transition-colors">
                  Demo Sign In &amp; Sign Up
                </Link>
              </li>
            </ul>
          </div>

          {/* Company Navigation */}
          <div>
            <h2 className="text-sm font-semibold text-slate-900 mb-4">Company</h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/about" className="hover:text-slate-900 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-slate-900 transition-colors">
                  Contact &amp; Demo Request
                </Link>
              </li>
              <li>
                <Link to="/#faq" className="hover:text-slate-900 transition-colors">
                  Frequently Asked Questions
                </Link>
              </li>
            </ul>
          </div>

          {/* Sample Contact Info */}
          <div>
            <h2 className="text-sm font-semibold text-slate-900 mb-4">Contact (Sample)</h2>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 mt-0.5 text-slate-400 shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${SITE_BRAND.contactEmail}`}
                  className="hover:text-slate-900 transition-colors break-all"
                >
                  {SITE_BRAND.contactEmail}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 mt-0.5 text-slate-400 shrink-0" aria-hidden="true" />
                <span className="tabular-nums">{SITE_BRAND.phone}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 mt-0.5 text-slate-400 shrink-0" aria-hidden="true" />
                <span>{SITE_BRAND.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <p>&copy; {currentYear} {SITE_BRAND.name} Software (Placeholder Company). All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span>Frontend SaaS Template</span>
            <span aria-hidden="true">·</span>
            <span>Interactive Demo Mode</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
