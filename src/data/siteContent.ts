export interface NavItem {
  label: string;
  to: string;
}

export interface FeatureItem {
  id: string;
  index: string;
  title: string;
  summary: string;
  outcome: string;
  iconName: 'workflow' | 'shield' | 'layers' | 'clock' | 'users' | 'barChart';
  span?: 'wide' | 'standard';
}

export interface HowItWorksStep {
  step: string;
  title: string;
  description: string;
  detail: string;
}

export interface UseCaseItem {
  id: string;
  audience: string;
  headline: string;
  problem: string;
  solution: string;
  deliverables: string[];
}

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  role: string;
  company: string;
  avatarPath: string;
  isPlaceholder: boolean;
}

export interface PricingTier {
  id: 'starter' | 'growth' | 'enterprise';
  name: string;
  audience: string;
  description: string;
  monthlyPrice: number | null;
  annualPrice: number | null;
  ctaLabel: string;
  highlighted?: boolean;
  limits: {
    seats: string;
    workflows: string;
    auditRetention: string;
    support: string;
  };
  features: string[];
}

export interface ComparisonRow {
  capability: string;
  starter: string;
  growth: string;
  enterprise: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: 'general' | 'pricing' | 'security';
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  avatarPath: string;
}

export interface WorkflowRow {
  id: string;
  title: string;
  owner: string;
  department: 'Operations' | 'Engineering' | 'Delivery';
  status: 'Active' | 'Needs Review' | 'Completed';
  dueDate: string;
  completionRate: number;
}

export const SITE_BRAND = {
  name: 'Kestrel',
  tagline: 'Structured workflow coordination for modern operations teams.',
  domainNote: 'Placeholder SaaS template — replace brand, copy, and contacts with your company details.',
  contactEmail: 'hello@kestrel-example.com',
  supportEmail: 'support@kestrel-example.com',
  phone: '+1 (555) 014-8920',
  address: '420 Market Street, Suite 600, San Francisco, CA (Sample Address)',
  officeHours: 'Monday – Friday, 9:00 AM – 6:00 PM PT',
};

const ASSET_BASE = import.meta.env.BASE_URL;

export const HERO_MEDIA = {
  workspaceImage: `${ASSET_BASE}src/assets/images/hero_saas_workspace_1795970420265.jpg`,
  workspaceAlt: 'Modern software operations team working in a sunlit minimalist glass studio',
  teamImage: `${ASSET_BASE}src/assets/images/about_team_collaboration_1795970420833.jpg`,
  teamAlt: 'Product designers and engineers reviewing workflow wireframes around a wooden table',
};

