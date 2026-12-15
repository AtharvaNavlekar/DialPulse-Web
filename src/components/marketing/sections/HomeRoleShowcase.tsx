import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  Users,
  GitBranch,
  PhoneCall,
  AlertTriangle,
  CheckCircle2,
  Clock,
} from 'lucide-react';
import { WORKSPACE_ROLE_PRESETS } from '@/lib/workspacePreview';

interface RoleStoryItem {
  id: 'owner' | 'manager' | 'team_leader' | 'telecaller';
  role: string;
  scope: string;
  viewTitle: string;
  desc: string;
  highlights: string[];
  visualSide: 'left' | 'right';
}

const ROLE_STORIES: RoleStoryItem[] = [
  {
    id: 'owner',
    role: 'Owner',
    scope: 'Company Scope',
    viewTitle: 'Executive Operations Dashboard',
    desc: 'Monitor company-wide pipeline exposure, follow-up risk, team calling volume, and tenant compliance posture from one operational overview.',
    highlights: [
      'Company-wide pipeline and won-value visibility across branches',
      'Direct access to compliance exceptions and activity audit logs',
      'Tenant-level role governance and operational reporting',
    ],
    visualSide: 'left',
  },
  {
    id: 'manager',
    role: 'Manager',
    scope: 'Managed Teams Scope',
    viewTitle: 'Managed Teams Overview',
    desc: 'Balance workload across supervised branches, review callback SLA exceptions, and audit daily outreach velocity without spreadsheet exports.',
    highlights: [
      'Cross-branch workload and uncontacted enquiry visibility',
      'Callback SLA monitoring and bulk CSV lead distribution',
      'Period-over-period call, message, and stage conversion reports',
    ],
    visualSide: 'right',
  },
  {
    id: 'team_leader',
    role: 'Team Leader',
    scope: 'Branch Scope',
    viewTitle: 'Team Overview',
    desc: 'Track branch follow-up priorities, reassign uncontacted enquiries rapidly, and coach agents using structured disposition histories.',
    highlights: [
      'Branch-scoped uncontacted queue and rapid lead reassignment',
      'Structured agent call disposition and follow-up review',
      'Daily branch target and callback adherence tracking',
    ],
    visualSide: 'left',
  },
  {
    id: 'telecaller',
    role: 'Telecaller',
    scope: 'Own Records Scope',
    viewTitle: 'My Sales Workspace',
    desc: 'Focus on who to call next, due callbacks, and personal pipeline progress with click-to-log dispositions and instant Messages follow-ups.',
    highlights: [
      'Record-scoped queue strictly limited to assigned leads',
      'One-step call logging with disposition and next-callback capture',
      'Integrated compliant follow-up messaging from the lead record',
    ],
    visualSide: 'right',
  },
];

