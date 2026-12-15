import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  GitBranch,
  PhoneCall,
  MessageSquare,
  BarChart3,
  ShieldCheck,
  CheckCircle2,
  XCircle,
  Clock,
} from 'lucide-react';
import { INITIAL_KANBAN_LEADS, evaluateComplianceScenario } from '@/lib/workspacePreview';
import { FeatureIndex } from '@/components/marketing/sections/FeatureIndex';
import { trackEvent } from '@/lib/analytics';

const STAGES: Array<'New' | 'Contacted' | 'Qualified'> = ['New', 'Contacted', 'Qualified'];

export function HomeCapabilitiesMosaic() {
  const [selectedCapability, setSelectedCapability] = useState<number>(0);
  const workbenchRef = useRef<HTMLDivElement>(null);

  const complianceSample = evaluateComplianceScenario('allowed');

  const handleInspectCapability = (index: number, label: string) => {
    setSelectedCapability(index);
    trackEvent('feature_view', { capability: label, source: 'home_mosaic' });
    workbenchRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

  return (
    <section className="py-20 sm:py-24 lg:py-28 bg-[#FFFFFF] border-b border-[#D8E0DD]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Centered Section Lead-In */}
        <div className="max-w-2xl mx-auto text-center mb-12 lg:mb-14">
          <p className="text-xs font-mono font-semibold text-[#00695C] tracking-[0.08em] mb-3">
            Platform Capabilities
          </p>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#18211F] tracking-tight leading-[1.14] mb-4">
            Engineered for daily sales execution without tab fatigue.
          </h2>
          <p className="text-[15px] sm:text-base text-[#52605C] leading-relaxed">
            Move between lead pipelines, calling logs, Messages, performance reports, and policy enforcement inside one coherent Material 3 workspace.
          </p>
        </div>

        {/* 12-Column Asymmetric Capability Mosaic */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 lg:gap-6">
          {/* Featured 6-col x 2-row Panel: Leads & Pipeline Management */}
          <article className="relative isolate overflow-hidden md:col-span-2 lg:col-span-6 lg:row-span-2 rounded-[18px] border border-[#D8E0DD] bg-[#F7F9F8] p-6 sm:p-7 flex flex-col justify-between gap-6">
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
              <div className="absolute inset-0 bg-gradient-to-br from-[#F7F9F8]/55 via-[#FFFFFF]/45 to-[#F7F9F8]/65" />
            </div>

            <div className="relative z-10">
              <div className="flex items-center justify-between gap-3 mb-4">
                <div className="inline-flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-[10px] bg-[#CCE8E1] text-[#00201B] flex items-center justify-center shrink-0">
                    <GitBranch className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-mono font-semibold text-[#00695C]">
                    01. Core Module
                  </span>
                </div>
                <Link
                  to="/features/leads"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#00695C] hover:text-[#004D40] whitespace-nowrap"
                >
                  <span>Lead Management</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>

              <h3 className="text-xl sm:text-2xl font-display font-bold text-[#18211F] tracking-tight mb-2">
                Leads &amp; Pipeline Management
              </h3>
              <p className="text-sm sm:text-[15px] text-[#52605C] leading-relaxed max-w-xl">
                Role-scoped lead lists and Kanban boards with keyboard-accessible stage updates, ownership accountability, and estimated deal values.
              </p>
            </div>

            {/* Compact Data-Backed Pipeline Preview */}
            <div className="relative z-10 rounded-[14px] border border-[#D8E0DD] bg-[#FFFFFF] overflow-hidden shadow-[0_6px_18px_-12px_rgba(0,32,27,0.12)]">
              <div className="px-4 py-2.5 border-b border-[#E5ECE9] bg-[#F1F5F3]/70 flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-[#18211F]">Pipeline Stage Snapshot</span>
                <span className="font-mono text-[11px] text-[#52605C] tabular-nums">
                  {INITIAL_KANBAN_LEADS.length} illustrative leads
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#E5ECE9]">
                {STAGES.map((stage) => {
                  const stageLeads = INITIAL_KANBAN_LEADS.filter((l) => l.stage === stage);
                  return (
                    <div key={stage} className="p-3.5 space-y-2.5 min-w-0">
                      <div className="flex items-center justify-between text-xs pb-1.5 border-b border-[#F1F5F3]">
                        <span className="font-semibold text-[#18211F]">{stage}</span>
                        <span className="font-mono text-[11px] text-[#52605C] tabular-nums">
                          {stageLeads.length}
                        </span>
                      </div>
                      <div className="space-y-2">
                        {stageLeads.slice(0, 2).map((lead) => (
                          <div
                            key={lead.id}
                            className="p-2.5 rounded-[10px] bg-[#F7F9F8] border border-[#E5ECE9]"
                          >
                            <div className="flex items-start justify-between gap-2">
                              <span className="text-xs font-semibold text-[#18211F] truncate">
                                {lead.name}
                              </span>
                              <span className="text-[11px] font-mono font-semibold text-[#00695C] tabular-nums shrink-0">
                                {lead.value}
                              </span>
                            </div>
                            <div className="text-[11px] text-[#52605C] truncate mt-0.5">
                              {lead.contact}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#E5ECE9] border-t border-[#E5ECE9] bg-[#F7F9F8] text-[11px]">
                <div className="px-3.5 py-2.5">
                  <div className="font-mono text-[10px] uppercase tracking-[0.06em] text-[#52605C]">
                    Views
                  </div>
                  <div className="font-semibold text-[#18211F] mt-0.5">
                    List &amp; Kanban Board
                  </div>
                </div>
                <div className="px-3.5 py-2.5">
                  <div className="font-mono text-[10px] uppercase tracking-[0.06em] text-[#52605C]">
                    Access Control
                  </div>
                  <div className="font-semibold text-[#18211F] mt-0.5">
                    Role-Scoped Visibility
                  </div>
                </div>
                <div className="px-3.5 py-2.5">
                  <div className="font-mono text-[10px] uppercase tracking-[0.06em] text-[#52605C]">
                    Ingestion
                  </div>
                  <div className="font-semibold text-[#18211F] mt-0.5">
                    Validated CSV Deduplication
                  </div>
                </div>
              </div>
            </div>

            <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 pt-1">
              <span className="text-xs text-[#52605C]">
                Supports list view, Kanban board, and CSV import deduplication
              </span>
              <button
                type="button"
                onClick={() => handleInspectCapability(0, 'leads_pipeline')}
                className="inline-flex items-center gap-1.5 min-h-[40px] px-4 rounded-[8px] bg-[#FFFFFF] hover:bg-[#F1F5F3] border border-[#D8E0DD] text-xs font-semibold text-[#18211F] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Open interactive board</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#00695C]" aria-hidden="true" />
              </button>
            </div>
          </article>

          {/* Top Middle (3 cols): Calling & Dispositions */}
          <article className="lg:col-span-3 rounded-[18px] border border-[#D8E0DD] bg-[#FFFFFF] p-5 flex flex-col justify-between gap-4">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="w-8 h-8 rounded-[9px] bg-[#F1F5F3] text-[#00695C] flex items-center justify-center shrink-0">
                  <PhoneCall className="w-4 h-4" aria-hidden="true" />
                </div>
                <Link
                  to="/features/calls"
                  className="text-xs font-semibold text-[#00695C] hover:text-[#004D40] whitespace-nowrap"
                >
                  Details →
                </Link>
              </div>
              <h3 className="text-base font-display font-bold text-[#18211F] tracking-tight mb-1.5">
                Calling &amp; Dispositions
              </h3>
              <p className="text-xs sm:text-[13px] text-[#52605C] leading-relaxed">
                In-browser call logging with structured outcomes, callback reminders, and compliance verification.
              </p>
            </div>

            {/* Compact Call Disposition Preview */}
            <div className="rounded-[12px] border border-[#E5ECE9] bg-[#F7F9F8] p-3 space-y-2">
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-semibold text-[#18211F] truncate">Vikram Malhotra</span>
                <span className="font-mono text-[#00695C] tabular-nums shrink-0">04m 18s</span>
              </div>
              <div className="text-[11px] text-[#52605C]">
                Outcome: Follow-up scheduled
              </div>
              <div className="pt-2 border-t border-[#E5ECE9] flex items-center justify-between text-[11px] text-[#52605C]">
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3 h-3 text-[#00695C]" aria-hidden="true" />
                  <span>Next callback: 11:00 am</span>
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => handleInspectCapability(1, 'calling_dispositions')}
              className="w-full min-h-[40px] px-3 rounded-[8px] bg-[#F7F9F8] hover:bg-[#F1F5F3] border border-[#D8E0DD] text-xs font-semibold text-[#18211F] transition-colors cursor-pointer text-left flex items-center justify-between"
            >
              <span>Inspect calling flow</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#00695C] shrink-0" aria-hidden="true" />
            </button>
          </article>

          {/* Top Right (3 cols): Messages Inbox */}
          <article className="lg:col-span-3 rounded-[18px] border border-[#D8E0DD] bg-[#F7F9F8] p-5 flex flex-col justify-between gap-4">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="w-8 h-8 rounded-[9px] bg-[#CCE8E1] text-[#00201B] flex items-center justify-center shrink-0">
                  <MessageSquare className="w-4 h-4" aria-hidden="true" />
                </div>
                <Link
                  to="/features/messaging"
                  className="text-xs font-semibold text-[#00695C] hover:text-[#004D40] whitespace-nowrap"
                >
                  Details →
                </Link>
              </div>
              <h3 className="text-base font-display font-bold text-[#18211F] tracking-tight mb-1.5">
                Messages Inbox
              </h3>
              <p className="text-xs sm:text-[13px] text-[#52605C] leading-relaxed">
                Unified customer conversations and call timelines in one tenant-isolated workspace.
              </p>
            </div>

            {/* Compact Messages Thread Preview */}
            <div className="rounded-[12px] border border-[#D8E0DD] bg-[#FFFFFF] p-3 space-y-2">
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-semibold text-[#18211F] truncate">Dr. Sunita Nambiar</span>
                <span className="text-[#047857] font-semibold shrink-0">DNC Clear</span>
              </div>
              <p className="text-[11px] text-[#52605C] leading-snug line-clamp-2">
                &ldquo;Received, thank you. Can we review the tenure options tomorrow at 11 am?&rdquo;
              </p>
              <div className="text-[10px] font-mono text-[#52605C] tabular-nums">
                Logged to audit trail · 04:33 pm
              </div>
            </div>

            <button
              type="button"
              onClick={() => handleInspectCapability(2, 'messages_inbox')}
              className="w-full min-h-[40px] px-3 rounded-[8px] bg-[#FFFFFF] hover:bg-[#F1F5F3] border border-[#D8E0DD] text-xs font-semibold text-[#18211F] transition-colors cursor-pointer text-left flex items-center justify-between"
            >
              <span>Inspect inbox view</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#00695C] shrink-0" aria-hidden="true" />
            </button>
          </article>

          {/* Bottom Middle (3 cols): Reports & Intelligence */}
          <article className="relative isolate overflow-hidden lg:col-span-3 rounded-[18px] border border-[#D8E0DD] bg-[#F7F9F8] p-5 flex flex-col justify-between gap-4">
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
                className="w-full h-full object-cover object-right-bottom opacity-80 select-none"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-[#F7F9F8]/80 via-[#F7F9F8]/50 to-[#F7F9F8]/35" />
            </div>

            <div className="relative z-10">
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="w-8 h-8 rounded-[9px] bg-[#FFFFFF] border border-[#D8E0DD] text-[#00695C] flex items-center justify-center shrink-0">
                  <BarChart3 className="w-4 h-4" aria-hidden="true" />
                </div>
                <Link
                  to="/features/reports"
                  className="text-xs font-semibold text-[#00695C] hover:text-[#004D40] whitespace-nowrap"
                >
                  Details →
                </Link>
              </div>
              <h3 className="text-base font-display font-bold text-[#18211F] tracking-tight mb-1.5">
                Reports &amp; Intelligence
              </h3>
              <p className="text-xs sm:text-[13px] text-[#52605C] leading-relaxed">
                Tabular pipeline snapshots, period comparisons, and bar-or-table reporting scoped by role.
              </p>
            </div>

            {/* Compact Tabular Report Preview */}
            <div className="relative z-10 rounded-[12px] border border-[#D8E0DD] bg-[#FFFFFF] p-3 space-y-2.5">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-[11px] font-medium text-[#52605C]">Open Pipeline</span>
                <span className="text-sm font-display font-bold text-[#18211F] tabular-nums">
                  ₹5.00 Cr
                </span>
              </div>
              <div className="space-y-1.5">
                {[
                  { label: 'New', pct: 40 },
                  { label: 'Contacted', pct: 30 },
                  { label: 'Qualified', pct: 18 },
                ].map((bar) => (
                  <div key={bar.label} className="flex items-center gap-2 text-[10px]">
                    <span className="w-14 text-[#52605C] truncate">{bar.label}</span>
                    <div className="flex-1 h-1.5 rounded-full bg-[#E5ECE9] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#00695C]"
                        style={{ width: `${bar.pct * 2}%` }}
                      />
                    </div>
                    <span className="font-mono text-[#18211F] tabular-nums w-7 text-right">
                      {bar.pct}%
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => handleInspectCapability(3, 'reports_intelligence')}
              className="relative z-10 w-full min-h-[40px] px-3 rounded-[8px] bg-[#FFFFFF] hover:bg-[#F1F5F3] border border-[#D8E0DD] text-xs font-semibold text-[#18211F] transition-colors cursor-pointer text-left flex items-center justify-between"
            >
              <span>Inspect reporting</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#00695C] shrink-0" aria-hidden="true" />
            </button>
          </article>

          {/* Bottom Right (3 cols): Compliance Engine */}
          <article className="lg:col-span-3 rounded-[18px] border border-[#00695C]/25 bg-[#CCE8E1]/35 p-5 flex flex-col justify-between gap-4">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="w-8 h-8 rounded-[9px] bg-[#00695C] text-white flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                </div>
                <Link
                  to="/features/compliance"
                  className="text-xs font-semibold text-[#00201B] hover:text-[#00695C] whitespace-nowrap"
                >
                  Details →
                </Link>
              </div>
              <h3 className="text-base font-display font-bold text-[#00201B] tracking-tight mb-1.5">
                Compliance Engine
              </h3>
              <p className="text-xs sm:text-[13px] text-[#18211F]/80 leading-relaxed">
                Pre-dispatch evaluation for DNC registries, TRAI quiet-hour cutoffs, and rolling 24h caps.
              </p>
            </div>

            {/* Compact Pre-Dispatch Evaluation Preview */}
            <div className="rounded-[12px] border border-[#00695C]/20 bg-[#FFFFFF] p-3 space-y-1.5">
              {complianceSample.steps.map((step) => (
                <div key={step.id} className="flex items-center justify-between gap-2 text-[11px]">
                  <span className="inline-flex items-center gap-1.5 text-[#18211F] truncate">
                    {step.status === 'pass' ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#047857] shrink-0" aria-hidden="true" />
                    ) : (
                      <XCircle className="w-3.5 h-3.5 text-[#BA1A1A] shrink-0" aria-hidden="true" />
                    )}
                    <span className="truncate">{step.title}</span>
                  </span>
                  <span className="font-mono text-[10px] font-semibold text-[#047857] shrink-0">
                    Pass
                  </span>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => handleInspectCapability(4, 'compliance_engine')}
              className="w-full min-h-[40px] px-3 rounded-[8px] bg-[#00695C] hover:bg-[#005449] text-white text-xs font-semibold transition-colors cursor-pointer text-left flex items-center justify-between"
            >
              <span>Test policy checks</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </button>
          </article>
        </div>

        {/* Preserved Interactive Capability Workbench (synchronized with mosaic clicks) */}
        <div
          ref={workbenchRef}
          className="mt-12 lg:mt-16 pt-10 lg:pt-12 border-t border-[#E5ECE9]"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
            <div>
              <p className="text-xs font-mono font-semibold text-[#00695C] tracking-[0.06em] mb-1">
                Interactive Capability Explorer
              </p>
              <h3 className="text-xl sm:text-2xl font-display font-bold text-[#18211F] tracking-tight">
                Try each module in detail
              </h3>
            </div>
            <Link
              to="/features"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#00695C] hover:text-[#004D40] whitespace-nowrap shrink-0"
            >
              <span>Explore full features hub</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <FeatureIndex
            activeTab={selectedCapability}
            onTabChange={setSelectedCapability}
          />
        </div>
      </div>
    </section>
  );
}