export const NAV_ITEMS: NavItem[] = [
  { label: 'Features', to: '/features' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export const CORE_PROBLEMS_SOLVED = [
  {
    id: 'handoffs',
    title: 'Replace fragmented spreadsheet handoffs',
    description:
      'Keep intake requests, stage owners, and sign-offs in one system instead of chasing scattered email threads and chat messages.',
  },
  {
    id: 'visibility',
    title: 'Spot blocked approvals before deadlines slip',
    description:
      'Surface stalled review steps by owner and department so leads can reassign capacity early without manual status meetings.',
  },
  {
    id: 'consistency',
    title: 'Standardize repeatable client and internal runs',
    description:
      'Turn proven checklists into versioned templates with required fields, ensuring every launch or onboarding follows the same bar.',
  },
];

export const FEATURES_LIST: FeatureItem[] = [
  {
    id: 'structured-workflows',
    index: '01',
    title: 'Visual Workflow Templates',
    summary:
      'Define multi-stage processes with explicit stage owners, conditional routing rules, and required completion criteria.',
    outcome: 'Eliminates skipped checklist steps across recurring team handoffs.',
    iconName: 'workflow',
    span: 'wide',
  },
  {
    id: 'approval-gates',
    index: '02',
    title: 'Role-Based Approval Gates',
    summary:
      'Assign sign-off authority by team role so sensitive releases, vendor reviews, or budget changes wait for verified approval.',
    outcome: 'Maintains a timestamped record of every approval decision.',
    iconName: 'shield',
    span: 'standard',
  },
  {
    id: 'unified-intake',
    index: '03',
    title: 'Structured Request Intake',
    summary:
      'Collect clean inputs upfront with custom field validation, automatically routing new requests into the right queue.',
    outcome: 'Cuts back-and-forth clarification messages at the start of a project.',
    iconName: 'layers',
    span: 'standard',
  },
  {
    id: 'sla-tracking',
    index: '04',
    title: 'Timeline & Escalation Rules',
    summary:
      'Set target turnaround windows per stage and notify backup reviewers automatically when an item stays idle too long.',
    outcome: 'Keeps operational commitments predictable as volume grows.',
    iconName: 'clock',
    span: 'wide',
  },
  {
    id: 'workload-balance',
    index: '05',
    title: 'Cross-Team Capacity Views',
    summary:
      'Inspect open assignments across operations, engineering, and delivery teams from one clean tabular overview.',
    outcome: 'Prevents bottlenecks on individual team leads.',
    iconName: 'users',
    span: 'standard',
  },
  {
    id: 'exportable-reporting',
    index: '06',
    title: 'Exportable Audit & Cycle Reports',
    summary:
      'Filter historical workflow runs by date range, department, or status and export clean CSV summaries for stakeholder reviews.',
    outcome: 'Turns operational history into clear, shareable weekly briefings.',
    iconName: 'barChart',
    span: 'standard',
  },
];

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    step: '01',
    title: 'Map your repeatable workflow',
    description:
      'Start from a blank canvas or import an existing checklist. Define each stage, owner role, and required inputs.',
    detail: 'Structured stages & field validation',
  },
  {
    step: '02',
    title: 'Route tasks and approvals automatically',
    description:
      'When a request enters the queue, Kestrel assigns the next step, notifies the active owner, and logs every handoff.',
    detail: 'Clear ownership at every step',
  },
  {
    step: '03',
    title: 'Review delivery progress in real time',
    description:
      'Track completion rates, resolve items awaiting review, and archive finished runs with a full history trail.',
    detail: 'Audit-ready timeline & CSV exports',
  },
];

export const USE_CASES: UseCaseItem[] = [
  {
    id: 'operations',
    audience: 'Operations Teams',
    headline: 'Vendor onboarding & quarterly readiness',
    problem:
      'Procurement, legal, and finance reviews often stall in separate inboxes with no shared visibility into what is blocking launch.',
    solution:
      'Run every vendor or compliance review through a single tracked sequence with parallel review steps and automatic reminders.',
    deliverables: [
      'Required document checklists before submission',
      'Parallel legal and security sign-off gates',
      'Timestamped decision history for internal reviews',
    ],
  },
  {
    id: 'engineering',
    audience: 'Engineering & Product Leads',
    headline: 'Release checklists & incident follow-ups',
    problem:
      'Launch readiness spans QA sign-off, documentation updates, and support handoff—easy to miss under tight release schedules.',
    solution:
      'Trigger a standardized release template for every milestone so engineering, product, and support stay aligned before shipping.',
    deliverables: [
      'Pre-release verification steps per environment',
      'Clear rollback owner assignment',
      'Post-release retrospective action tracking',
    ],
  },
  {
    id: 'delivery',
    audience: 'Customer Delivery & Onboarding',
    headline: 'Repeatable client implementation',
    problem:
      'Inconsistent onboarding checklists create uneven client experiences and make it hard to forecast team bandwidth.',
    solution:
      'Launch a predictable client workspace from a verified template as soon as a new account signs on.',
    deliverables: [
      'Milestone schedule shared across delivery specialists',
      'Automated handoff from sales notes to kickoff',
      'Weekly progress summary across active accounts',
    ],
  },
];

