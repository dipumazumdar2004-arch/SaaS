import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  Check,
  Clock,
  GitBranch,
  Layers,
  Lock,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { PageShell } from '../components/layout/PageShell';
import { InteractiveProductPreview } from '../components/sections/InteractiveProductPreview';
import { FinalCta } from '../components/sections/FinalCta';
import { FEATURES_LIST, FeatureItem, USE_CASES } from '../data/siteContent';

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

const ARCHITECTURE_CONTROLS = [
  {
    title: 'Role-Based Access Controls',
    description:
      'Restrict who can create templates, approve sensitive stages, or export operational logs by team role.',
  },
  {
    title: 'Structured Validation Rules',
    description:
      'Prevent incomplete handoffs by requiring links, owner assignments, or sign-off notes before a stage advances.',
  },
  {
    title: 'Configurable Webhook Connectors',
    description:
      'Planned integration hooks for issue trackers, cloud storage, and identity providers once connected to your backend.',
  },
];

export function FeaturesPage() {
  const [selectedCapability, setSelectedCapability] = useState<string>('all');

  const visibleFeatures =
    selectedCapability === 'all'
      ? FEATURES_LIST
      : FEATURES_LIST.filter((f) => f.id === selectedCapability);

  return (
    <PageShell
      title="Features – Kestrel Workflow Coordination SaaS"
      description="Explore Kestrel capabilities including visual workflow templates, role-based approval gates, intake validation, and cycle reporting."
    >
      {/* Page Hero */}
      <section className="bg-white border-b border-slate-200 py-14 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
          <p className="text-sm font-medium text-blue-700">Platform Capabilities</p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 max-w-3xl">
            Every tool required to standardize team execution
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
            From intake forms to final sign-off, Kestrel keeps every recurring process predictable, auditable, and easy to follow across departments.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              to="/auth?mode=signup"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap"
            >
              <span>Try demo workspace</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              to="/pricing"
              className="inline-flex items-center px-5 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap"
            >
              View plan limits
            </Link>
          </div>
        </div>
      </section>

      {/* Capability Filter & Grid */}
      <section aria-labelledby="feature-catalog-heading" className="py-16 sm:py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <h2 id="feature-catalog-heading" className="text-2xl sm:text-3xl font-bold text-slate-900">
              Core Feature Modules
            </h2>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setSelectedCapability('all')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
                  selectedCapability === 'all'
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-600 border-slate-200 hover:text-slate-900'
                }`}
              >
                All Modules ({FEATURES_LIST.length})
              </button>
              {FEATURES_LIST.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setSelectedCapability(f.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
                    selectedCapability === f.id
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-600 border-slate-200 hover:text-slate-900'
                  }`}
                >
                  {f.index}. {f.title.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleFeatures.map((feature) => (
              <article
                key={feature.id}
                className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-center">
                      <FeatureIcon name={feature.iconName} />
                    </div>
                    <span className="text-xs font-mono text-slate-400 tabular-nums">
                      {feature.index}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900">{feature.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{feature.summary}</p>
                </div>
                <p className="text-xs font-medium text-slate-700 pt-4 border-t border-slate-200">
                  {feature.outcome}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Live Interactive Workspace */}
      <section aria-labelledby="features-preview-heading" className="py-16 sm:py-20 bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="max-w-2xl space-y-2">
            <p className="text-sm font-medium text-blue-700">Interactive Workspace</p>
            <h2 id="features-preview-heading" className="text-2xl sm:text-3xl font-bold text-slate-900">
              Inspect live stage routing and approval actions
            </h2>
          </div>
          <InteractiveProductPreview />
        </div>
      </section>

      {/* Role Workflows & Governance */}
      <section aria-labelledby="governance-heading" className="py-16 sm:py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
          <div className="max-w-2xl space-y-2">
            <p className="text-sm font-medium text-blue-700">Department Playbooks &amp; Controls</p>
            <h2 id="governance-heading" className="text-2xl sm:text-3xl font-bold text-slate-900">
              Tailored workflows with built-in governance
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {USE_CASES.map((uc) => (
              <div
                key={uc.id}
                className="bg-white border border-slate-200 rounded-xl p-6 space-y-4"
              >
                <p className="text-xs font-medium text-blue-700">{uc.audience}</p>
                <h3 className="text-lg font-semibold text-slate-900">{uc.headline}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{uc.solution}</p>
                <ul className="space-y-2 pt-3 border-t border-slate-200 text-sm text-slate-700">
                  {uc.deliverables.map((d) => (
                    <li key={d} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-blue-700 mt-0.5 shrink-0" aria-hidden="true" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 grid grid-cols-1 md:grid-cols-3 gap-8">
            {ARCHITECTURE_CONTROLS.map((ctrl) => (
              <div key={ctrl.title} className="space-y-2">
                <div className="flex items-center gap-2 text-slate-900 font-semibold text-base">
                  <Lock className="w-4 h-4 text-blue-700 shrink-0" aria-hidden="true" />
                  <h3>{ctrl.title}</h3>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">{ctrl.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="py-16 sm:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <FinalCta />
        </div>
      </div>
    </PageShell>
  );
}
