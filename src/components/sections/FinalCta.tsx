import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface FinalCtaProps {
  title?: string;
  description?: string;
}

export function FinalCta({
  title = 'Bring structure to your recurring workflows',
  description = 'Explore the interactive sign-up demo or reach out through our contact form to discuss your team requirements.',
}: FinalCtaProps) {
  return (
    <section aria-label="Call to action" className="bg-slate-900 text-white rounded-2xl p-8 sm:p-12 lg:p-14">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div className="max-w-2xl space-y-3">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            {title}
          </h2>
          <p className="text-base text-slate-300 leading-relaxed">
            {description}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
          <Link
            to="/auth?mode=signup"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-slate-900 bg-white hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
          >
            <span>Start demo account</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center px-5 py-3 text-sm font-medium text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Request a demo
          </Link>
        </div>
      </div>
    </section>
  );
}
