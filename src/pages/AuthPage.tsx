import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AlertCircle, CheckCircle2, Eye, EyeOff, LogOut } from 'lucide-react';
import { PageShell } from '../components/layout/PageShell';
import { useDemoApp } from '../context/DemoAppContext';
import { PRICING_TIERS } from '../data/siteContent';

type AuthMode = 'signin' | 'signup';

interface AuthErrors {
  name?: string;
  company?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
  terms?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function AuthPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialMode: AuthMode =
    searchParams.get('mode') === 'signup' ? 'signup' : 'signin';

  const { selectedPlan, setSelectedPlan, demoUser, signInDemo, signOutDemo } =
    useDemoApp();

  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<AuthErrors>({});
  const [formBannerError, setFormBannerError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const paramMode = searchParams.get('mode');
    if (paramMode === 'signup' || paramMode === 'signin') {
      setMode(paramMode);
    }
  }, [searchParams]);

  const switchMode = (nextMode: AuthMode) => {
    setMode(nextMode);
    setSearchParams({ mode: nextMode });
    setErrors({});
    setFormBannerError(null);
  };

  const validate = (): AuthErrors => {
    const nextErrors: AuthErrors = {};
    if (mode === 'signup') {
      if (!name.trim() || name.trim().length < 2) {
        nextErrors.name = 'Enter your full name (at least 2 characters).';
      }
      if (!company.trim()) {
        nextErrors.company = 'Enter your workspace or company name.';
      }
    }
    if (!email.trim() || !EMAIL_REGEX.test(email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }
    if (!password || password.length < 8) {
      nextErrors.password = 'Password must be at least 8 characters long.';
    }
    if (mode === 'signup') {
      if (confirmPassword !== password) {
        nextErrors.confirmPassword = 'Passwords do not match.';
      }
      if (!acceptedTerms) {
        nextErrors.terms = 'Confirm that you understand this is a client-side demo.';
      }
    }
    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormBannerError(null);

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setFormBannerError('Please fix the highlighted fields to continue.');
      return;
    }

    setIsLoading(true);
    window.setTimeout(() => {
      setIsLoading(false);
      signInDemo({
        name: mode === 'signup' ? name.trim() : email.split('@')[0],
        email: email.trim(),
        company: mode === 'signup' ? company.trim() : 'Demo Workspace',
        planId: selectedPlan,
      });
    }, 450);
  };

  const currentPlanInfo =
    PRICING_TIERS.find((p) => p.id === (demoUser?.planId ?? selectedPlan)) ??
    PRICING_TIERS[1];

  return (
    <PageShell
      title={mode === 'signup' ? 'Create Account – Kestrel' : 'Sign In – Kestrel'}
      description="Sign in or create a demo workspace account with Kestrel. Interactive frontend authentication flow with validation."
    >
      <section className="py-14 sm:py-20 bg-slate-50">
        <div className="max-w-lg mx-auto px-4 sm:px-6">
          {demoUser ? (
            <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
              <div className="flex items-start gap-3 text-emerald-700">
                <CheckCircle2 className="w-6 h-6 shrink-0 mt-0.5" aria-hidden="true" />
                <div className="space-y-1">
                  <p className="text-xs font-medium text-emerald-700">
                    Client-Side Demo Session Active
                  </p>
                  <h1 className="text-2xl font-bold text-slate-900">
                    Signed in as {demoUser.name}
                  </h1>
                </div>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed">
                This session is stored locally in browser session storage for previewing the authenticated state. Connect your production identity provider or backend API to persist accounts.
              </p>

              <dl className="bg-slate-50 border border-slate-200 rounded-lg p-5 space-y-3 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-500">Email</dt>
                  <dd className="font-medium text-slate-900 truncate">{demoUser.email}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-500">Workspace</dt>
                  <dd className="font-medium text-slate-900 truncate">{demoUser.company}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-500">Selected plan</dt>
                  <dd className="font-medium text-blue-700">{currentPlanInfo.name}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-500">Signed in at</dt>
                  <dd className="font-mono text-xs text-slate-700 tabular-nums">
                    {demoUser.signedInAt}
                  </dd>
                </div>
              </dl>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <Link
                  to="/features"
                  className="flex-1 inline-flex items-center justify-center px-4 py-2.5 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap"
                >
                  Open workspace preview
                </Link>
                <button
                  type="button"
                  onClick={signOutDemo}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                >
                  <LogOut className="w-4 h-4" aria-hidden="true" />
                  <span>Sign out</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
              {/* Segmented Mode Switch */}
              <div
                role="tablist"
                aria-label="Authentication mode"
                className="grid grid-cols-2 p-1 bg-slate-100 border border-slate-200 rounded-lg"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'signin'}
                  onClick={() => switchMode('signin')}
                  className={`py-2 text-sm font-medium rounded-md transition-colors cursor-pointer ${
                    mode === 'signin'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Sign in
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'signup'}
                  onClick={() => switchMode('signup')}
                  className={`py-2 text-sm font-medium rounded-md transition-colors cursor-pointer ${
                    mode === 'signup'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Create account
                </button>
              </div>

              <div className="space-y-1.5">
                <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                  {mode === 'signin'
                    ? 'Sign in to your workspace'
                    : 'Create your demo workspace'}
                </h1>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Interactive frontend authentication demo. Validation runs locally; no credentials are transmitted to an external server.
                </p>
              </div>

              {mode === 'signup' && (
                <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-between gap-3 text-xs">
                  <div>
                    <span className="text-slate-500">Selected plan: </span>
                    <strong className="font-semibold text-slate-900">
                      {currentPlanInfo.name}
                    </strong>
                  </div>
                  <select
                    aria-label="Change selected plan"
                    value={selectedPlan}
                    onChange={(e) =>
                      setSelectedPlan(e.target.value as 'starter' | 'growth' | 'enterprise')
                    }
                    className="bg-white border border-slate-300 rounded-md px-2 py-1 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-700"
                  >
                    <option value="starter">Starter</option>
                    <option value="growth">Growth</option>
                    <option value="enterprise">Enterprise</option>
                  </select>
                </div>
              )}

              {formBannerError && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 p-3.5 rounded-lg bg-red-50 border border-red-200 text-sm text-red-800"
                >
                  <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{formBannerError}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {mode === 'signup' && (
                  <>
                    <div>
                      <label
                        htmlFor="auth-name"
                        className="block text-sm font-medium text-slate-900 mb-1.5"
                      >
                        Full name
                      </label>
                      <input
                        id="auth-name"
                        type="text"
                        autoComplete="name"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) setErrors({ ...errors, name: undefined });
                        }}
                        aria-invalid={Boolean(errors.name)}
                        placeholder="Alex Morgan"
                        className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700 ${
                          errors.name ? 'border-red-500' : 'border-slate-300'
                        }`}
                      />
                      {errors.name && (
                        <p className="text-xs text-red-700 mt-1">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="auth-company"
                        className="block text-sm font-medium text-slate-900 mb-1.5"
                      >
                        Company or workspace name
                      </label>
                      <input
                        id="auth-company"
                        type="text"
                        autoComplete="organization"
                        value={company}
                        onChange={(e) => {
                          setCompany(e.target.value);
                          if (errors.company) setErrors({ ...errors, company: undefined });
                        }}
                        aria-invalid={Boolean(errors.company)}
                        placeholder="Northwind Operations"
                        className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700 ${
                          errors.company ? 'border-red-500' : 'border-slate-300'
                        }`}
                      />
                      {errors.company && (
                        <p className="text-xs text-red-700 mt-1">{errors.company}</p>
                      )}
                    </div>
                  </>
                )}

                <div>
                  <label
                    htmlFor="auth-email"
                    className="block text-sm font-medium text-slate-900 mb-1.5"
                  >
                    Work email
                  </label>
                  <input
                    id="auth-email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors({ ...errors, email: undefined });
                    }}
                    aria-invalid={Boolean(errors.email)}
                    placeholder="name@company.com"
                    className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700 ${
                      errors.email ? 'border-red-500' : 'border-slate-300'
                    }`}
                  />
                  {errors.email && (
                    <p className="text-xs text-red-700 mt-1">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="auth-password"
                    className="block text-sm font-medium text-slate-900 mb-1.5"
                  >
                    Password
                  </label>
                  <div className="relative">
                    <input
                      id="auth-password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete={
                        mode === 'signin' ? 'current-password' : 'new-password'
                      }
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        if (errors.password) setErrors({ ...errors, password: undefined });
                      }}
                      aria-invalid={Boolean(errors.password)}
                      placeholder="Minimum 8 characters"
                      className={`w-full pl-3.5 pr-11 py-2.5 text-sm bg-white border rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700 ${
                        errors.password ? 'border-red-500' : 'border-slate-300'
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-slate-500 hover:text-slate-800 cursor-pointer"
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <Eye className="w-4 h-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                  {errors.password && (
                    <p className="text-xs text-red-700 mt-1">{errors.password}</p>
                  )}
                </div>

                {mode === 'signup' && (
                  <>
                    <div>
                      <label
                        htmlFor="auth-confirm-password"
                        className="block text-sm font-medium text-slate-900 mb-1.5"
                      >
                        Confirm password
                      </label>
                      <input
                        id="auth-confirm-password"
                        type={showPassword ? 'text' : 'password'}
                        autoComplete="new-password"
                        value={confirmPassword}
                        onChange={(e) => {
                          setConfirmPassword(e.target.value);
                          if (errors.confirmPassword) {
                            setErrors({ ...errors, confirmPassword: undefined });
                          }
                        }}
                        aria-invalid={Boolean(errors.confirmPassword)}
                        placeholder="Re-enter your password"
                        className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700 ${
                          errors.confirmPassword ? 'border-red-500' : 'border-slate-300'
                        }`}
                      />
                      {errors.confirmPassword && (
                        <p className="text-xs text-red-700 mt-1">
                          {errors.confirmPassword}
                        </p>
                      )}
                    </div>

                    <div className="pt-1">
                      <label className="flex items-start gap-2.5 text-xs text-slate-600 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={acceptedTerms}
                          onChange={(e) => {
                            setAcceptedTerms(e.target.checked);
                            if (errors.terms) setErrors({ ...errors, terms: undefined });
                          }}
                          className="mt-0.5 rounded border-slate-300 text-blue-700 focus:ring-blue-700"
                        />
                        <span>
                          I acknowledge this is a frontend demo sign-up flow and no live billing or backend account is created.
                        </span>
                      </label>
                      {errors.terms && (
                        <p className="text-xs text-red-700 mt-1">{errors.terms}</p>
                      )}
                    </div>
                  </>
                )}

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-2.5 px-4 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 disabled:opacity-60 rounded-lg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
                >
                  {isLoading
                    ? 'Processing...'
                    : mode === 'signin'
                      ? 'Sign in (Demo)'
                      : 'Create demo workspace'}
                </button>
              </form>
            </div>
          )}
        </div>
      </section>
    </PageShell>
  );
}
