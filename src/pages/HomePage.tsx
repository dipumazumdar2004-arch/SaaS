import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  Check,
  Clock,
  GitBranch,
  Layers,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { PageShell } from '../components/layout/PageShell';
import { SafeImage } from '../components/ui/SafeImage';
import { InteractiveProductPreview } from '../components/sections/InteractiveProductPreview';
import { PricingSection } from '../components/sections/PricingSection';
import { FaqAccordion } from '../components/sections/FaqAccordion';
import { FinalCta } from '../components/sections/FinalCta';
import {
  CORE_PROBLEMS_SOLVED,
  FAQS,
  FEATURES_LIST,
  FeatureItem,
  HERO_MEDIA,
  HOW_IT_WORKS_STEPS,
  PLACEHOLDER_TESTIMONIALS,
  USE_CASES,
} from '../data/siteContent';

function FeatureIcon({ name }: { name: FeatureItem['iconName'] }) {
  const iconClass = 'w-5 h-5 text-blue-700';
  switch (name) {
    case 'workflow':
      return <GitBranch className={iconClass} aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className={iconClass} aria-hidden="true" />;
    case 'layers':
      return <Layers className={iconClass} aria-hidden="true" />;
    case 'clock':
      return <Clock className={iconClass} aria-hidden="true" />;
    case 'users':
      return <Users className={iconClass} aria-hidden="true" />;
    case 'barChart':
      return <BarChart3 className={iconClass} aria-hidden="true" />;
  }
}

