import React, { useState } from 'react';
import { useSEO } from '@/lib/seo/useSEO';
import { HomeHeroSection } from '@/components/marketing/sections/HomeHeroSection';
import { HomeCapabilitiesMosaic } from '@/components/marketing/sections/HomeCapabilitiesMosaic';
import { HomeAdvantages } from '@/components/marketing/sections/HomeAdvantages';
import { HomeRoleShowcase } from '@/components/marketing/sections/HomeRoleShowcase';
import { HomeCommunicationShowcase } from '@/components/marketing/sections/HomeCommunicationShowcase';
import { HomeLifecycleSection } from '@/components/marketing/sections/HomeLifecycleSection';
import { HomeTrustSection } from '@/components/marketing/sections/HomeTrustSection';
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
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';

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
      {/* 2 & 3. CENTERED CINEMATIC HERO + FLOATING INTERACTIVE CRM DASHBOARD */}
      <HomeHeroSection />

      {/* 4. ASYMMETRIC PLATFORM CAPABILITIES MOSAIC + INTERACTIVE EXPLORER */}
      <HomeCapabilitiesMosaic />

      {/* 5. THE DIALPULSE ADVANTAGE */}
      <HomeAdvantages />

      {/* 6. ROLE-BASED WORKSPACE STORYTELLING (ALTERNATING ROWS) */}
      <HomeRoleShowcase />

      {/* 7. CONNECTED COMMUNICATION WORKSPACE SHOWCASE */}
      <HomeCommunicationShowcase />

      {/* 8. OPERATIONAL LIFECYCLE & WORKFLOW */}
      <HomeLifecycleSection />

      {/* 9. GOVERNANCE & COMPLIANCE (TWO-COLUMN EDITORIAL COMPOSITION) */}
      <section className="py-20 sm:py-24 lg:py-28 bg-[#FFFFFF] border-b border-[#D8E0DD]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-center">
              <p className="text-xs font-mono font-semibold text-[#00695C] tracking-[0.08em] mb-3">
                Governance &amp; Compliance
              </p>
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#18211F] tracking-tight leading-[1.14] mb-4">
                Policy checks run before every outbound call or message.
              </h2>
              <p className="text-[15px] sm:text-base text-[#52605C] leading-relaxed mb-7">
                Outbound outreach is validated server-side against tenant DNC registries, local quiet-hour windows, and rolling contact frequency caps—with every allowed or blocked decision written to the immutable audit trail.
              </p>

              <ul className="space-y-4">
                <li className="flex items-start gap-3.5 text-sm text-[#18211F]">
                  <div className="w-9 h-9 rounded-[9px] bg-[#CCE8E1] text-[#00201B] flex items-center justify-center shrink-0 mt-0.5">
                    <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="font-semibold text-[#18211F]">
                      Multi-tenant isolation &amp; role enforcement
                    </div>
                    <p className="text-xs sm:text-[13px] text-[#52605C] mt-0.5 leading-relaxed">
                      Backend policy profiles restrict every query, export, and action to the signed-in tenant and scope.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3.5 text-sm text-[#18211F]">
                  <div className="w-9 h-9 rounded-[9px] bg-[#CCE8E1] text-[#00201B] flex items-center justify-center shrink-0 mt-0.5">
                    <PhoneCall className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="font-semibold text-[#18211F]">
                      Automated TRAI quiet-hours validation
                    </div>
                    <p className="text-xs sm:text-[13px] text-[#52605C] mt-0.5 leading-relaxed">
                      Calls attempted outside permitted local windows are rejected cleanly with clear recovery guidance.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3.5 text-sm text-[#18211F]">
                  <div className="w-9 h-9 rounded-[9px] bg-[#CCE8E1] text-[#00201B] flex items-center justify-center shrink-0 mt-0.5">
                    <Database className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="font-semibold text-[#18211F]">
                      Opt-out, DNC registry &amp; frequency safeguards
                    </div>
                    <p className="text-xs sm:text-[13px] text-[#52605C] mt-0.5 leading-relaxed">
                      Lead opt-out preferences and rolling 24-hour contact limits pause outreach immediately across calling and messaging queues.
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

      {/* 10. ARCHITECTURE & PLATFORM TRUST */}
      <HomeTrustSection />

      {/* 11. VALIDATED DEMO REQUEST & CONTACT SECTION */}
      <section id="demo-request" className="py-20 sm:py-24 lg:py-28 bg-[#FFFFFF]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5 text-left">
              <p className="text-xs font-mono font-semibold text-[#00695C] tracking-[0.08em] mb-3">
                Schedule Walkthrough
              </p>
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#18211F] tracking-tight leading-[1.14] mb-4">
                Walk through DialPulse with our solutions team.
              </h2>
              <p className="text-[15px] sm:text-base text-[#52605C] leading-relaxed mb-8">
                Share your seat count and calling workflow. We will configure a tenant walkthrough covering your role hierarchy, lead ingestion, and compliance guardrails.
              </p>

              <div className="rounded-[14px] border border-[#D8E0DD] bg-[#F7F9F8] divide-y divide-[#E5ECE9]">
                <div className="p-4 sm:p-5">
                  <div className="text-[11px] font-mono font-semibold text-[#52605C] tracking-wider">
                    ENTERPRISE SALES
                  </div>
                  <a
                    href="mailto:sales@dialpulse.com"
                    className="text-base font-semibold text-[#18211F] hover:text-[#00695C] transition-colors inline-block mt-1"
                  >
                    sales@dialpulse.com
                  </a>
                </div>
                <div className="p-4 sm:p-5">
                  <div className="text-[11px] font-mono font-semibold text-[#52605C] tracking-wider">
                    CUSTOMER SUPPORT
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

            <div className="lg:col-span-7 rounded-[18px] border border-[#D8E0DD] bg-[#F7F9F8] p-6 sm:p-8 lg:p-9">
              {submittedRequest ? (
                <div
                  role="status"
                  className="bg-white rounded-[14px] border border-[#D8E0DD] p-6 sm:p-8 text-left space-y-4"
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
                    className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-[8px] bg-[#F1F5F3] hover:bg-[#E5ECE9] border border-[#D8E0DD] text-xs font-semibold text-[#18211F] transition-colors cursor-pointer"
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
                        className={`w-full min-h-[44px] h-11 px-3.5 rounded-[8px] border bg-white text-sm text-[#18211F] placeholder:text-[#52605C]/70 focus:outline-none transition-colors ${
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
                        className={`w-full min-h-[44px] h-11 px-3.5 rounded-[8px] border bg-white text-sm text-[#18211F] placeholder:text-[#52605C]/70 focus:outline-none transition-colors ${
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
                      className={`w-full min-h-[44px] h-11 px-3.5 rounded-[8px] border bg-white text-sm text-[#18211F] placeholder:text-[#52605C]/70 focus:outline-none transition-colors ${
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
                      className="w-full min-h-[44px] h-11 px-3.5 rounded-[8px] border border-[#D8E0DD] bg-white text-sm text-[#18211F] focus:outline-none focus:border-[#00695C] transition-colors"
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
                    className="w-full min-h-[44px] h-12 rounded-[8px] bg-[#00695C] hover:bg-[#005449] text-white font-semibold text-sm transition-colors cursor-pointer mt-2"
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
