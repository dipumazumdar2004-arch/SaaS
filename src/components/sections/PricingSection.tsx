import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Check, ChevronDown } from 'lucide-react';
import { PRICING_COMPARISON, PRICING_TIERS, PricingTier } from '../../data/siteContent';
import { useDemoApp } from '../../context/DemoAppContext';

interface PricingSectionProps {
  showComparison?: boolean;
}

export function PricingSection({ showComparison = false }: PricingSectionProps) {
  const { billingCycle, setBillingCycle, selectedPlan, setSelectedPlan } = useDemoApp();
  const [comparisonExpanded, setComparisonExpanded] = useState(showComparison);
  const navigate = useNavigate();

  const activeTier =
    PRICING_TIERS.find((t) => t.id === selectedPlan) ?? PRICING_TIERS[1];

  const handleProceedWithPlan = (tier: PricingTier) => {
    setSelectedPlan(tier.id);
    if (tier.id === 'enterprise') {
      navigate('/contact?topic=enterprise');
    } else {
      navigate('/auth?mode=signup');
    }
  };

  const activePrice =
    billingCycle === 'annual' ? activeTier.annualPrice : activeTier.monthlyPrice;

  return (
    <section aria-labelledby="pricing-heading" className="space-y-10">
      {/* Header & Billing Cadence Switch */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="max-w-2xl space-y-3">
          <p className="text-sm font-medium text-blue-700">Transparent Plans (Sample Pricing)</p>
          <h2
            id="pricing-heading"
            className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900"
          >
            Predictable pricing scaled to your team size
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            Every workspace starts with a 14-day demo evaluation. Replace these placeholder tiers with your finalized billing configuration.
          </p>
        </div>

        <div
          role="group"
          aria-label="Billing cadence"
          className="inline-flex items-center p-1 bg-slate-100 border border-slate-200 rounded-lg self-start md:self-auto shrink-0"
        >
          <button
            type="button"
            aria-pressed={billingCycle === 'monthly'}
            onClick={() => setBillingCycle('monthly')}
            className={`px-4 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              billingCycle === 'monthly'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Monthly
          </button>
          <button
            type="button"
            aria-pressed={billingCycle === 'annual'}
            onClick={() => setBillingCycle('annual')}
            className={`px-4 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              billingCycle === 'annual'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Annual (Save 20%)
          </button>
        </div>
      </div>

      {/* Pricing Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        {PRICING_TIERS.map((tier) => {
          const isSelected = selectedPlan === tier.id;
          const price = billingCycle === 'annual' ? tier.annualPrice : tier.monthlyPrice;

          return (
            <div
              key={tier.id}
              onClick={() => setSelectedPlan(tier.id)}
              className={`flex flex-col justify-between rounded-xl p-6 sm:p-8 bg-white transition-colors cursor-pointer ${
                isSelected
                  ? 'border-2 border-blue-700 ring-1 ring-blue-700/15'
                  : 'border border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="space-y-6">
                {/* Plan Title & Audience */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-xl font-bold text-slate-900">{tier.name}</h3>
                    {tier.highlighted ? (
                      <span className="text-xs font-semibold text-blue-700 whitespace-nowrap">
                        Recommended
                      </span>
                    ) : isSelected ? (
                      <span className="text-xs font-semibold text-slate-900 whitespace-nowrap">
                        Selected
                      </span>
                    ) : null}
                  </div>
                  <p className="text-xs font-medium text-slate-500">{tier.audience}</p>
                  <p className="text-sm text-slate-600 leading-relaxed lg:min-h-[2.75rem]">
                    {tier.description}
                  </p>
                </div>

                {/* Price Block — aligned height across all 3 columns */}
                <div className="pt-2 pb-5 border-b border-slate-200">
                  {price !== null ? (
                    <div className="flex items-baseline gap-1.5 min-h-[2.5rem]">
                      <span className="text-4xl font-bold leading-none text-slate-900 font-display tabular-nums">
                        ${price}
                      </span>
                      <span className="text-sm text-slate-500">/ workspace / mo</span>
                    </div>
                  ) : (
                    <div className="flex items-baseline min-h-[2.5rem]">
                      <span className="text-4xl font-bold leading-none text-slate-900">
                        Custom
                      </span>
                    </div>
                  )}
                  <p className="text-xs text-slate-500 mt-2 tabular-nums">
                    {price !== null
                      ? billingCycle === 'annual'
                        ? `$${price * 12} billed annually · Save $${(tier.monthlyPrice! - price) * 12}/yr`
                        : 'Billed monthly · Switch to annual to save 20%'
                      : 'Annual invoicing & custom contract terms'}
                  </p>
                </div>

                {/* 4 Concrete Plan Limits */}
                <dl className="grid grid-cols-2 gap-x-4 gap-y-3 pb-5 border-b border-slate-200 text-xs">
                  <div>
                    <dt className="text-slate-500">Seats</dt>
                    <dd className="font-semibold text-slate-900 mt-0.5 tabular-nums">
                      {tier.limits.seats}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">Workflows</dt>
                    <dd className="font-semibold text-slate-900 mt-0.5 tabular-nums">
                      {tier.limits.workflows}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">Audit History</dt>
                    <dd className="font-semibold text-slate-900 mt-0.5 tabular-nums">
                      {tier.limits.auditRetention}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">Support</dt>
                    <dd className="font-semibold text-slate-900 mt-0.5">
                      {tier.limits.support}
                    </dd>
                  </div>
                </dl>

                {/* Included Features List */}
                <ul className="space-y-3 text-sm text-slate-700">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <Check
                        className="w-4 h-4 text-blue-700 mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-8 mt-6">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleProceedWithPlan(tier);
                  }}
                  className={`w-full py-2.5 px-4 text-sm font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 ${
                    isSelected || tier.highlighted
                      ? 'bg-blue-700 text-white hover:bg-blue-800'
                      : 'bg-slate-900 text-white hover:bg-slate-800'
                  }`}
                >
                  {tier.ctaLabel}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Interactive Selection Summary Bar */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-0.5">
          <p className="text-xs font-medium text-slate-500">
            Selected Plan Summary · Click any plan card above to compare
          </p>
          <p className="text-sm sm:text-base font-semibold text-slate-900 tabular-nums">
            {activeTier.name} Plan ({billingCycle === 'annual' ? 'Annual' : 'Monthly'})
            {' · '}
            {activePrice !== null ? `$${activePrice}/mo` : 'Custom pricing'}
            {' · '}
            {activeTier.limits.seats}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          {!showComparison && (
            <button
              type="button"
              onClick={() => setComparisonExpanded((prev) => !prev)}
              aria-expanded={comparisonExpanded}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium text-slate-700 bg-slate-50 border border-slate-200 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>{comparisonExpanded ? 'Hide comparison' : 'Compare all limits'}</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-150 ${
                  comparisonExpanded ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
          )}
          <button
            type="button"
            onClick={() => handleProceedWithPlan(activeTier)}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>Continue with {activeTier.name}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Detailed 4-Column Feature & Limit Comparison Matrix */}
      {comparisonExpanded && (
        <div className="pt-2 space-y-4">
          <h3 className="text-xl font-bold text-slate-900">
            Plan Limits &amp; Capability Comparison
          </h3>
          <div className="bg-white border border-slate-200 rounded-xl overflow-x-auto">
            <table className="w-full min-w-[640px] text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                  <th scope="col" className="py-3.5 px-5 w-2/5">
                    Capability
                  </th>
                  <th scope="col" className="py-3.5 px-5 w-1/5 whitespace-nowrap">
                    Starter
                  </th>
                  <th scope="col" className="py-3.5 px-5 w-1/5 text-blue-700 whitespace-nowrap">
                    Growth
                  </th>
                  <th scope="col" className="py-3.5 px-5 w-1/5 whitespace-nowrap">
                    Enterprise
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {PRICING_COMPARISON.map((row) => (
                  <tr key={row.capability} className="hover:bg-slate-50/70">
                    <th scope="row" className="py-3.5 px-5 font-medium text-slate-900">
                      {row.capability}
                    </th>
                    <td className="py-3.5 px-5 text-slate-600 tabular-nums whitespace-nowrap">
                      {row.starter}
                    </td>
                    <td className="py-3.5 px-5 text-slate-900 font-medium tabular-nums whitespace-nowrap">
                      {row.growth}
                    </td>
                    <td className="py-3.5 px-5 text-slate-600 tabular-nums whitespace-nowrap">
                      {row.enterprise}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  );
}
