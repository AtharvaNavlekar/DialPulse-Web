import { ArrowRight, Calendar, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { trackEvent } from '@/lib/analytics';

export function PricingHero() {
  return (
    <section className="pt-10 pb-14 sm:pt-14 sm:pb-16 px-4 sm:px-6 lg:px-8 border-b border-[#D8E0DD] bg-[#F7F9F8]">
      <div className="max-w-5xl mx-auto">
        <div className="text-center max-w-3xl mx-auto space-y-5">
          {/* Clean Mono Kicker */}
          <p className="text-xs font-mono font-semibold text-[#00695C] uppercase tracking-wider">
            Commercial Architecture
          </p>

          {/* Headline */}
          <h1 className="text-3xl sm:text-4xl lg:text-[3.1rem] font-display font-extrabold text-[#18211F] tracking-[-0.03em] leading-[1.08]">
            Choose the setup that fits <br className="hidden sm:block" />
            <span className="text-[#00695C]">the way your team works.</span>
          </h1>

          {/* Supporting Copy */}
          <p className="text-base sm:text-lg text-[#52605C] leading-relaxed max-w-2xl mx-auto">
            DialPulse aligns pricing to team size, communication volume, automation depth, compliance requirements, and operational complexity. No forced bundles or opaque software lock-ins.
          </p>

          {/* Included Pillars — Clean Editorial Meta Line */}
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-xs font-medium text-[#52605C] pt-1">
            <span>CRM &amp; Pipeline</span>
            <span className="text-[#D8E0DD]" aria-hidden="true">·</span>
            <span>WebRTC Calling</span>
            <span className="text-[#D8E0DD]" aria-hidden="true">·</span>
            <span>Compliance Controls</span>
            <span className="text-[#D8E0DD]" aria-hidden="true">·</span>
            <span>Role-Scoped Reports</span>
            <span className="text-[#D8E0DD]" aria-hidden="true">·</span>
            <span>Tenant Isolation</span>
          </div>

          {/* Commercial Transparency Note */}
          <div className="pt-2 max-w-2xl mx-auto">
            <div className="p-4 rounded-[12px] bg-[#FEF3C7]/60 border border-[#FDE68A] flex items-start gap-3 text-left">
              <div className="p-1.5 rounded-[8px] bg-[#FEF3C7] text-[#B45309] shrink-0 mt-0.5">
                <Lock className="w-4 h-4" aria-hidden="true" />
              </div>
              <div className="text-xs text-[#18211F] leading-relaxed space-y-1 min-w-0">
                <span className="font-semibold text-[#92400E] block font-mono uppercase tracking-wider text-[11px]">
                  Commercial Notice · Public Pricing Under Review
                </span>
                <p className="text-[#52605C]">
                  Public self-serve pricing figures are currently undergoing final operational validation to ensure carrier pass-through rates and compliance costs are fully transparent. Standard commercial quotes are provisioned directly through our architecture review.
                </p>
              </div>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 pt-2">
            <Link
              to="/contact"
              onClick={() => trackEvent('get_started_click', { source: 'pricing_hero' })}
              className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 h-11 px-6 rounded-[8px] bg-[#00695C] hover:bg-[#005449] text-white text-sm font-semibold transition-colors whitespace-nowrap"
            >
              <span>Book Architecture Review</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <a
              href="#plan-comparison"
              onClick={() => trackEvent('comparison_expand', { source: 'hero_link' })}
              className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 h-11 px-6 rounded-[8px] bg-white border border-[#D8E0DD] hover:bg-[#F1F5F3] text-[#18211F] text-sm font-semibold transition-colors whitespace-nowrap"
            >
              <Calendar className="w-4 h-4 text-[#52605C]" aria-hidden="true" />
              <span>Compare Full Feature Tiers</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
