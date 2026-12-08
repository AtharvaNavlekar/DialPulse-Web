import React from 'react';
import { FileText, Clock, AlertCircle, Shield } from 'lucide-react';

export function TermsHero() {
  return (
    <section className="relative pt-6 pb-12 sm:pt-10 sm:pb-16 bg-surface border-b border-outline-variant/60 overflow-x-clip">
      {/* Subtle architectural background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(0,105,92,0.05),transparent_60%)] pointer-events-none" />
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl">
          {/* Eyebrow and Status */}
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold tracking-wider uppercase font-mono">
              <FileText className="w-3.5 h-3.5 text-primary" />
              TERMS OF SERVICE
            </span>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-800 text-xs font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
              <span>DRAFT FOR LEGAL REVIEW</span>
            </div>

            <span className="text-xs text-on-surface-variant font-mono flex items-center gap-1">
              <Clock className="w-3 h-3 text-on-surface-variant" />
              Effective date: To be confirmed
            </span>

            <span className="text-xs text-on-surface-variant font-mono">
              • Last updated: To be confirmed
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-3xl sm:text-4xl lg:text-[3.25rem] font-display font-bold tracking-tight text-on-surface leading-[1.1] mb-6">
            Clear terms for <br />
            <span className="text-primary">using DialPulse.</span>
          </h1>

          {/* Supporting Copy */}
          <p className="text-base sm:text-lg lg:text-xl text-on-surface-variant leading-relaxed max-w-3xl mb-8">
            These Terms govern access to and use of the DialPulse platform. They are written to make the responsibilities of DialPulse and its customers easier to understand.
          </p>

          {/* Transparency Disclaimer Notice */}
          <div className="p-4 sm:p-5 rounded-2xl bg-surface-container border border-outline-variant/80 flex items-start gap-3.5 max-w-3xl">
            <AlertCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
              <strong className="text-on-surface font-semibold">Pre-Publication Status Notice:</strong> This document represents an engineering-aligned draft reflecting verified product scope, access boundaries, and operational capabilities. Commercial liability terms, legal entity assignments, governing jurisdiction, and statutory warranties are explicitly marked as <span className="font-mono text-amber-800 bg-amber-100/60 px-1 py-0.5 rounded">To be confirmed</span> or <span className="font-mono text-amber-800 bg-amber-100/60 px-1 py-0.5 rounded">Pending legal review</span>.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