export const PLACEHOLDER_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    quote:
      'Placeholder quote: Moving our weekly vendor approvals out of email threads into one structured queue cut our coordination check-ins in half and gave everyone clear ownership.',
    name: 'Elena Rostova (Placeholder)',
    role: 'Director of Operations',
    company: 'Northwind Logistics (Sample Company)',
    avatarPath: `${ASSET_BASE}src/assets/images/avatar_placeholder_1_1795970420800.jpg`,
    isPlaceholder: true,
  },
  {
    id: 't2',
    quote:
      'Placeholder quote: Having release readiness checklists and sign-off gates in the same workspace removed guesswork before production deployments.',
    name: 'Marcus Vance (Placeholder)',
    role: 'VP of Engineering',
    company: 'Fieldstone Systems (Sample Company)',
    avatarPath: `${ASSET_BASE}src/assets/images/avatar_placeholder_2_1795970421799.jpg`,
    isPlaceholder: true,
  },
  {
    id: 't3',
    quote:
      'Placeholder quote: Our implementation team uses a single repeatable template for every new customer kickoff, so nothing slips during busy quarters.',
    name: 'Priya Nair (Placeholder)',
    role: 'Head of Customer Delivery',
    company: 'Harborview Software (Sample Company)',
    avatarPath: `${ASSET_BASE}src/assets/images/avatar_placeholder_3_1795970422499.jpg`,
    isPlaceholder: true,
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'starter',
    name: 'Starter',
    audience: 'For small teams getting organized',
    description: 'Core workflow templates, structured intake forms, and shared status tracking.',
    monthlyPrice: 30,
    annualPrice: 24,
    ctaLabel: 'Start with Starter',
    limits: {
      seats: 'Up to 10 members',
      workflows: '15 active templates',
      auditRetention: '90-day history',
      support: 'Email support',
    },
    features: [
      'Up to 10 workspace members',
      '15 active workflow templates',
      'Structured request intake forms',
      '90-day activity history & CSV export',
      'Next-business-day email support',
    ],
  },
  {
    id: 'growth',
    name: 'Growth',
    audience: 'For scaling multi-team operations',
    description: 'Conditional routing, role-based approval gates, and cross-team capacity views.',
    monthlyPrice: 80,
    annualPrice: 64,
    ctaLabel: 'Choose Growth',
    highlighted: true,
    limits: {
      seats: 'Up to 50 members',
      workflows: 'Unlimited templates',
      auditRetention: '2-year history',
      support: 'Priority support',
    },
    features: [
      'Up to 50 workspace members',
      'Unlimited workflow templates & routing',
      'Role-based approval gates & escalations',
      '2-year activity history & webhook hooks',
      'Priority support & guided onboarding',
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    audience: 'For larger organizations & custom controls',
    description: 'Dedicated onboarding, custom retention policies, and SSO-ready architecture.',
    monthlyPrice: null,
    annualPrice: null,
    ctaLabel: 'Contact Sales',
    limits: {
      seats: 'Unlimited members',
      workflows: 'Unlimited + sandboxes',
      auditRetention: 'Custom retention',
      support: 'Dedicated team',
    },
    features: [
      'Unlimited workspace members',
      'SAML SSO & granular permission groups',
      'Custom data retention & export schedules',
      'Dedicated implementation specialist',
      'Custom contractual terms & invoicing',
    ],
  },
];

