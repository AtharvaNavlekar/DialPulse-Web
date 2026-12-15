import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Upload,
  CheckCircle2,
  Clock,
  AlertTriangle,
} from 'lucide-react';
import { PipelineMockup } from '@/components/marketing/mockups/PipelineMockup';
import { OmnichannelMockup } from '@/components/marketing/mockups/OmnichannelMockup';
import { AnalyticsMockup } from '@/components/marketing/mockups/AnalyticsMockup';
import { WORKSPACE_ROLE_PRESETS } from '@/lib/workspacePreview';

interface LifecycleStage {
  id: string;
  num: string;
  title: string;
  summary: string;
  routeHref: string;
  routeLabel: string;
}

const LIFECYCLE_STAGES: LifecycleStage[] = [
  {
    id: 'capture',
    num: '01.',
    title: 'Capture customer enquiries',
    summary:
      'Ingest web enquiries and bulk CSV lead files with phone validation, tenant field mapping, and deduplication checks before records enter active queues.',
    routeHref: '/features/imports-exports',
    routeLabel: 'Inspect imports & lead capture',
  },
  {
    id: 'qualify',
    num: '02.',
    title: 'Qualify and organize leads',
    summary:
      'Assign enquiries to the right branch or agent scope and track estimated deal values across structured Kanban and list pipeline stages.',
    routeHref: '/features/leads',
    routeLabel: 'Inspect lead management',
  },
  {
    id: 'communicate',
    num: '03.',
    title: 'Execute customer communications',
    summary:
      'Place calls, record structured dispositions, and send compliant Messages follow-ups while pre-dispatch DNC and quiet-hour checks run automatically.',
    routeHref: '/features/calls',
    routeLabel: 'Inspect calling & messaging',
  },
  {
    id: 'followups',
    num: '04.',
    title: 'Manage follow-ups and pipeline progress',
    summary:
      'Keep every due callback and uncontacted enquiry visible inside each role’s Requires Attention queue so opportunities advance on schedule.',
    routeHref: '/solutions/follow-up-control',
    routeLabel: 'Inspect follow-up control',
  },
  {
    id: 'govern',
    num: '05.',
    title: 'Review governance and reporting',
    summary:
      'Audit period-over-period pipeline conversion, calling output, and policy enforcement decisions using tabular reports scoped to each leadership tier.',
    routeHref: '/features/reports',
    routeLabel: 'Inspect reporting & audit',
  },
];

