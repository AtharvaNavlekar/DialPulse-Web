import React from 'react';
import { Link } from 'react-router-dom';
import { Database, ShieldCheck, KeyRound, ArrowRight } from 'lucide-react';

export const PROOF_METRICS = [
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
    label: 'ACCESSIBILITY TARGET',
    value: 'WCAG 2.2 AA',
    detail: 'Internal design-token contrast and keyboard navigation verification',
  },
  {
    label: 'DATA ISOLATION',
    value: 'Tenant-Scoped',
    detail: 'Strict per-organization database isolation and RBAC',
  },
];

const ARCHITECTURAL_PILLARS = [
  {
    icon: Database,
    title: 'Tenant-Scoped Data Boundaries',
    desc: 'Every query, lead list, communication log, and export executes inside the authenticated organization boundary.',
  },
  {
    icon: KeyRound,
    title: 'Canonical Role Permission Profiles',
    desc: 'Six structured role tiers enforce least-privilege visibility across company, managed teams, branch, and individual record scopes.',
  },
  {
    icon: ShieldCheck,
    title: 'Deterministic Outreach Auditability',
    desc: 'Allowed and blocked pre-dispatch compliance checks record timestamped entries to the tenant activity log.',
  },
];

export function HomeTrustSection() {
  return (
    <section className="py-20 sm:py-24 lg:py-28 bg-[#F7F9F8] border-b border-[#D8E0DD]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Centered Header */}
        <div className="max-w-2xl mx-auto text-center mb-12 lg:mb-14">
          <p className="text-xs font-mono font-semibold text-[#00695C] tracking-[0.08em] mb-3">
            Architecture &amp; Platform Trust
          </p>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#18211F] tracking-tight leading-[1.14] mb-4">
            Transparent multi-tenant engineering, verified in practice.
          </h2>
          <p className="text-[15px] sm:text-base text-[#52605C] leading-relaxed">
            Built around clear tenant boundaries, role enforcement, and accessible Material Design 3 interfaces rather than opaque black-box tooling.
          </p>
        </div>

        {/* Hairline-Divided Architectural Proof Strip (reusing PROOF_METRICS) */}
        <div className="rounded-[16px] border border-[#D8E0DD] bg-[#FFFFFF] overflow-hidden grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-[#E5ECE9]">
          {PROOF_METRICS.map((metric, idx) => (
            <div
              key={metric.label}
              className={`p-6 flex flex-col justify-between ${
                idx >= 2 ? 'sm:border-t lg:border-t-0 border-[#E5ECE9]' : ''
              } ${idx % 2 === 1 ? 'sm:border-l lg:border-l-0 border-[#E5ECE9]' : ''}`}
            >
              <span className="text-[11px] font-mono font-semibold text-[#52605C] tracking-wider">
                {metric.label}
              </span>
              <div className="font-display font-bold text-2xl sm:text-[1.85rem] text-[#18211F] tabular-nums tracking-tight mt-2.5">
                {metric.value}
              </div>
              <p className="text-xs sm:text-[13px] text-[#52605C] mt-2 leading-relaxed">
                {metric.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Documented Architectural Strengths */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
          {ARCHITECTURAL_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="rounded-[14px] border border-[#D8E0DD] bg-[#FFFFFF] p-5 sm:p-6"
              >
                <div className="w-9 h-9 rounded-[9px] bg-[#CCE8E1] text-[#00201B] flex items-center justify-center mb-3.5">
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </div>
                <h3 className="text-base font-display font-bold text-[#18211F] tracking-tight mb-1.5">
                  {pillar.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#52605C] leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-8 text-center">
          <Link
            to="/security"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#00695C] hover:text-[#004D40]"
          >
            <span>Read the security &amp; isolation architecture overview</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
