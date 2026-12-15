import React from 'react';
import {
  Layers,
  ShieldCheck,
  Gauge,
  PhoneCall,
  MessageSquare,
  GitBranch,
  Lock,
  CheckCircle2,
  Clock,
} from 'lucide-react';

export function HomeAdvantages() {
  return (
    <section className="py-20 sm:py-24 lg:py-28 bg-[#F7F9F8] border-b border-[#D8E0DD]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Centered Header */}
        <div className="max-w-2xl mx-auto text-center mb-12 lg:mb-16">
          <p className="text-xs font-mono font-semibold text-[#00695C] tracking-[0.08em] mb-3">
            The DialPulse Advantage
          </p>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#18211F] tracking-tight leading-[1.14] mb-4">
            Built for governed client operations from day one.
          </h2>
          <p className="text-[15px] sm:text-base text-[#52605C] leading-relaxed">
            Replace disconnected dialers, spreadsheets, and personal messaging threads with one structured system designed for accountability.
          </p>
        </div>

        {/* Three-Column Advantage Presentation with Subtle Staggered Rhythm */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-start">
          {/* Column 1: Unified Client Operations */}
          <article className="rounded-[18px] border border-[#D8E0DD] bg-[#FFFFFF] p-6 sm:p-7 flex flex-col">
            <div className="relative isolate overflow-hidden rounded-[14px] bg-[#F7F9F8] border border-[#E5ECE9] p-5 mb-6">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
              >
                <img
                  src="/assets/backgrounds/capabilities-bg.webp"
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-left-top opacity-85 select-none"
                />
                <div className="absolute inset-0 bg-[#F7F9F8]/35" />
              </div>
              <div className="relative z-10">
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="w-10 h-10 rounded-[10px] bg-[#CCE8E1] text-[#00201B] flex items-center justify-center">
                    <Layers className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span className="text-[11px] font-mono text-[#52605C]">01 · Unified Record</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                <div className="rounded-[8px] bg-[#FFFFFF] border border-[#E5ECE9] p-2.5 text-center">
                  <GitBranch className="w-3.5 h-3.5 text-[#00695C] mx-auto mb-1" aria-hidden="true" />
                  <div className="text-[11px] font-semibold text-[#18211F]">Pipeline</div>
                </div>
                <div className="rounded-[8px] bg-[#FFFFFF] border border-[#E5ECE9] p-2.5 text-center">
                  <PhoneCall className="w-3.5 h-3.5 text-[#00695C] mx-auto mb-1" aria-hidden="true" />
                  <div className="text-[11px] font-semibold text-[#18211F]">Calling</div>
                </div>
                <div className="rounded-[8px] bg-[#FFFFFF] border border-[#E5ECE9] p-2.5 text-center">
                  <MessageSquare className="w-3.5 h-3.5 text-[#00695C] mx-auto mb-1" aria-hidden="true" />
                  <div className="text-[11px] font-semibold text-[#18211F]">Messages</div>
                </div>
              </div>
              </div>
            </div>

            <h3 className="text-xl font-display font-bold text-[#18211F] tracking-tight mb-2.5">
              Unified Client Operations
            </h3>
            <p className="text-sm sm:text-[15px] text-[#52605C] leading-relaxed">
              Keep lead records, call dispositions, customer messages, and loan or property pipeline values linked inside one chronological workspace so context is never lost between handoffs.
            </p>
          </article>

          {/* Column 2: Security & Governance (modest editorial vertical offset on md+) */}
          <article className="md:mt-6 rounded-[18px] border border-[#00695C]/25 bg-[#FFFFFF] p-6 sm:p-7 flex flex-col shadow-[0_14px_36px_-22px_rgba(0,32,27,0.16)]">
            <div className="rounded-[14px] bg-[#CCE8E1]/35 border border-[#00695C]/20 p-5 mb-6">
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="w-10 h-10 rounded-[10px] bg-[#00695C] text-white flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                </div>
                <span className="text-[11px] font-mono text-[#00201B]">02 · Policy Guardrails</span>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between rounded-[8px] bg-[#FFFFFF] border border-[#D8E0DD] px-3 py-2 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-medium text-[#18211F]">
                    <Lock className="w-3.5 h-3.5 text-[#00695C]" aria-hidden="true" />
                    <span>Tenant-scoped DB &amp; RBAC</span>
                  </span>
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#047857] shrink-0" aria-hidden="true" />
                </div>
                <div className="flex items-center justify-between rounded-[8px] bg-[#FFFFFF] border border-[#D8E0DD] px-3 py-2 text-xs">
                  <span className="font-medium text-[#18211F]">Pre-dispatch DNC &amp; quiet hours</span>
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#047857] shrink-0" aria-hidden="true" />
                </div>
              </div>
            </div>

            <h3 className="text-xl font-display font-bold text-[#18211F] tracking-tight mb-2.5">
              Security &amp; Governance
            </h3>
            <p className="text-sm sm:text-[15px] text-[#52605C] leading-relaxed">
              Enforce strict per-organization database scoping, 6 role-bounded permission tiers, and server-side TRAI quiet-hour, opt-out, and frequency checks with immutable audit logs.
            </p>
          </article>

          {/* Column 3: Operational Efficiency */}
          <article className="rounded-[18px] border border-[#D8E0DD] bg-[#FFFFFF] p-6 sm:p-7 flex flex-col">
            <div className="relative isolate overflow-hidden rounded-[14px] bg-[#F7F9F8] border border-[#E5ECE9] p-5 mb-6">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
              >
                <img
                  src="/assets/backgrounds/capabilities-bg.webp"
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-right-bottom opacity-85 select-none"
                />
                <div className="absolute inset-0 bg-[#F7F9F8]/35" />
              </div>
              <div className="relative z-10">
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="w-10 h-10 rounded-[10px] bg-[#CCE8E1] text-[#00201B] flex items-center justify-center">
                    <Gauge className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span className="text-[11px] font-mono text-[#52605C]">03 · Daily Velocity</span>
                </div>
                <div className="rounded-[8px] bg-[#FFFFFF] border border-[#E5ECE9] p-3 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[#18211F]">
                      <Clock className="w-3.5 h-3.5 text-[#00695C]" aria-hidden="true" />
                      <span>Follow-up Queue</span>
                    </span>
                    <span className="font-mono text-[11px] text-[#00695C] tabular-nums">Prioritized</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-[#E5ECE9] overflow-hidden">
                    <div className="h-full w-3/4 rounded-full bg-[#00695C]" />
                  </div>
                </div>
              </div>
            </div>

            <h3 className="text-xl font-display font-bold text-[#18211F] tracking-tight mb-2.5">
              Operational Efficiency
            </h3>
            <p className="text-sm sm:text-[15px] text-[#52605C] leading-relaxed">
              Surface uncontacted enquiries, due callbacks, and compliance exceptions automatically so agents spend their shifts speaking with qualified prospects instead of exporting sheets.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
