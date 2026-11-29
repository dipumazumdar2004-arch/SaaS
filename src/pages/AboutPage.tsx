import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageShell } from '../components/layout/PageShell';
import { SafeImage } from '../components/ui/SafeImage';
import { FinalCta } from '../components/sections/FinalCta';
import { HERO_MEDIA, SITE_BRAND, TEAM_MEMBERS } from '../data/siteContent';

const COMPANY_PRINCIPLES = [
  {
    index: '01',
    title: 'Clarity over busywork',
    description:
      'Software should reduce status meetings, not create more fields to maintain. Every screen focuses on active owners and clear next actions.',
  },
  {
    index: '02',
    title: 'Predictable accountability',
    description:
      'When stages, due dates, and sign-off rules are explicit, cross-functional teams resolve handoffs faster with less friction.',
  },
  {
    index: '03',
    title: 'Honest, maintainable systems',
    description:
      'We design tools that integrate cleanly with existing company workflows and export data cleanly whenever teams need it.',
  },
];

export function AboutPage() {
  return (
    <PageShell
      title="About Us – Kestrel Workflow Software"
      description="Learn about the Kestrel product philosophy, operating principles, and placeholder leadership profiles."
    >
      {/* Hero & Mission */}
      <section className="bg-white border-b border-slate-200 py-14 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
            <p className="text-sm font-medium text-blue-700">
              About {SITE_BRAND.name} · Sample Company Profile
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-900">
              Calm operational software for growing teams
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              We build structured workflow coordination tools for organizations that want reliable execution without heavyweight enterprise clutter.
            </p>
            <p className="text-sm text-slate-500 leading-relaxed">
              Placeholder notice: Company narrative, address, and leadership bios on this page are clearly marked sample content ready to be customized with your organization&apos;s real story.
            </p>
            <div className="pt-2">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap"
              >
                <span>Get in touch with our team</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 flex">
            <div className="w-full rounded-xl overflow-hidden border border-slate-200 bg-slate-100 aspect-video lg:aspect-auto">
              <SafeImage
                src={HERO_MEDIA.teamImage}
                alt={HERO_MEDIA.teamAlt}
                className="w-full h-full object-cover"
                fallbackLabel="Product and engineering team collaboration"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Operating Principles */}
      <section aria-labelledby="principles-heading" className="py-16 sm:py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="max-w-2xl space-y-2">
            <p className="text-sm font-medium text-blue-700">How We Build</p>
            <h2 id="principles-heading" className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Operating principles
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {COMPANY_PRINCIPLES.map((principle) => (
              <div
                key={principle.index}
                className="bg-white border border-slate-200 rounded-xl p-6 space-y-3"
              >
                <span className="text-xs font-mono font-semibold text-blue-700 tabular-nums">
                  {principle.index}
                </span>
                <h3 className="text-lg font-semibold text-slate-900">{principle.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{principle.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Placeholder Team Section */}
      <section aria-labelledby="team-heading" className="py-16 sm:py-20 bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="max-w-2xl space-y-2">
            <p className="text-sm font-medium text-blue-700">
              Leadership Team · Placeholder Profiles
            </p>
            <h2 id="team-heading" className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              People behind the workspace
            </h2>
            <p className="text-sm text-slate-500">
              Replace these sample team cards in src/data/siteContent.ts with your actual founders and team members.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TEAM_MEMBERS.map((member) => (
              <div
                key={member.id}
                className="bg-slate-50/70 border border-slate-200 rounded-xl overflow-hidden flex flex-col"
              >
                <div className="aspect-square bg-slate-100 border-b border-slate-200 overflow-hidden">
                  <SafeImage
                    src={member.avatarPath}
                    alt={`Portrait of ${member.name}`}
                    className="w-full h-full object-cover"
                    fallbackLabel={member.name}
                  />
                </div>
                <div className="p-6 space-y-2 flex-1">
                  <h3 className="text-lg font-semibold text-slate-900">{member.name}</h3>
                  <p className="text-xs font-medium text-blue-700">{member.role}</p>
                  <p className="text-sm text-slate-600 leading-relaxed pt-1">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="py-16 sm:py-20 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <FinalCta />
        </div>
      </div>
    </PageShell>
  );
}
