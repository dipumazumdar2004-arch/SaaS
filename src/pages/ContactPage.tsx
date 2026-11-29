import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AlertCircle, CheckCircle2, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { PageShell } from '../components/layout/PageShell';
import { SITE_BRAND } from '../data/siteContent';

interface ContactFormValues {
  fullName: string;
  email: string;
  company: string;
  topic: 'demo' | 'enterprise' | 'support' | 'partnership';
  message: string;
}

interface ContactFormErrors {
  fullName?: string;
  email?: string;
  company?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialTopicParam = searchParams.get('topic');

  const [values, setValues] = useState<ContactFormValues>({
    fullName: '',
    email: '',
    company: '',
    topic: initialTopicParam === 'enterprise' ? 'enterprise' : 'demo',
    message: '',
  });

  useEffect(() => {
    if (initialTopicParam === 'enterprise') {
      setValues((prev) => ({ ...prev, topic: 'enterprise' }));
    }
  }, [initialTopicParam]);

  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRecord, setSubmittedRecord] = useState<ContactFormValues | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const validate = (formValues: ContactFormValues): ContactFormErrors => {
    const nextErrors: ContactFormErrors = {};
    if (!formValues.fullName.trim() || formValues.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (!formValues.email.trim() || !EMAIL_REGEX.test(formValues.email.trim())) {
      nextErrors.email = 'Please enter a valid work email address.';
    }
    if (!formValues.company.trim()) {
      nextErrors.company = 'Please enter your company or team name.';
    }
    if (!formValues.message.trim() || formValues.message.trim().length < 15) {
      nextErrors.message = 'Please include at least 15 characters describing your workflow needs.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setSubmitError('Please review the highlighted fields before submitting.');
      return;
    }

    setIsSubmitting(true);
    window.setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedRecord({ ...values });
    }, 500);
  };

  const handleResetForm = () => {
    setSubmittedRecord(null);
    setErrors({});
    setSubmitError(null);
    setValues({
      fullName: '',
      email: '',
      company: '',
      topic: 'demo',
      message: '',
    });
  };

  return (
    <PageShell
      title="Contact Us – Kestrel Workflow SaaS"
      description="Request a product walkthrough, ask pricing questions, or test the validated contact form demo for Kestrel."
    >
      <section className="bg-white border-b border-slate-200 py-14 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-4">
          <p className="text-sm font-medium text-blue-700">Contact &amp; Demo Request</p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 max-w-2xl">
            Talk with our team about your workflows
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
            Use the form below to test validation and submission feedback. No live email server is connected in this frontend demo.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Contact Form Card */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
            {submittedRecord ? (
              <div role="status" className="space-y-6 py-4">
                <div className="flex items-start gap-3 text-emerald-700">
                  <CheckCircle2 className="w-6 h-6 shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="space-y-1">
                    <h2 className="text-xl font-bold text-slate-900">
                      Demo inquiry recorded locally
                    </h2>
                    <p className="text-sm text-slate-600">
                      This frontend preview validated and captured your request. Connect your backend endpoint or CRM webhook to send real notifications.
                    </p>
                  </div>
                </div>

                <dl className="bg-slate-50 border border-slate-200 rounded-lg p-5 space-y-3 text-sm">
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                    <dt className="text-slate-500">Name</dt>
                    <dd className="font-medium text-slate-900">{submittedRecord.fullName}</dd>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                    <dt className="text-slate-500">Work email</dt>
                    <dd className="font-medium text-slate-900">{submittedRecord.email}</dd>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                    <dt className="text-slate-500">Company</dt>
                    <dd className="font-medium text-slate-900">{submittedRecord.company}</dd>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                    <dt className="text-slate-500">Inquiry topic</dt>
                    <dd className="font-medium text-slate-900 capitalize">{submittedRecord.topic}</dd>
                  </div>
                </dl>

                <button
                  type="button"
                  onClick={handleResetForm}
                  className="px-4 py-2.5 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="space-y-1">
                  <h2 className="text-xl font-bold text-slate-900">Send a message</h2>
                  <p className="text-xs text-slate-500">
                    Interactive demo form · All fields marked with * are validated before submission
                  </p>
                </div>

                {submitError && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 p-3.5 rounded-lg bg-red-50 border border-red-200 text-sm text-red-800"
                  >
                    <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{submitError}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-slate-900 mb-1.5"
                    >
                      Full name *
                    </label>
                    <input
                      id="contact-name"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      value={values.fullName}
                      onChange={(e) => {
                        setValues({ ...values, fullName: e.target.value });
                        if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                      }}
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? 'contact-name-error' : undefined}
                      placeholder="Jordan Patel"
                      className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700 ${
                        errors.fullName ? 'border-red-500' : 'border-slate-300'
                      }`}
                    />
                    {errors.fullName && (
                      <p id="contact-name-error" className="text-xs text-red-700 mt-1.5">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-slate-900 mb-1.5"
                    >
                      Work email *
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={values.email}
                      onChange={(e) => {
                        setValues({ ...values, email: e.target.value });
                        if (errors.email) setErrors({ ...errors, email: undefined });
                      }}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      placeholder="jordan@company.com"
                      className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700 ${
                        errors.email ? 'border-red-500' : 'border-slate-300'
                      }`}
                    />
                    {errors.email && (
                      <p id="contact-email-error" className="text-xs text-red-700 mt-1.5">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-company"
                      className="block text-sm font-medium text-slate-900 mb-1.5"
                    >
                      Company *
                    </label>
                    <input
                      id="contact-company"
                      name="company"
                      type="text"
                      autoComplete="organization"
                      value={values.company}
                      onChange={(e) => {
                        setValues({ ...values, company: e.target.value });
                        if (errors.company) setErrors({ ...errors, company: undefined });
                      }}
                      aria-invalid={Boolean(errors.company)}
                      aria-describedby={errors.company ? 'contact-company-error' : undefined}
                      placeholder="Acme Operations Inc."
                      className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700 ${
                        errors.company ? 'border-red-500' : 'border-slate-300'
                      }`}
                    />
                    {errors.company && (
                      <p id="contact-company-error" className="text-xs text-red-700 mt-1.5">
                        {errors.company}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-topic"
                      className="block text-sm font-medium text-slate-900 mb-1.5"
                    >
                      Inquiry topic
                    </label>
                    <select
                      id="contact-topic"
                      name="topic"
                      value={values.topic}
                      onChange={(e) =>
                        setValues({
                          ...values,
                          topic: e.target.value as ContactFormValues['topic'],
                        })
                      }
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-700"
                    >
                      <option value="demo">Product walkthrough / Demo</option>
                      <option value="enterprise">Enterprise plan inquiry</option>
                      <option value="support">Technical question</option>
                      <option value="partnership">Partnership</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-slate-900 mb-1.5"
                  >
                    How can we help? *
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={values.message}
                    onChange={(e) => {
                      setValues({ ...values, message: e.target.value });
                      if (errors.message) setErrors({ ...errors, message: undefined });
                    }}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    placeholder="Share your team size and the recurring workflows you want to standardize..."
                    className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700 ${
                      errors.message ? 'border-red-500' : 'border-slate-300'
                    }`}
                  />
                  {errors.message && (
                    <p id="contact-message-error" className="text-xs text-red-700 mt-1.5">
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto px-6 py-3 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 disabled:opacity-60 rounded-lg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
                >
                  {isSubmitting ? 'Validating & sending...' : 'Submit inquiry (Demo)'}
                </button>
              </form>
            )}
          </div>

          {/* Direct Contact Details */}
          <aside className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
              <div className="space-y-1">
                <h2 className="text-lg font-bold text-slate-900">
                  Direct Channels (Sample Info)
                </h2>
                <p className="text-xs text-slate-500">
                  Update these placeholder contact records in src/data/siteContent.ts.
                </p>
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-blue-700 mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-slate-900">General &amp; Sales Inquiries</p>
                    <a
                      href={`mailto:${SITE_BRAND.contactEmail}`}
                      className="text-slate-600 hover:text-slate-900 break-all"
                    >
                      {SITE_BRAND.contactEmail}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-blue-700 mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-slate-900">Customer Support</p>
                    <a
                      href={`mailto:${SITE_BRAND.supportEmail}`}
                      className="text-slate-600 hover:text-slate-900 break-all"
                    >
                      {SITE_BRAND.supportEmail}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-blue-700 mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-slate-900">Phone</p>
                    <p className="text-slate-600 tabular-nums">{SITE_BRAND.phone}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-blue-700 mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-slate-900">Office</p>
                    <p className="text-slate-600">{SITE_BRAND.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-blue-700 mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-slate-900">Business Hours</p>
                    <p className="text-slate-600">{SITE_BRAND.officeHours}</p>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </PageShell>
  );
}
