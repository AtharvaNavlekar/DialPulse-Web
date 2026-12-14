import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { useSEO } from '@/lib/seo/useSEO';
import { dispatchMarketingLead } from '@/lib/centralCrm/client';
import { trackEvent } from '@/lib/analytics';
import { Calendar, ArrowRight, ShieldCheck, Mail, AlertCircle } from 'lucide-react';

export default function Contact() {
  useSEO({
    title: 'Contact Sales | DialPulse CRM',
    description:
      'Get in touch with the DialPulse team to discuss your enterprise CRM needs, view a product demo, or ask technical questions.',
  });

  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');
  const [formValues, setFormValues] = useState({
    firstName: '',
    lastName: '',
    email: '',
    company: '',
    message: '',
  });
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !formValues.firstName.trim() ||
      !formValues.lastName.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(formValues.email.trim()) ||
      !formValues.company.trim() ||
      !formValues.message.trim()
    ) {
      setErrorMsg('Please complete all fields with a valid work email address.');
      return;
    }

    setErrorMsg(null);
    setStatus('loading');
    void dispatchMarketingLead({
      formType: 'contact_inquiry',
      firstName: formValues.firstName.trim(),
      lastName: formValues.lastName.trim(),
      email: formValues.email.trim(),
      company: formValues.company.trim(),
      message: formValues.message.trim(),
    });
    trackEvent('form_submit', {
      form: 'contact_inquiry',
    });
    setTimeout(() => {
      setStatus('success');
    }, 350);
  };

  return (
    <div className="flex flex-col min-h-[calc(100vh-80px)] bg-[#F7F9F8] text-[#18211F]">
      <section className="pt-10 pb-16 sm:pt-14 sm:pb-20 flex-grow flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-24 min-w-0">
              <p className="text-xs font-mono font-semibold text-[#00695C] tracking-wider uppercase mb-3">
                Solutions Architecture
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-[#18211F] tracking-tight mb-5 leading-[1.08]">
                Let&apos;s talk about your <span className="text-[#00695C]">workflow.</span>
              </h1>
              <p className="text-base text-[#52605C] leading-relaxed mb-8 max-w-lg">
                Whether you have questions about tenant data isolation, need a guided role-based walkthrough, or want to plan a team rollout, our engineering team is ready.
              </p>

              <div className="rounded-[14px] border border-[#D8E0DD] bg-white divide-y divide-[#E5ECE9] hidden lg:block max-w-md overflow-hidden">
                <div className="p-5 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-[10px] bg-[#D9F2EC] text-[#00695C] flex items-center justify-center shrink-0">
                    <Calendar className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#18211F] mb-1">Technical Demos</h3>
                    <p className="text-xs text-[#52605C] leading-relaxed">
                      See DialPulse in action with a walkthrough tailored to your organization&apos;s compliance boundaries.
                    </p>
                  </div>
                </div>

                <div className="p-5 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-[10px] bg-[#F1F5F3] text-[#18211F] flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#18211F] mb-1">Security Architecture</h3>
                    <p className="text-xs text-[#52605C] leading-relaxed">
                      Request tenant isolation specifications, RBAC matrices, and technical data flow documentation.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 bg-white p-6 sm:p-8 lg:p-10 rounded-[16px] border border-[#D8E0DD] min-w-0">
              <div className="flex items-center gap-3.5 mb-7 pb-5 border-b border-[#E5ECE9]">
                <div className="w-10 h-10 bg-[#D9F2EC] text-[#00695C] rounded-[10px] flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-xl font-display font-bold text-[#18211F]">Direct Inquiry</h2>
                  <p className="text-xs text-[#52605C]">Solutions & Enterprise Provisioning</p>
                </div>
              </div>

              {status === 'success' ? (
                <div role="status" className="py-10 text-left space-y-5">
                  <div className="w-12 h-12 bg-[#D1FAE5] text-[#047857] rounded-[12px] flex items-center justify-center">
                    <ShieldCheck className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-display font-bold text-[#18211F] mb-2">
                      Request received
                    </h3>
                    <p className="text-sm sm:text-base text-[#52605C] max-w-md leading-relaxed">
                      Thank you, {formValues.firstName}. A solutions architect will reply to{' '}
                      <strong className="text-[#18211F]">{formValues.email}</strong> shortly.
                    </p>
                  </div>
                  <Button
                    onClick={() => {
                      setStatus('idle');
                      setFormValues({ firstName: '', lastName: '', email: '', company: '', message: '' });
                    }}
                    variant="secondary"
                    size="md"
                  >
                    Send another message
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  {errorMsg && (
                    <div
                      role="alert"
                      className="p-3 rounded-[8px] bg-[#FFDAD6] text-[#410002] text-xs font-medium flex items-center gap-2"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="firstName" className="block text-xs font-semibold text-[#18211F]">
                        First Name
                      </label>
                      <input
                        type="text"
                        id="firstName"
                        value={formValues.firstName}
                        onChange={(e) => setFormValues({ ...formValues, firstName: e.target.value })}
                        required
                        className="w-full h-11 px-3.5 rounded-[8px] border border-[#D8E0DD] bg-[#F7F9F8] focus:bg-white focus:outline-none focus:border-[#00695C] transition-colors text-sm"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="lastName" className="block text-xs font-semibold text-[#18211F]">
                        Last Name
                      </label>
                      <input
                        type="text"
                        id="lastName"
                        value={formValues.lastName}
                        onChange={(e) => setFormValues({ ...formValues, lastName: e.target.value })}
                        required
                        className="w-full h-11 px-3.5 rounded-[8px] border border-[#D8E0DD] bg-[#F7F9F8] focus:bg-white focus:outline-none focus:border-[#00695C] transition-colors text-sm"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="email" className="block text-xs font-semibold text-[#18211F]">
                      Work Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      value={formValues.email}
                      onChange={(e) => setFormValues({ ...formValues, email: e.target.value })}
                      required
                      className="w-full h-11 px-3.5 rounded-[8px] border border-[#D8E0DD] bg-[#F7F9F8] focus:bg-white focus:outline-none focus:border-[#00695C] transition-colors text-sm"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="company" className="block text-xs font-semibold text-[#18211F]">
                      Company Name
                    </label>
                    <input
                      type="text"
                      id="company"
                      value={formValues.company}
                      onChange={(e) => setFormValues({ ...formValues, company: e.target.value })}
                      required
                      className="w-full h-11 px-3.5 rounded-[8px] border border-[#D8E0DD] bg-[#F7F9F8] focus:bg-white focus:outline-none focus:border-[#00695C] transition-colors text-sm"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="message" className="block text-xs font-semibold text-[#18211F]">
                      How can we help?
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      value={formValues.message}
                      onChange={(e) => setFormValues({ ...formValues, message: e.target.value })}
                      required
                      className="w-full p-3.5 rounded-[8px] border border-[#D8E0DD] bg-[#F7F9F8] focus:bg-white focus:outline-none focus:border-[#00695C] transition-colors resize-none text-sm"
                    />
                  </div>

                  <Button type="submit" className="w-full mt-2" size="lg" disabled={status === 'loading'}>
                    <span>{status === 'loading' ? 'Sending...' : 'Send Message'}</span>
                    {status !== 'loading' && <ArrowRight className="w-4 h-4" aria-hidden="true" />}
                  </Button>

                  <p className="text-xs text-[#52605C] text-center pt-1">
                    By submitting this form, you agree to our{' '}
                    <Link to="/privacy" className="font-semibold underline hover:text-[#00695C]">
                      Privacy Policy
                    </Link>
                    .
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
