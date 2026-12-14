import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSEO } from '@/lib/seo/useSEO';
import { HeroMockup } from '@/components/marketing/mockups/HeroMockup';
import { FeatureIndex } from '@/components/marketing/sections/FeatureIndex';
import { ComplianceMockup } from '@/components/marketing/mockups/ComplianceMockup';
import {
  validateDemoRequest,
  COMPANY_SIZE_OPTIONS,
  type DemoRequestInput,
  type DemoRequestErrors,
} from '@/lib/demoForm';
import { dispatchMarketingLead } from '@/lib/centralCrm/client';
import { trackEvent } from '@/lib/analytics';
import {
  ShieldCheck,
  PhoneCall,
  Database,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';

const PROOF_METRICS = [
  {
    label: 'ROLE WORKSPACES',
    value: '6',
    detail: 'Owner, CTO, IT Admin, Manager, Team Leader, Telecaller',
  },
  {
    label: 'CORE MODULES',
    value: '13',
    detail: 'Leads, Pipeline, Loan Products, Calls, Messages, Audit',
  },
  {
    label: 'ACCESSIBILITY AUDIT',
    value: 'WCAG 2.2 AA',
    detail: 'Verified contrast and keyboard navigation across views',
  },
  {
    label: 'DATA ISOLATION',
    value: 'Tenant-Scoped',
    detail: 'Strict per-organization database isolation and RBAC',
  },
];

const ROLE_WORKSPACES = [
  {
    role: 'Owner',
    scope: 'Company Scope',
    viewTitle: 'Executive Operations Dashboard',
    desc: 'Monitor company-wide pipeline exposure, follow-up risk, team calling volume, and tenant compliance posture from one operational overview.',
  },
  {
    role: 'Manager',
    scope: 'Managed Teams Scope',
    viewTitle: 'Managed Teams Overview',
    desc: 'Balance workload across supervised branches, review callback SLA exceptions, and audit daily outreach velocity without spreadsheet exports.',
  },
  {
    role: 'Team Leader',
    scope: 'Branch Scope',
    viewTitle: 'Team Overview',
    desc: 'Track branch follow-up priorities, reassign uncontacted enquiries rapidly, and coach agents using structured disposition histories.',
  },
  {
    role: 'Telecaller',
    scope: 'Own Records Scope',
    viewTitle: 'My Sales Workspace',
    desc: 'Focus on who to call next, due callbacks, and personal pipeline progress with click-to-log dispositions and instant Messages follow-ups.',
  },
];

export default function Home() {
  useSEO({
    title: 'DialPulse CRM | Client Operations, Calling & Compliance Platform',
    description:
      'DialPulse is a multi-tenant CRM built for telecalling and WhatsApp-first sales teams across real estate, education, lending, and financial services.',
  });

  const [formData, setFormData] = useState<DemoRequestInput>({
    firstName: '',
    lastName: '',
    email: '',
    companySize: COMPANY_SIZE_OPTIONS[1],
  });
  const [formErrors, setFormErrors] = useState<DemoRequestErrors>({});
  const [submittedRequest, setSubmittedRequest] = useState<DemoRequestInput | null>(null);

  const handleFieldChange = (field: keyof DemoRequestInput, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (formErrors[field]) {
      setFormErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleDemoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateDemoRequest(formData);
    if (!validation.valid) {
      setFormErrors(validation.errors);
      return;
    }

    setFormErrors({});
    setSubmittedRequest(validation.sanitized);

    void dispatchMarketingLead({
      formType: 'home_demo_request',
      firstName: validation.sanitized.firstName,
      lastName: validation.sanitized.lastName,
      email: validation.sanitized.email,
      companySize: validation.sanitized.companySize,
    });
    trackEvent('form_submit', {
      form: 'home_demo_request',
      companySize: validation.sanitized.companySize,
    });
  };

  return (
    <div className="flex flex-col bg-[#F7F9F8] text-[#18211F] w-full max-w-full overflow-x-clip">
      {/* 1. HERO SECTION */}
      <section className="pt-8 pb-12 sm:pt-10 sm:pb-14 lg:pt-12 lg:pb-16 bg-[#F7F9F8] border-b border-[#D8E0DD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Editorial Value Proposition */}
          <div className="max-w-3xl text-left mb-7 lg:mb-9">
            <p className="text-xs font-mono font-semibold text-[#00695C] tracking-wider uppercase mb-2.5">
              Client Operations · Telecalling & Compliance CRM
            </p>

            <h1 className="text-[clamp(2.25rem,4.1vw,3.35rem)] font-display font-extrabold text-[#18211F] tracking-[-0.03em] leading-[1.08] mb-4">
              Every customer conversation.{' '}
              <span className="text-[#00695C]">One governed workspace.</span>
            </h1>

            <p className="text-base sm:text-lg text-[#52605C] leading-relaxed max-w-2xl mb-6">
              Built for high-density sales teams across real estate, lending, education, and financial services. DialPulse unifies role-scoped lead pipelines, calling dispositions, Messages, and pre-dispatch compliance checks in one fast interface.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <a
                href="#demo-request"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] h-11 px-6 rounded-[8px] bg-[#00695C] hover:bg-[#005449] text-white font-semibold text-sm transition-colors whitespace-nowrap shrink-0"
              >
                <span>Request Architecture Demo</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
              <Link
                to="/product"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] h-11 px-6 rounded-[8px] bg-white hover:bg-[#F1F5F3] text-[#18211F] border border-[#D8E0DD] font-semibold text-sm transition-colors whitespace-nowrap shrink-0"
              >
                <span>Explore Product Architecture</span>
              </Link>
            </div>

            <div className="mt-5 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-y-1 sm:gap-x-2.5 text-xs text-[#52605C]">
              <span>Multi-tenant PostgreSQL isolation</span>
              <span className="hidden sm:inline" aria-hidden="true">·</span>
              <span>TRAI quiet-hours & DNC guardrails</span>
              <span className="hidden sm:inline" aria-hidden="true">·</span>
              <span>Light & Dark M3 workspace themes</span>
            </div>
          </div>

          {/* Full-Width Authentic Interactive Client-CRM Preview */}
          <HeroMockup />
        </div>
      </section>

      {/* 2. HAIRLINE-DIVIDED ARCHITECTURAL PROOF STRIP */}
      <section className="py-10 sm:py-12 bg-[#FFFFFF] border-b border-[#D8E0DD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-[14px] border border-[#D8E0DD] bg-[#FFFFFF] overflow-hidden grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-[#E5ECE9]">
            {PROOF_METRICS.map((metric, idx) => (
              <div
                key={metric.label}
                className={`p-5 sm:p-6 flex flex-col justify-between ${
                  idx >= 2 ? 'sm:border-t lg:border-t-0 border-[#E5ECE9]' : ''
                } ${idx % 2 === 1 ? 'sm:border-l lg:border-l-0 border-[#E5ECE9]' : ''}`}
              >
                <span className="text-[11px] font-mono font-semibold text-[#52605C] tracking-wider">
                  {metric.label}
                </span>
                <div className="font-display font-bold text-2xl sm:text-[1.75rem] text-[#18211F] tabular-nums tracking-tight mt-2">
                  {metric.value}
                </div>
                <p className="text-xs text-[#52605C] mt-1.5 leading-relaxed">{metric.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE CAPABILITY EXPLORER */}
      <section className="py-14 sm:py-20 bg-[#F7F9F8] border-b border-[#D8E0DD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-mono font-semibold text-[#00695C] tracking-wider uppercase mb-2">
              Platform Capabilities
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold text-[#18211F] tracking-tight leading-tight mb-3">
              Engineered for daily sales execution without tab fatigue.
            </h2>
            <p className="text-sm sm:text-base text-[#52605C] leading-relaxed">
              Move between lead pipelines, calling logs, Messages, performance reports, and policy enforcement inside one coherent Material 3 workspace.
            </p>
          </div>

          <FeatureIndex />
        </div>
      </section>

      {/* 4. ROLE-BASED WORKSPACES SECTION */}
      <section className="py-14 sm:py-20 bg-[#FFFFFF] border-b border-[#D8E0DD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-mono font-semibold text-[#00695C] tracking-wider uppercase mb-2">
                Role-Adapted Interfaces
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold text-[#18211F] tracking-tight leading-tight">
                Each role sees the exact scope it is authorized to operate.
              </h2>
            </div>
            <Link
              to="/features/teams"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#00695C] hover:text-[#004D40] whitespace-nowrap shrink-0"
            >
              <span>Inspect role permission model</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Hairline-Divided 2x2 Architectural Grid */}
          <div className="rounded-[14px] border border-[#D8E0DD] bg-[#FFFFFF] overflow-hidden grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 divide-[#E5ECE9]">
            {ROLE_WORKSPACES.map((item, idx) => (
              <div
                key={item.role}
                className={`p-6 sm:p-8 flex flex-col justify-between ${
                  idx >= 2 ? 'md:border-t border-[#E5ECE9]' : ''
                } ${idx % 2 === 1 ? 'md:border-l border-[#E5ECE9]' : ''}`}
              >
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#52605C] mb-3">
                    <span className="font-mono font-semibold text-[#00695C]">{item.role}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.scope}</span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-display font-bold text-[#18211F] tracking-tight mb-2">
                    {item.viewTitle}
                  </h3>
                  <p className="text-sm text-[#52605C] leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. NATIVE COMPLIANCE ENGINE PROOF */}
      <section className="py-14 sm:py-20 bg-[#F7F9F8] border-b border-[#D8E0DD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-center">
              <p className="text-xs font-mono font-semibold text-[#00695C] tracking-wider uppercase mb-2">
                Governance & Compliance
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold text-[#18211F] tracking-tight leading-tight mb-4">
                Policy checks run before every outbound call or message.
              </h2>
              <p className="text-sm sm:text-base text-[#52605C] leading-relaxed mb-6">
                Outbound outreach is validated server-side against tenant DNC registries, local quiet-hour windows, and rolling contact frequency caps—with every allowed or blocked decision written to the immutable audit trail.
              </p>

              <ul className="space-y-4">
                <li className="flex items-start gap-3 text-sm text-[#18211F]">
                  <div className="w-8 h-8 rounded-[8px] bg-[#D9F2EC] text-[#00695C] flex items-center justify-center shrink-0 mt-0.5">
                    <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="font-semibold">Multi-tenant isolation & role enforcement</div>
                    <p className="text-xs text-[#52605C] mt-0.5">
                      Backend policy profiles restrict every query, export, and action to the signed-in tenant and scope.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3 text-sm text-[#18211F]">
                  <div className="w-8 h-8 rounded-[8px] bg-[#D9F2EC] text-[#00695C] flex items-center justify-center shrink-0 mt-0.5">
                    <PhoneCall className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="font-semibold">Automated TRAI quiet-hours validation</div>
                    <p className="text-xs text-[#52605C] mt-0.5">
                      Calls attempted outside permitted local windows are rejected cleanly with clear recovery guidance.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3 text-sm text-[#18211F]">
                  <div className="w-8 h-8 rounded-[8px] bg-[#D9F2EC] text-[#00695C] flex items-center justify-center shrink-0 mt-0.5">
                    <Database className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="font-semibold">Opt-out & DNC registry synchronization</div>
                    <p className="text-xs text-[#52605C] mt-0.5">
                      Lead opt-out preferences pause outreach immediately across calling and messaging queues.
                    </p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-7 flex">
              <ComplianceMockup />
            </div>
          </div>
        </div>
      </section>

      {/* 6. VALIDATED DEMO REQUEST & CONTACT SECTION */}
      <section id="demo-request" className="py-14 sm:py-20 bg-[#FFFFFF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5 text-left">
              <p className="text-xs font-mono font-semibold text-[#00695C] tracking-wider uppercase mb-2">
                Schedule Walkthrough
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold text-[#18211F] tracking-tight leading-tight mb-4">
                Walk through DialPulse with our solutions team.
              </h2>
              <p className="text-sm sm:text-base text-[#52605C] leading-relaxed mb-8">
                Share your seat count and calling workflow. We will configure a tenant walkthrough covering your role hierarchy, lead ingestion, and compliance guardrails.
              </p>

              <div className="rounded-[12px] border border-[#D8E0DD] bg-[#F7F9F8] divide-y divide-[#E5ECE9]">
                <div className="p-4">
                  <div className="text-[11px] font-mono font-semibold text-[#52605C] uppercase tracking-wider">
                    Enterprise Sales
                  </div>
                  <a
                    href="mailto:sales@dialpulse.com"
                    className="text-base font-semibold text-[#18211F] hover:text-[#00695C] transition-colors inline-block mt-1"
                  >
                    sales@dialpulse.com
                  </a>
                </div>
                <div className="p-4">
                  <div className="text-[11px] font-mono font-semibold text-[#52605C] uppercase tracking-wider">
                    Customer Support
                  </div>
                  <a
                    href="mailto:support@dialpulse.com"
                    className="text-base font-semibold text-[#18211F] hover:text-[#00695C] transition-colors inline-block mt-1"
                  >
                    support@dialpulse.com
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-[16px] border border-[#D8E0DD] bg-[#F7F9F8] p-6 sm:p-8">
              {submittedRequest ? (
                <div
                  role="status"
                  className="bg-white rounded-[12px] border border-[#D8E0DD] p-6 sm:p-8 text-left space-y-4"
                >
                  <div className="w-10 h-10 rounded-[10px] bg-[#D1FAE5] text-[#047857] flex items-center justify-center">
                    <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-xl font-display font-bold text-[#18211F]">
                      Demo request received
                    </h3>
                    <p className="text-sm text-[#52605C] mt-1 leading-relaxed">
                      Thank you, {submittedRequest.firstName}. We have logged your walkthrough request for{' '}
                      <strong className="text-[#18211F]">{submittedRequest.email}</strong> (
                      {submittedRequest.companySize}). Our solutions team will follow up with scheduling options.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedRequest(null);
                      setFormData({
                        firstName: '',
                        lastName: '',
                        email: '',
                        companySize: COMPANY_SIZE_OPTIONS[1],
                      });
                    }}
                    className="inline-flex items-center justify-center min-h-[40px] px-4 rounded-[8px] bg-[#F1F5F3] hover:bg-[#E5ECE9] border border-[#D8E0DD] text-xs font-semibold text-[#18211F] transition-colors cursor-pointer"
                  >
                    Submit another request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleDemoSubmit} noValidate className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="home-first-name"
                        className="block text-xs font-semibold text-[#18211F] mb-1.5"
                      >
                        First Name
                      </label>
                      <input
                        id="home-first-name"
                        type="text"
                        value={formData.firstName}
                        onChange={(e) => handleFieldChange('firstName', e.target.value)}
                        aria-invalid={Boolean(formErrors.firstName)}
                        aria-describedby={formErrors.firstName ? 'home-first-name-error' : undefined}
                        placeholder="Priya"
                        className={`w-full h-11 px-3.5 rounded-[8px] border bg-white text-sm text-[#18211F] placeholder:text-[#52605C]/70 focus:outline-none transition-colors ${
                          formErrors.firstName
                            ? 'border-[#BA1A1A] focus:border-[#BA1A1A]'
                            : 'border-[#D8E0DD] focus:border-[#00695C]'
                        }`}
                      />
                      {formErrors.firstName && (
                        <p
                          id="home-first-name-error"
                          role="alert"
                          className="mt-1.5 text-xs text-[#BA1A1A] flex items-center gap-1"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{formErrors.firstName}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="home-last-name"
                        className="block text-xs font-semibold text-[#18211F] mb-1.5"
                      >
                        Last Name
                      </label>
                      <input
                        id="home-last-name"
                        type="text"
                        value={formData.lastName}
                        onChange={(e) => handleFieldChange('lastName', e.target.value)}
                        aria-invalid={Boolean(formErrors.lastName)}
                        aria-describedby={formErrors.lastName ? 'home-last-name-error' : undefined}
                        placeholder="Nair"
                        className={`w-full h-11 px-3.5 rounded-[8px] border bg-white text-sm text-[#18211F] placeholder:text-[#52605C]/70 focus:outline-none transition-colors ${
                          formErrors.lastName
                            ? 'border-[#BA1A1A] focus:border-[#BA1A1A]'
                            : 'border-[#D8E0DD] focus:border-[#00695C]'
                        }`}
                      />
                      {formErrors.lastName && (
                        <p
                          id="home-last-name-error"
                          role="alert"
                          className="mt-1.5 text-xs text-[#BA1A1A] flex items-center gap-1"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{formErrors.lastName}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="home-work-email"
                      className="block text-xs font-semibold text-[#18211F] mb-1.5"
                    >
                      Work Email
                    </label>
                    <input
                      id="home-work-email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleFieldChange('email', e.target.value)}
                      aria-invalid={Boolean(formErrors.email)}
                      aria-describedby={formErrors.email ? 'home-work-email-error' : undefined}
                      placeholder="priya@company.com"
                      className={`w-full h-11 px-3.5 rounded-[8px] border bg-white text-sm text-[#18211F] placeholder:text-[#52605C]/70 focus:outline-none transition-colors ${
                        formErrors.email
                          ? 'border-[#BA1A1A] focus:border-[#BA1A1A]'
                          : 'border-[#D8E0DD] focus:border-[#00695C]'
                      }`}
                    />
                    {formErrors.email && (
                      <p
                        id="home-work-email-error"
                        role="alert"
                        className="mt-1.5 text-xs text-[#BA1A1A] flex items-center gap-1"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{formErrors.email}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="home-company-size"
                      className="block text-xs font-semibold text-[#18211F] mb-1.5"
                    >
                      Team Size
                    </label>
                    <select
                      id="home-company-size"
                      value={formData.companySize}
                      onChange={(e) => handleFieldChange('companySize', e.target.value)}
                      className="w-full h-11 px-3.5 rounded-[8px] border border-[#D8E0DD] bg-white text-sm text-[#18211F] focus:outline-none focus:border-[#00695C] transition-colors"
                    >
                      {COMPANY_SIZE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="w-full min-h-[44px] h-11 rounded-[8px] bg-[#00695C] hover:bg-[#005449] text-white font-semibold text-sm transition-colors cursor-pointer mt-2"
                  >
                    Request Live Demo
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
