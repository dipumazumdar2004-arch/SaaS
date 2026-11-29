import { Link } from 'react-router-dom';
import { PageShell } from '../components/layout/PageShell';

export function NotFoundPage() {
  return (
    <PageShell
      title="Page Not Found – Kestrel"
      description="The requested page could not be found."
    >
      <section className="py-24 px-4 sm:px-6">
        <div className="max-w-xl mx-auto text-center space-y-5">
          <p className="text-sm font-mono font-semibold text-blue-700">404</p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            Page not found
          </h1>
          <p className="text-base text-slate-600">
            The route you entered does not exist. Return to the homepage or explore features and pricing.
          </p>
          <div className="pt-2 flex items-center justify-center gap-3">
            <Link
              to="/"
              className="px-5 py-2.5 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors"
            >
              Back to homepage
            </Link>
            <Link
              to="/contact"
              className="px-5 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors"
            >
              Contact us
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
