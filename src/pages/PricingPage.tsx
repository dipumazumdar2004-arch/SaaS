import { PageShell } from '../components/layout/PageShell';
import { PricingSection } from '../components/sections/PricingSection';
import { FaqAccordion } from '../components/sections/FaqAccordion';
import { FinalCta } from '../components/sections/FinalCta';
import { FAQS } from '../data/siteContent';

export function PricingPage() {
  const pricingFaqs = FAQS.filter(
    (item) => item.category === 'pricing' || item.category === 'general'
  );

  return (
    <PageShell
      title="Pricing – Kestrel Operational Workflow SaaS"
      description="Compare Kestrel Starter, Growth, and Enterprise sample plans with transparent limits and billing cadence options."
    >
      <div className="py-14 sm:py-20 bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
          <p className="text-sm font-medium text-blue-700">Plans &amp; Billing</p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 max-w-2xl">
            Simple, transparent plans for growing teams
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
            Select a plan below to preview how it carries directly into the demo Sign Up or Sales Inquiry flow.
          </p>
        </div>
      </div>

      <div className="py-16 sm:py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <PricingSection showComparison />
        </div>
      </div>

      <div className="py-16 sm:py-20 bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <FaqAccordion items={pricingFaqs} heading="Billing & plan questions" />
        </div>
      </div>

      <div className="py-16 sm:py-20 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <FinalCta
            title="Need a custom deployment or annual volume quote?"
            description="Submit an inquiry through our contact form to outline your team size and workflow requirements."
          />
        </div>
      </div>
    </PageShell>
  );
}
