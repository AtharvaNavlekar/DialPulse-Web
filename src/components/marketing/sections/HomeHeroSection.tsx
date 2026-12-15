import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { HeroMockup } from '@/components/marketing/mockups/HeroMockup';
import { trackEvent } from '@/lib/analytics';

export function HomeHeroSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative isolate overflow-hidden bg-[#FFFFFF] pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24 border-b border-[#D8E0DD]">
      {/* Layer 1: Supplied DialPulse Hero Atmospheric Landscape framed near natural 16:9 proportions */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[660px] sm:h-[780px] lg:h-[880px] xl:h-[980px] -z-10 overflow-hidden bg-[#F7F9F8]"
      >
        <img
          src="/assets/backgrounds/hero-bg.webp"
          alt=""
          aria-hidden="true"
          loading="eager"
          decoding="async"
          fetchPriority="high"
          className="w-full h-full object-cover object-[center_70%] sm:object-bottom select-none"
        />
        {/* Layer 2: Subtle top edge & center-sky readability veil without obscuring left/right landscape */}
        <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#FFFFFF]/50 to-transparent" />
        <div
          className="absolute inset-x-0 top-0 h-[400px] sm:h-[440px]"
          style={{
            background:
              'radial-gradient(ellipse 46% 60% at 50% 28%, rgba(255, 255, 255, 0.42) 0%, rgba(255, 255, 255, 0.12) 60%, rgba(255, 255, 255, 0) 100%)',
          }}
        />
        {/* Smooth atmospheric transition into the clean white canvas behind the lower dashboard & next section */}
        <div className="absolute inset-x-0 bottom-0 h-32 sm:h-40 bg-gradient-to-t from-[#FFFFFF] via-[#FFFFFF]/75 to-transparent" />
      </div>

      {/* Layer 3: Interactive Hero Copy & Floating CRM Dashboard */}
      <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Centered Enterprise SaaS Hero Content (720-860px measure) */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.2, 0, 0, 1] }}
          className="max-w-[860px] mx-auto text-center"
        >
          <p className="text-xs font-mono font-semibold text-[#00695C] tracking-[0.08em] mb-4">
            Client Operations · Telecalling &amp; Compliance CRM
          </p>

          <h1 className="text-[clamp(2.05rem,4.1vw,3.35rem)] font-display font-extrabold text-[#18211F] tracking-[-0.03em] leading-[1.08] mb-5">
            <span className="block">Every customer conversation.</span>{' '}
            <span className="block text-[#00695C] mt-1">One governed workspace.</span>
          </h1>

          <p className="text-[15px] sm:text-[17px] text-[#52605C] leading-[1.65] max-w-[660px] mx-auto mb-7">
            Built for high-density sales teams across real estate, lending, education, and financial services. DialPulse unifies role-scoped lead pipelines, calling dispositions, Messages, and pre-dispatch compliance checks in one fast interface.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5">
            <a
              href="#demo-request"
              onClick={() => trackEvent('hero_cta_click', { cta: 'request_architecture_demo' })}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] h-12 px-7 rounded-[10px] bg-[#00695C] hover:bg-[#005449] text-white font-semibold text-sm sm:text-[15px] shadow-[0_8px_20px_-8px_rgba(0,105,92,0.55)] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Request Architecture Demo</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
            <Link
              to="/product"
              onClick={() => trackEvent('hero_cta_click', { cta: 'explore_product_architecture' })}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] h-12 px-7 rounded-[10px] bg-[#FFFFFF] hover:bg-[#F1F5F3] text-[#18211F] border border-[#D8E0DD] font-semibold text-sm sm:text-[15px] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Explore Product Architecture</span>
            </Link>
          </div>

          <div className="mt-6 flex flex-col sm:flex-row sm:flex-wrap items-center justify-center gap-y-1.5 sm:gap-x-3 text-xs sm:text-[13px] text-[#52605C]">
            <span>Multi-tenant PostgreSQL isolation</span>
            <span className="hidden sm:inline text-[#00695C]/50" aria-hidden="true">·</span>
            <span>TRAI quiet-hours &amp; DNC guardrails</span>
            <span className="hidden sm:inline text-[#00695C]/50" aria-hidden="true">·</span>
            <span>Light &amp; Dark M3 workspace themes</span>
          </div>
        </motion.div>

        {/* Floating Interactive CRM Dashboard Showcase (80-90% width, max 1150px, zero scale()) */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.06, ease: [0.2, 0, 0, 1] }}
          className="mt-10 sm:mt-12 lg:mt-14 max-w-[1150px] mx-auto w-full"
        >
          <div className="rounded-[20px] p-2.5 sm:p-4 bg-[#FFFFFF]/90 border border-[#D8E0DD] shadow-[0_28px_70px_-28px_rgba(0,32,27,0.18)]">
            <HeroMockup />
          </div>
          <p className="mt-3.5 text-center text-xs text-[#52605C]">
            Illustrative workspace preview using sample Apex Realty records · Switch roles, themes, attention filters, and periods directly above.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