export function HomePage() {
  const [selectedUseCaseId, setSelectedUseCaseId] = useState(USE_CASES[0].id);
  const activeUseCase =
    USE_CASES.find((item) => item.id === selectedUseCaseId) ?? USE_CASES[0];

  return (
    <PageShell
      title="Kestrel – Workflow Coordination & Operations SaaS"
      description="Coordinate cross-team workflows, standardize approvals, and track operational delivery in one structured SaaS workspace with Kestrel."
    >
      {/* 1. Hero Section */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <p className="text-sm font-medium text-blue-700">
                Operational Workflow Platform · Frontend SaaS Demo
              </p>
              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 leading-[1.1]">
                Structured workflows for teams that ship on schedule
              </h1>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                Kestrel helps operations, engineering, and delivery teams map repeatable processes, route approvals to the right owners, and spot bottlenecks before deadlines slip.
              </p>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                <Link
                  to="/auth?mode=signup"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
                >
                  <span>Start demo workspace</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center px-5 py-3 text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 hover:text-slate-900 rounded-lg transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
                >
                  Book a walkthrough
                </Link>
              </div>
              <p className="text-xs text-slate-500 pt-1">
                Placeholder SaaS company showcase · Interactive client-side demo
              </p>
            </div>

            <div className="lg:col-span-6 flex">
              <div className="w-full rounded-xl overflow-hidden border border-slate-200 bg-slate-100 aspect-video lg:aspect-auto">
                <SafeImage
                  src={HERO_MEDIA.workspaceImage}
                  alt={HERO_MEDIA.workspaceAlt}
                  className="w-full h-full object-cover"
                  fallbackLabel="Kestrel operations studio workspace"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Product Introduction & Problems Solved */}
      <section aria-labelledby="intro-heading" className="py-16 sm:py-20 border-b border-slate-200 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="max-w-2xl space-y-3">
            <p className="text-sm font-medium text-blue-700">Why Kestrel</p>
            <h2 id="intro-heading" className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Replace scattered handoffs with a single source of operational truth
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              When recurring launches, vendor reviews, or client onboardings live across disconnected documents and chat threads, accountability blurs. Kestrel brings clear stage ownership to every run.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CORE_PROBLEMS_SOLVED.map((item, idx) => (
              <div
                key={item.id}
                className="bg-white border border-slate-200 rounded-xl p-6 space-y-3"
              >
                <span className="text-xs font-mono font-semibold text-blue-700 tabular-nums">
                  0{idx + 1}
                </span>
                <h3 className="text-lg font-semibold text-slate-900 leading-snug">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Asymmetric Bento Features Section */}
      <section aria-labelledby="features-heading" className="py-16 sm:py-20 bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-3">
              <p className="text-sm font-medium text-blue-700">Core Capabilities</p>
              <h2 id="features-heading" className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
                Designed for clarity across every stage
              </h2>
            </div>
            <Link
              to="/features"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-700 hover:text-blue-800 whitespace-nowrap shrink-0"
            >
              <span>Explore all features</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FEATURES_LIST.map((feature) => (
              <div
                key={feature.id}
                className={`bg-slate-50/60 border border-slate-200 rounded-xl p-6 sm:p-7 flex flex-col justify-between gap-6 ${
                  feature.span === 'wide' ? 'md:col-span-2' : 'md:col-span-1'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-lg bg-white border border-slate-200 flex items-center justify-center">
                      <FeatureIcon name={feature.iconName} />
                    </div>
                    <span className="text-xs font-mono text-slate-400 tabular-nums">
                      {feature.index}
                    </span>
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-lg font-semibold text-slate-900">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {feature.summary}
                    </p>
                  </div>
                </div>
                <p className="text-xs font-medium text-slate-700 pt-4 border-t border-slate-200">
                  Outcome: {feature.outcome}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Interactive Product Preview / Dashboard Mockup */}
      <section aria-labelledby="preview-heading" className="py-16 sm:py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="max-w-2xl space-y-3">
            <p className="text-sm font-medium text-blue-700">Live Interface Preview</p>
            <h2 id="preview-heading" className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Try the coordination queue right here
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Filter active workflows by department, switch to the approval queue to sign off pending items, or add a sample run to see how the workspace responds.
            </p>
          </div>

          <InteractiveProductPreview />
        </div>
      </section>

      {/* 5. How It Works (3 Simple Steps) */}
      <section aria-labelledby="how-heading" className="py-16 sm:py-20 bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="max-w-2xl space-y-3">
            <p className="text-sm font-medium text-blue-700">How It Works</p>
            <h2 id="how-heading" className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              From manual checklist to repeatable execution in three steps
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {HOW_IT_WORKS_STEPS.map((step) => (
              <div
                key={step.step}
                className="border-t-2 border-slate-900 pt-5 space-y-3"
              >
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span className="font-mono font-semibold text-blue-700 tabular-nums">
                    Step {step.step}
                  </span>
                  <span>{step.detail}</span>
                </div>
                <h3 className="text-lg font-semibold text-slate-900">{step.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Benefits & Interactive Role Use Cases */}
      <section aria-labelledby="use-cases-heading" className="py-16 sm:py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <p className="text-sm font-medium text-blue-700">Benefits &amp; Use Cases</p>
              <h2 id="use-cases-heading" className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
                Built around the way real teams coordinate
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Select team use case"
              className="inline-flex flex-wrap items-center p-1 bg-white border border-slate-200 rounded-lg gap-1"
            >
              {USE_CASES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selectedUseCaseId === item.id}
                  onClick={() => setSelectedUseCaseId(item.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selectedUseCaseId === item.id
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  {item.audience}
                </button>
              ))}
            </div>
          </div>

          <div
            role="tabpanel"
            className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8"
          >
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-medium text-blue-700">{activeUseCase.audience}</p>
              <h3 className="text-2xl font-bold text-slate-900">{activeUseCase.headline}</h3>
              <div className="space-y-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                <p>
                  <strong className="font-semibold text-slate-900">Common friction: </strong>
                  {activeUseCase.problem}
                </p>
                <p>
                  <strong className="font-semibold text-slate-900">With Kestrel: </strong>
                  {activeUseCase.solution}
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-lg p-5 sm:p-6 space-y-4">
              <h4 className="text-sm font-semibold text-slate-900">
                Included workflow deliverables
              </h4>
              <ul className="space-y-3 text-sm text-slate-700">
                {activeUseCase.deliverables.map((d) => (
                  <li key={d} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-blue-700 mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Customer Testimonials (Clearly Identified Placeholder Content) */}
      <section aria-labelledby="testimonials-heading" className="py-16 sm:py-20 bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="max-w-2xl space-y-3">
            <p className="text-sm font-medium text-blue-700">
              Sample Placeholder Testimonials · Replace with Verified Customer Stories
            </p>
            <h2 id="testimonials-heading" className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              How operations leaders describe structured workflows
            </h2>
            <p className="text-sm text-slate-500">
              Note: The quotes and organizations below are clearly marked placeholder examples ready to be swapped with real customer feedback.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PLACEHOLDER_TESTIMONIALS.map((item) => (
              <figure
                key={item.id}
                className="bg-slate-50/70 border border-slate-200 rounded-xl p-6 flex flex-col justify-between gap-6"
              >
                <blockquote className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
                <figcaption className="flex items-center gap-3.5 pt-4 border-t border-slate-200">
                  <SafeImage
                    src={item.avatarPath}
                    alt={`Portrait of ${item.name}`}
                    className="w-11 h-11 rounded-full object-cover border border-slate-200 shrink-0"
                    fallbackLabel={item.name}
                  />
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-slate-900 truncate">
                      {item.name}
                    </div>
                    <div className="text-xs text-slate-500 truncate">
                      {item.role} · {item.company}
                    </div>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Pricing Section */}
      <div className="py-16 sm:py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <PricingSection />
        </div>
      </div>

      {/* 9. FAQ Section */}
      <div className="py-16 sm:py-20 bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <FaqAccordion items={FAQS} />
        </div>
      </div>

      {/* 10. Final Call to Action */}
      <div className="py-16 sm:py-20 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <FinalCta />
        </div>
      </div>
    </PageShell>
  );
}
