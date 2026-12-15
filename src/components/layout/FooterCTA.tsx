/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { footerNavigation } from '@/config/navigation';

export function FooterCTA() {
  const { ctaPanel } = footerNavigation;
  const { pathname } = useLocation();
  const showHomeAtmosphere = pathname === '/';

  return (
    <div className="w-full bg-[#004F46] text-[#F1F5F3] relative isolate overflow-hidden py-14 md:py-20 border-b border-[#34403C]">
      {showHomeAtmosphere && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
        >
          <img
            src="/assets/backgrounds/cta-bg.webp"
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover object-center select-none"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#004F46]/35 via-[#004F46]/18 to-[#004F46]/42" />
        </div>
      )}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mx-auto text-center space-y-5">
          <p className="text-xs font-mono font-medium tracking-wider text-[#A3F2E4]">
            Client Operations Architecture
          </p>

          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-display font-bold text-white tracking-tight leading-[1.12]">
            {ctaPanel.headline}
          </h2>

          <p className="text-base sm:text-lg text-[#D9F2EC] leading-relaxed max-w-2xl mx-auto">
            {ctaPanel.supportingText}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-3">
            <Link
              to={ctaPanel.primaryButton.href}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] h-11 px-6 rounded-[8px] bg-[#80D5C4] text-[#003830] font-semibold text-sm hover:bg-[#A3F2E4] transition-colors whitespace-nowrap shrink-0"
            >
              <span>{ctaPanel.primaryButton.label}</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </Link>

            <Link
              to={ctaPanel.secondaryButton.href}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] h-11 px-6 rounded-[8px] bg-transparent border border-[#80D5C4]/50 text-white font-semibold text-sm hover:bg-white/10 transition-colors whitespace-nowrap shrink-0"
            >
              <span>{ctaPanel.secondaryButton.label}</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