export const PRICING_COMPARISON: ComparisonRow[] = [
  {
    capability: 'Included team members',
    starter: 'Up to 10',
    growth: 'Up to 50',
    enterprise: 'Unlimited',
  },
  {
    capability: 'Active workflow templates',
    starter: '15 templates',
    growth: 'Unlimited',
    enterprise: 'Unlimited',
  },
  {
    capability: 'Conditional stage routing',
    starter: 'Basic rules',
    growth: 'Multi-branch rules',
    enterprise: 'Multi-branch + custom',
  },
  {
    capability: 'Approval gates & sign-offs',
    starter: 'Single reviewer',
    growth: 'Role-based & parallel',
    enterprise: 'Multi-tier + escalation',
  },
  {
    capability: 'Activity & audit history',
    starter: '90 days',
    growth: '2 years',
    enterprise: 'Custom retention',
  },
  {
    capability: 'Single Sign-On (SAML SSO)',
    starter: 'Not included',
    growth: 'Optional add-on',
    enterprise: 'Included',
  },
  {
    capability: 'Support response target',
    starter: 'Next business day',
    growth: '4 business hours',
    enterprise: 'Dedicated channel',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'general',
    question: 'Is this website connected to a live backend right now?',
    answer:
      'This web application is a complete frontend SaaS template. Interactive features such as the dashboard preview, plan selection, contact form validation, and demo sign-in run locally in your browser and are clearly marked so you can wire them to your preferred backend or authentication API.',
  },
  {
    id: 'faq-2',
    category: 'general',
    question: 'How quickly can a team set up its first workflow?',
    answer:
      'Most teams map an existing spreadsheet or checklist into a structured workflow in under 15 minutes. You define the stages, assign owner roles, set required input fields, and share the intake form.',
  },
  {
    id: 'faq-3',
    category: 'pricing',
    question: 'Can we switch plans or change billing cadence later?',
    answer:
      'Yes. You can move between Starter and Growth or switch from monthly to annual billing at any time from your billing settings (available once connected to a billing provider such as Stripe).',
  },
  {
    id: 'faq-4',
    category: 'pricing',
    question: 'Do you offer a trial period before committing to a paid plan?',
    answer:
      'The placeholder pricing model includes a 14-day evaluation period on Starter and Growth plans without requiring upfront payment details. Adjust trial length in src/data/siteContent.ts to match your business model.',
  },
  {
    id: 'faq-5',
    category: 'security',
    question: 'How should authentication and user data be handled in production?',
    answer:
      'In production, connect the Login, Sign Up, and Contact forms to server-side endpoints with hashed passwords or OAuth/SSO, HTTPS transport, and encrypted database storage. Never store real secrets in frontend code.',
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'tm-1',
    name: 'Elena Rostova (Placeholder)',
    role: 'Co-Founder & Chief Executive Officer',
    bio: 'Placeholder bio: Previously led internal operations tooling and cross-functional delivery programs for distributed software organizations.',
    avatarPath: `${ASSET_BASE}src/assets/images/avatar_placeholder_1_1795970420800.jpg`,
  },
  {
    id: 'tm-2',
    name: 'Marcus Vance (Placeholder)',
    role: 'Co-Founder & Head of Engineering',
    bio: 'Placeholder bio: Focused on reliable workflow state machines, accessible web interfaces, and maintainable enterprise software architecture.',
    avatarPath: `${ASSET_BASE}src/assets/images/avatar_placeholder_2_1795970421799.jpg`,
  },
  {
    id: 'tm-3',
    name: 'Priya Nair (Placeholder)',
    role: 'Head of Product Design',
    bio: 'Placeholder bio: Designs calm, keyboard-friendly enterprise tools that turn complex operational handoffs into clear daily routines.',
    avatarPath: `${ASSET_BASE}src/assets/images/avatar_placeholder_3_1795970422499.jpg`,
  },
];

export const INITIAL_DASHBOARD_ROWS: WorkflowRow[] = [
  {
    id: 'WF-104',
    title: 'Q4 Enterprise Vendor Security Review',
    owner: 'Elena R.',
    department: 'Operations',
    status: 'Needs Review',
    dueDate: '2026-12-02',
    completionRate: 75,
  },
  {
    id: 'WF-105',
    title: 'Release v2.4 Production Readiness Checklist',
    owner: 'Marcus V.',
    department: 'Engineering',
    status: 'Active',
    dueDate: '2026-12-04',
    completionRate: 60,
  },
  {
    id: 'WF-106',
    title: 'Harborview Account Implementation Kickoff',
    owner: 'Priya N.',
    department: 'Delivery',
    status: 'Active',
    dueDate: '2026-12-06',
    completionRate: 40,
  },
  {
    id: 'WF-107',
    title: 'Annual Access Permission Audit',
    owner: 'Devon K.',
    department: 'Operations',
    status: 'Completed',
    dueDate: '2026-11-26',
    completionRate: 100,
  },
  {
    id: 'WF-108',
    title: 'API Webhook Documentation Sign-Off',
    owner: 'Hannah L.',
    department: 'Engineering',
    status: 'Needs Review',
    dueDate: '2026-12-01',
    completionRate: 85,
  },
];