function RoleVisualCard({ roleId }: { roleId: RoleStoryItem['id'] }) {
  if (roleId === 'owner') {
    const preset = WORKSPACE_ROLE_PRESETS.owner;
    const kpis = preset.kpis.this_month.slice(0, 3);
    return (
      <div className="relative">
        <div className="rounded-[18px] border border-[#D8E0DD] bg-[#FFFFFF] overflow-hidden shadow-[0_18px_48px_-24px_rgba(0,32,27,0.14)]">
          <div className="px-5 py-3.5 border-b border-[#E5ECE9] bg-[#F7F9F8] flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <Building2 className="w-4 h-4 text-[#00695C] shrink-0" aria-hidden="true" />
              <span className="text-xs font-bold text-[#18211F] truncate">
                {preset.dashboardTitle}
              </span>
            </div>
            <span className="text-[11px] font-mono text-[#00695C] shrink-0">
              Scope: {preset.scopeLabel}
            </span>
          </div>

          <div className="grid grid-cols-3 divide-x divide-[#E5ECE9] border-b border-[#E5ECE9]">
            {kpis.map((kpi) => (
              <div key={kpi.id} className="p-3.5 sm:p-4 min-w-0">
                <div className="text-[10px] font-mono font-semibold text-[#52605C] truncate">
                  {kpi.label}
                </div>
                <div className="text-base sm:text-xl font-display font-bold text-[#18211F] tabular-nums mt-1">
                  {kpi.value}
                </div>
                <div className="text-[11px] text-[#52605C] truncate mt-0.5">{kpi.subtitle}</div>
              </div>
            ))}
          </div>

          <div className="p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-[#18211F]">Pipeline Distribution</span>
              <span className="font-mono text-[11px] text-[#52605C] tabular-nums">
                {preset.leadsCountBadge} leads · {preset.attentionTotal} attention items
              </span>
            </div>
            <div className="space-y-2">
              {preset.pipelineStages.slice(0, 3).map((stage) => (
                <div key={stage.stage} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-[#18211F]">{stage.stage}</span>
                    <span className="font-mono text-[#52605C] tabular-nums">
                      {stage.leadsCount} · {stage.valueLabel}
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-[#E5ECE9] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#00695C]"
                      style={{ width: `${Math.max(stage.sharePercent, 12)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Genuine Product Interface Detail Card */}
        <div className="mt-3 sm:mt-0 sm:relative sm:-mt-5 sm:ml-auto sm:mr-4 sm:max-w-[320px] rounded-[12px] border border-[#00695C]/25 bg-[#F1F5F3] px-3.5 py-2.5 shadow-[0_12px_28px_-14px_rgba(0,32,27,0.18)]">
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#00201B]">
              <AlertTriangle className="w-3.5 h-3.5 text-[#B45309] shrink-0" aria-hidden="true" />
              <span>Compliance Queue Active</span>
            </span>
            <span className="font-mono text-[11px] text-[#00695C] tabular-nums">
              {preset.complianceCount} items
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (roleId === 'manager') {
    const preset = WORKSPACE_ROLE_PRESETS.manager;
    return (
      <div className="rounded-[18px] border border-[#D8E0DD] bg-[#FFFFFF] overflow-hidden shadow-[0_18px_48px_-24px_rgba(0,32,27,0.14)]">
        <div className="px-5 py-3.5 border-b border-[#E5ECE9] bg-[#F7F9F8] flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <Users className="w-4 h-4 text-[#00695C] shrink-0" aria-hidden="true" />
            <span className="text-xs font-bold text-[#18211F] truncate">
              {preset.dashboardTitle}
            </span>
          </div>
          <span className="text-[11px] font-mono text-[#00695C] shrink-0">
            Scope: {preset.scopeLabel}
          </span>
        </div>

        <div className="p-4 sm:p-5 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            {preset.kpis.this_month.slice(0, 2).map((kpi) => (
              <div
                key={kpi.id}
                className="rounded-[12px] border border-[#E5ECE9] bg-[#F7F9F8] p-3.5"
              >
                <div className="text-[10px] font-mono font-semibold text-[#52605C]">
                  {kpi.label}
                </div>
                <div className="text-lg font-display font-bold text-[#18211F] tabular-nums mt-1">
                  {kpi.value}
                </div>
                <div className="text-[11px] text-[#52605C] mt-0.5">{kpi.subtitle}</div>
              </div>
            ))}
          </div>

          <div className="rounded-[12px] border border-[#E5ECE9] divide-y divide-[#E5ECE9]">
            {preset.attentionItems.map((item) => (
              <div
                key={item.id}
                className="px-3.5 py-2.5 flex items-center justify-between gap-3 text-xs"
              >
                <div className="min-w-0">
                  <div className="font-semibold text-[#18211F] truncate">{item.leadName}</div>
                  <div className="text-[11px] text-[#52605C] truncate">
                    {item.prefix} {item.ownerName}
                  </div>
                </div>
                <span className="font-mono text-[11px] font-semibold text-[#00695C] tabular-nums shrink-0">
                  {item.valueLabel ?? item.stage}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (roleId === 'team_leader') {
    const branchQueue = [
      { desk: 'West Desk · Uncontacted', count: '6 leads', status: 'Ready to assign' },
      { desk: 'Home Loan Follow-ups', count: '4 due today', status: 'Within SLA' },
      { desk: 'Logged Call Dispositions', count: '38 today', status: 'Audited' },
    ];
    return (
      <div className="rounded-[18px] border border-[#D8E0DD] bg-[#FFFFFF] overflow-hidden shadow-[0_18px_48px_-24px_rgba(0,32,27,0.14)]">
        <div className="px-5 py-3.5 border-b border-[#E5ECE9] bg-[#F7F9F8] flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <GitBranch className="w-4 h-4 text-[#00695C] shrink-0" aria-hidden="true" />
            <span className="text-xs font-bold text-[#18211F] truncate">Team Overview</span>
          </div>
          <span className="text-[11px] font-mono text-[#00695C] shrink-0">Scope: Branch</span>
        </div>

        <div className="p-4 sm:p-5 space-y-3">
          <div className="rounded-[12px] border border-[#E5ECE9] divide-y divide-[#E5ECE9]">
            {branchQueue.map((row) => (
              <div
                key={row.desk}
                className="px-3.5 py-3 flex items-center justify-between gap-3 text-xs"
              >
                <div className="min-w-0">
                  <div className="font-semibold text-[#18211F] truncate">{row.desk}</div>
                  <div className="text-[11px] text-[#52605C]">{row.status}</div>
                </div>
                <span className="font-mono font-semibold text-[#00695C] tabular-nums shrink-0">
                  {row.count}
                </span>
              </div>
            ))}
          </div>

          <div className="rounded-[12px] bg-[#F7F9F8] border border-[#E5ECE9] px-3.5 py-2.5 flex items-center justify-between text-xs text-[#52605C]">
            <span>Structured coaching log</span>
            <span className="font-mono text-[#18211F]">Branch records only</span>
          </div>
        </div>
      </div>
    );
  }

  const preset = WORKSPACE_ROLE_PRESETS.telecaller;
  return (
    <div className="rounded-[18px] border border-[#D8E0DD] bg-[#FFFFFF] overflow-hidden shadow-[0_18px_48px_-24px_rgba(0,32,27,0.14)]">
      <div className="px-5 py-3.5 border-b border-[#E5ECE9] bg-[#F7F9F8] flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <PhoneCall className="w-4 h-4 text-[#00695C] shrink-0" aria-hidden="true" />
          <span className="text-xs font-bold text-[#18211F] truncate">
            {preset.dashboardTitle}
          </span>
        </div>
        <span className="text-[11px] font-mono text-[#00695C] shrink-0">
          Scope: {preset.scopeLabel}
        </span>
      </div>

      <div className="p-4 sm:p-5 space-y-3.5">
        <div className="flex items-center justify-between gap-2 text-xs text-[#52605C]">
          <span>Next to call · Sample agent queue</span>
          <span className="inline-flex items-center gap-1 font-mono text-[#00695C] tabular-nums">
            <Clock className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{preset.attentionTotal} pending</span>
          </span>
        </div>

        <div className="space-y-2.5">
          {preset.attentionItems.map((item) => (
            <div
              key={item.id}
              className="rounded-[12px] border border-[#E5ECE9] bg-[#F7F9F8] p-3.5 flex items-center justify-between gap-3"
            >
              <div className="min-w-0">
                <div className="text-xs font-semibold text-[#18211F] truncate">
                  {item.leadName}
                </div>
                <div className="text-[11px] font-mono text-[#52605C] tabular-nums mt-0.5">
                  {item.phone} · {item.valueLabel}
                </div>
              </div>
              <span className="text-xs font-semibold text-[#00695C] shrink-0">Log call →</span>
            </div>
          ))}
        </div>

        <div className="pt-2 border-t border-[#E5ECE9] flex items-center justify-between text-[11px] font-mono text-[#52605C] tabular-nums">
          <span>{preset.activeTotalSummary}</span>
        </div>
      </div>
    </div>
  );
}

export function HomeRoleShowcase() {
  return (
    <section className="relative isolate overflow-hidden py-20 sm:py-24 lg:py-28 bg-[#F7F9F8] border-b border-[#D8E0DD]">
      {/* Layer 1: Continuous Full-Width Role Environment Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <img
          src="/assets/backgrounds/roles-bg.webp"
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover object-center opacity-85 sm:opacity-95 select-none"
        />
        {/* Layer 2: Soft edge fades into adjacent sections and subtle central legibility wash */}
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#F7F9F8] via-[#F7F9F8]/65 to-transparent" />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 68% 72% at 50% 50%, rgba(255, 255, 255, 0.56) 0%, rgba(255, 255, 255, 0.18) 62%, rgba(255, 255, 255, 0) 100%)',
          }}
        />
        <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#FFFFFF] via-[#FFFFFF]/75 to-transparent" />
      </div>

      {/* Layer 3: Interactive & Editorial Role Storytelling Content */}
      <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Centered Header */}
        <div className="max-w-2xl mx-auto text-center mb-14 lg:mb-20">
          <p className="text-xs font-mono font-semibold text-[#00695C] tracking-[0.08em] mb-3">
            Role-Adapted Interfaces
          </p>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#18211F] tracking-tight leading-[1.14] mb-4">
            Each role sees the exact scope it is authorized to operate.
          </h2>
          <p className="text-[15px] sm:text-base text-[#52605C] leading-relaxed mb-5">
            DialPulse adapts navigation, record visibility, and reporting automatically to each canonical role—eliminating manual filters and accidental data exposure.
          </p>
          <Link
            to="/features/teams"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#00695C] hover:text-[#004D40] whitespace-nowrap"
          >
            <span>Inspect role permission model</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Alternating Visual & Text Storytelling Rows */}
        <div className="space-y-16 lg:space-y-24">
          {ROLE_STORIES.map((item) => {
            const isVisualLeft = item.visualSide === 'left';
            return (
              <div
                key={item.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center"
              >
                {/* Text Column (first in mobile reading order, alternates on lg+) */}
                <div
                  className={`lg:col-span-6 ${
                    isVisualLeft ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div className="flex items-center gap-2 text-xs text-[#52605C] mb-3">
                    <span className="font-mono font-semibold text-[#00695C]">{item.role}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.scope}</span>
                  </div>

                  <h3 className="text-2xl sm:text-[1.75rem] font-display font-bold text-[#18211F] tracking-tight leading-snug mb-3.5">
                    {item.viewTitle}
                  </h3>

                  <p className="text-[15px] sm:text-base text-[#52605C] leading-relaxed mb-6 max-w-xl">
                    {item.desc}
                  </p>

                  <ul className="space-y-2.5">
                    {item.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-[#18211F]"
                      >
                        <CheckCircle2
                          className="w-4 h-4 text-[#00695C] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Visual Column */}
                <div
                  className={`lg:col-span-6 ${
                    isVisualLeft ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <RoleVisualCard roleId={item.id} />
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-12 text-center text-xs text-[#52605C]">
          Illustrative workspace snapshots using sample role records · Actual visibility is governed by tenant RBAC policy profiles.
        </p>
      </div>
    </section>
  );
}
