import React, { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { useSEO } from '@/lib/seo/useSEO';
import { MessageSquare, Calendar, ArrowRight, ShieldCheck, Mail } from 'lucide-react';

export default function Contact() {
  useSEO({
    title: 'Contact Sales | DialPulse CRM',
    description: 'Get in touch with the DialPulse team to discuss your enterprise CRM needs, view a product demo, or ask technical questions.',
  });

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    
    // Simulate form submission
    setTimeout(() => {
      setStatus('success');
    }, 1500);
  };

  return (
    <div className="flex flex-col min-h-[calc(100vh-80px)] bg-background">
      <section className="pt-8 pb-14 sm:pt-12 sm:pb-18 md:pt-14 md:pb-20 flex-grow flex items-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-[radial-gradient(ellipse_at_center,rgba(0,105,92,0.04),transparent_60%)] pointer-events-none -translate-x-1/2 -translate-y-1/4" />
        
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            
            <div className="lg:col-span-5 animate-slide-up lg:sticky lg:top-24 min-w-0">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-xs font-bold text-primary mb-6 tracking-wide uppercase">
                <MessageSquare className="w-4 h-4 shrink-0" />
                Contact Solutions Architecture
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-on-surface tracking-tight mb-5 leading-[1.08]">
                Let's talk about your <br className="hidden md:block"/>
                <span className="text-primary">workflow.</span>
              </h1>
              <p className="text-base sm:text-lg text-on-surface-variant leading-relaxed mb-8 max-w-lg">
                Whether you have questions about our zero-trust security architecture, need a customized demo, or want to discuss enterprise tenant provisioning, our team is ready.
              </p>
              
              <div className="space-y-4 hidden lg:block max-w-md">
                <div className="bg-surface-container-lowest rounded-2xl border border-outline-variant p-6 shadow-sm flex items-start gap-4 hover:border-primary/30 transition-colors">
                  <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                    <Calendar className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-on-surface mb-1">Technical Demos</h3>
                    <p className="text-sm text-on-surface-variant leading-relaxed">See DialPulse in action with a walkthrough tailored to your organization's compliance boundaries.</p>
                  </div>
                </div>

                <div className="bg-surface-container-lowest rounded-2xl border border-outline-variant p-6 shadow-sm flex items-start gap-4 hover:border-primary/30 transition-colors">
                  <div className="w-11 h-11 rounded-xl bg-surface-container-high border border-outline-variant flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-5 h-5 text-on-surface" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-on-surface mb-1">Security Architecture</h3>
                    <p className="text-sm text-on-surface-variant leading-relaxed">Request architectural specifications, tenant isolation whitepapers, and technical data flow documentation.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 bg-surface p-6 sm:p-8 lg:p-10 rounded-3xl border border-outline-variant shadow-[0_32px_64px_-16px_rgba(0,0,0,0.05)] animate-fade-in delay-150 min-w-0">
              <div className="flex items-center gap-3.5 mb-7 pb-6 border-b border-outline-variant/50">
                 <div className="w-11 h-11 bg-surface-container-high rounded-xl flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-on-surface" />
                 </div>
                 <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-on-surface">Direct Inquiry</h3>
                    <p className="text-xs text-on-surface-variant font-mono">SECURE SUBMISSION</p>
                 </div>
              </div>

              {status === 'success' ? (
                <div className="text-center py-12 sm:py-16">
                  <div className="w-20 h-20 bg-success/20 text-success rounded-2xl flex items-center justify-center mx-auto mb-6 border border-success/30">
                    <ShieldCheck className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-display font-bold text-on-surface mb-3">Request Received</h3>
                  <p className="text-base sm:text-lg text-on-surface-variant mb-8 max-w-md mx-auto leading-relaxed">Thank you for reaching out. A solutions architect from our enterprise team will be in touch with you shortly.</p>
                  <Button onClick={() => setStatus('idle')} variant="tonal" size="lg" className="h-12 px-7">Send another message</Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label htmlFor="firstName" className="block text-xs sm:text-sm font-bold text-on-surface uppercase tracking-wide">First Name</label>
                      <input 
                        type="text" 
                        id="firstName" 
                        required
                        className="w-full px-4 py-3 rounded-xl border border-outline-variant bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all text-sm sm:text-base"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="lastName" className="block text-xs sm:text-sm font-bold text-on-surface uppercase tracking-wide">Last Name</label>
                      <input 
                        type="text" 
                        id="lastName" 
                        required
                        className="w-full px-4 py-3 rounded-xl border border-outline-variant bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all text-sm sm:text-base"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label htmlFor="email" className="block text-xs sm:text-sm font-bold text-on-surface uppercase tracking-wide">Work Email</label>
                    <input 
                      type="email" 
                      id="email" 
                      required
                      className="w-full px-4 py-3 rounded-xl border border-outline-variant bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all text-sm sm:text-base"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="company" className="block text-xs sm:text-sm font-bold text-on-surface uppercase tracking-wide">Company Name</label>
                    <input 
                      type="text" 
                      id="company" 
                      required
                      className="w-full px-4 py-3 rounded-xl border border-outline-variant bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all text-sm sm:text-base"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label htmlFor="message" className="block text-xs sm:text-sm font-bold text-on-surface uppercase tracking-wide">How can we help?</label>
                    <textarea 
                      id="message" 
                      rows={4}
                      required
                      className="w-full px-4 py-3 rounded-xl border border-outline-variant bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none text-sm sm:text-base"
                    ></textarea>
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full mt-2 h-12 text-base" 
                    size="lg"
                    disabled={status === 'loading'}
                  >
                    {status === 'loading' ? 'Sending...' : 'Send Message'}
                    {status !== 'loading' && <ArrowRight className="w-4 h-4 ml-2" />}
                  </Button>
                  
                  <p className="text-sm text-on-surface-variant text-center pt-2">
                    By submitting this form, you agree to our <a href="/privacy" className="font-bold underline hover:text-primary transition-colors">Privacy Policy</a>.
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