function StageVisualization({ stageId }: { stageId: string }) {
  if (stageId === 'capture') {
    const sampleRows = [
      { name: 'Dr. Sunita Nambiar', source: 'Web Enquiry', phone: '+91 98201 44120', check: 'Unique · Opt-in recorded' },
      { name: 'Vikram Malhotra', source: 'CSV Import', phone: '+91 98114 78230', check: 'Unique · Assigned to West Desk' },
      { name: 'Ananya Kulkarni', source: 'Portal Feed', phone: '+91 98204 11908', check: 'Unique · Pune Branch Scope' },
    ];
    return (
      <div className="w-full rounded-[16px] border border-[#D8E0DD] bg-[#FFFFFF] overflow-hidden text-left">
        <div className="px-5 py-4 border-b border-[#D8E0DD] bg-[#F7F9F8] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-[10px] bg-[#CCE8E1] text-[#00201B] flex items-center justify-center shrink-0">
              <Upload className="w-4 h-4" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-display font-bold text-base text-[#18211F]">
                Enquiry Intake &amp; Deduplication
              </h3>
              <p className="text-xs text-[#52605C]">
                Validated phone formatting, consent capture, and scope assignment
              </p>
            </div>
          </div>
          <span className="text-xs font-mono font-semibold text-[#00695C]">Illustrative intake</span>
        </div>

        <div className="p-5 space-y-3">
          <div className="rounded-[12px] border border-[#E5ECE9] divide-y divide-[#E5ECE9]">
            {sampleRows.map((row) => (
              <div
                key={row.phone}
                className="p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-[#18211F]">{row.name}</div>
                  <div className="text-xs font-mono text-[#52605C] tabular-nums">
                    {row.source} · {row.phone}
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#047857] shrink-0">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{row.check}</span>
                </span>
              </div>
            ))}
          </div>
          <div className="rounded-[12px] bg-[#F7F9F8] border border-[#E5ECE9] px-4 py-3 flex items-center justify-between text-xs text-[#52605C]">
            <span>Duplicate phone numbers flagged before creation</span>
            <span className="font-mono font-semibold text-[#18211F] tabular-nums">3 / 3 ready</span>
          </div>
        </div>
      </div>
    );
  }

  if (stageId === 'qualify') {
    return <PipelineMockup />;
  }

  if (stageId === 'communicate') {
    return <OmnichannelMockup />;
  }

  if (stageId === 'followups') {
    const ownerPreset = WORKSPACE_ROLE_PRESETS.owner;
    return (
      <div className="w-full rounded-[16px] border border-[#D8E0DD] bg-[#FFFFFF] overflow-hidden text-left">
        <div className="px-5 py-4 border-b border-[#D8E0DD] bg-[#F7F9F8] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-[10px] bg-[#FEF3C7] text-[#78350F] flex items-center justify-center shrink-0">
              <AlertTriangle className="w-4 h-4" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-display font-bold text-base text-[#18211F]">
                Requires Attention &amp; Follow-Up Queue
              </h3>
              <p className="text-xs text-[#52605C]">
                Prioritized uncontacted enquiries, callbacks, and outreach holds
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1 text-xs font-mono font-semibold text-[#00695C] tabular-nums">
            <Clock className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{ownerPreset.attentionTotal} active items</span>
          </span>
        </div>

        <div className="divide-y divide-[#E5ECE9]">
          {ownerPreset.attentionItems.map((item) => (
            <div
              key={item.id}
              className="px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
            >
              <div className="min-w-0">
                <div className="text-xs sm:text-sm font-semibold text-[#18211F]">
                  {item.prefix}{' '}
                  <span className="text-[#00695C]">{item.leadName}</span>
                </div>
                <div className="text-xs font-mono text-[#52605C] tabular-nums mt-0.5">
                  Owner: {item.ownerName} · Stage: {item.stage} · {item.timestamp}
                </div>
              </div>
              <span className="text-xs font-mono font-semibold text-[#18211F] tabular-nums shrink-0">
                {item.valueLabel ?? item.priority}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return <AnalyticsMockup />;
}

export function HomeLifecycleSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentStage = LIFECYCLE_STAGES[activeIndex];

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      e.preventDefault();
      setActiveIndex((index + 1) % LIFECYCLE_STAGES.length);
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      e.preventDefault();
      setActiveIndex((index - 1 + LIFECYCLE_STAGES.length) % LIFECYCLE_STAGES.length);
    }
  };

  return (
    <section className="relative isolate overflow-hidden py-20 sm:py-24 lg:py-28 bg-[#F7F9F8] border-b border-[#D8E0DD]">
      {/* Layer 1: Supplied Operational Lifecycle Atmospheric Wave Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <img
          src="/assets/backgrounds/workflow-bg.webp"
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover object-bottom opacity-85 sm:opacity-100 select-none"
        />
        {/* Layer 2: Upper section transition & light central clarity while preserving lower curves */}
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#FFFFFF] via-[#FFFFFF]/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#FFFFFF]/40 via-[#FFFFFF]/15 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#FFFFFF]/70 to-transparent" />
      </div>

      {/* Layer 3: Split-Screen Lifecycle Content */}
      <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Editorial Split-Screen */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Operational Journey Stages */}
          <div className="lg:col-span-5">
            <p className="text-xs font-mono font-semibold text-[#00695C] tracking-[0.08em] mb-3">
              Operational Lifecycle
            </p>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#18211F] tracking-tight leading-[1.14] mb-4">
              From first enquiry to audited conversion.
            </h2>
            <p className="text-[15px] sm:text-base text-[#52605C] leading-relaxed mb-8">
              Select any operational stage to inspect how DialPulse structures lead intake, outreach, follow-up control, and governance inside one connected flow.
            </p>

            <div
              role="tablist"
              aria-label="DialPulse operational lifecycle stages"
              aria-orientation="vertical"
              className="space-y-2.5"
            >
              {LIFECYCLE_STAGES.map((stage, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    role="tab"
                    id={`lifecycle-tab-${stage.id}`}
                    aria-selected={isActive}
                    aria-controls={`lifecycle-panel-${stage.id}`}
                    onClick={() => setActiveIndex(idx)}
                    onKeyDown={(e) => handleKeyDown(e, idx)}
                    className={`w-full min-h-[44px] text-left p-4 rounded-[14px] border transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#FFFFFF] border-[#00695C]/45 shadow-[0_10px_24px_-16px_rgba(0,32,27,0.18)]'
                        : 'bg-[#FFFFFF]/65 border-[#D8E0DD] hover:bg-[#FFFFFF]'
                    }`}
                  >
                    <div className="flex items-baseline gap-2.5">
                      <span
                        className={`font-mono text-xs font-semibold tabular-nums shrink-0 ${
                          isActive ? 'text-[#00695C]' : 'text-[#52605C]'
                        }`}
                      >
                        {stage.num}
                      </span>
                      <span
                        className={`text-sm sm:text-[15px] font-display font-bold tracking-tight ${
                          isActive ? 'text-[#00201B]' : 'text-[#18211F]'
                        }`}
                      >
                        {stage.title}
                      </span>
                    </div>
                    {isActive && (
                      <p className="mt-2 pl-7 text-xs sm:text-[13px] text-[#52605C] leading-relaxed">
                        {stage.summary}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Linked Product Visualization */}
          <div
            role="tabpanel"
            id={`lifecycle-panel-${currentStage.id}`}
            aria-labelledby={`lifecycle-tab-${currentStage.id}`}
            className="lg:col-span-7 lg:pt-2"
          >
            <div className="min-h-[420px]">
              <StageVisualization stageId={currentStage.id} />
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 px-1 text-xs text-[#52605C]">
              <span>
                Stage {currentStage.num} {currentStage.title}
              </span>
              <Link
                to={currentStage.routeHref}
                className="inline-flex items-center gap-1 font-semibold text-[#00695C] hover:text-[#004D40]"
              >
                <span>{currentStage.routeLabel}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
