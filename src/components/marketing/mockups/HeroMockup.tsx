import React, { useState, useMemo } from 'react';
import {
  LayoutDashboard,
  Compass,
  Users,
  GitBranch,
  Landmark,
  PhoneCall,
  MessageSquare,
  BarChart3,
  Trophy,
  HelpCircle,
  ShieldCheck,
  Activity,
  Settings,
  Search,
  Phone,
  Upload,
  Plus,
  Sun,
  Moon,
  ChevronLeft,
  ChevronRight,
  AlertTriangle,
  ArrowRight,
  BarChart2,
  Table2,
  Building2,
  CheckCircle2,
  X,
} from 'lucide-react';
import {
  WORKSPACE_ROLE_PRESETS,
  filterAttentionItems,
  type WorkspaceRoleId,
  type AttentionCategory,
  type WorkspacePeriodId,
  type AttentionItem,
} from '@/lib/workspacePreview';

interface HeroMockupProps {
  className?: string;
}

export function HeroMockup({ className = '' }: HeroMockupProps) {
  const [roleId, setRoleId] = useState<WorkspaceRoleId>('owner');
  const [previewTheme, setPreviewTheme] = useState<'light' | 'dark'>('light');
  const [isSidebarCompact, setIsSidebarCompact] = useState(false);
  const [period, setPeriod] = useState<WorkspacePeriodId>('this_month');
  const [attentionFilter, setAttentionFilter] = useState<AttentionCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [pipelineMode, setPipelineMode] = useState<'bars' | 'table'>('bars');
  const [activeActionNotice, setActiveActionNotice] = useState<string | null>(null);

  const preset = WORKSPACE_ROLE_PRESETS[roleId];
  const isDark = previewTheme === 'dark';

  const visibleAttention = useMemo(
    () => filterAttentionItems(preset.attentionItems, attentionFilter, searchQuery),
    [preset.attentionItems, attentionFilter, searchQuery]
  );

  const activeKpis = preset.kpis[period];

  const handleRoleChange = (nextRole: WorkspaceRoleId) => {
    setRoleId(nextRole);
    setAttentionFilter('all');
    setActiveActionNotice(null);
  };

  const handleRowAction = (item: AttentionItem) => {
    if (item.actionType === 'call') {
      setActiveActionNotice(
        `Call Logger ready for ${item.leadName} (${item.phone}) · DNC & TRAI calling window verified.`
      );
    } else {
      setActiveActionNotice(
        `Compliance review opened for ${item.leadName} · Outreach pause and audit history active.`
      );
    }
  };

  const sidebarItems = [
    { group: 'WORKSPACE', id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, active: true },
    { group: 'WORKSPACE', id: 'getting-started', label: 'Getting Started', icon: Compass },
    {
      group: 'LEAD MANAGEMENT',
      id: 'leads',
      label: 'Leads',
      icon: Users,
      badge: String(preset.leadsCountBadge),
    },
    { group: 'LEAD MANAGEMENT', id: 'pipeline', label: 'Pipeline', icon: GitBranch },
    { group: 'LEAD MANAGEMENT', id: 'loan-products', label: 'Loan Products', icon: Landmark },
    { group: 'COMMUNICATION', id: 'calls', label: 'Calls', icon: PhoneCall },
    { group: 'COMMUNICATION', id: 'messages', label: 'Messages', icon: MessageSquare },
    ...(preset.navVisibility.showReports
      ? [{ group: 'OPERATIONS', id: 'reports', label: 'Reports', icon: BarChart3 }]
      : []),
    { group: 'OPERATIONS', id: 'leaderboard', label: 'Leaderboard', icon: Trophy },
    { group: 'OPERATIONS', id: 'support', label: 'Support', icon: HelpCircle },
    { group: 'OPERATIONS', id: 'compliance', label: 'Compliance', icon: ShieldCheck },
    ...(preset.navVisibility.showAdmin
      ? [
          { group: 'ADMINISTRATION', id: 'activity', label: 'Activity & Audit', icon: Activity },
          { group: 'ADMINISTRATION', id: 'settings', label: 'Settings', icon: Settings },
        ]
      : []),
  ];

  return (
    <div
      data-testid="crm-workspace-preview"
      data-theme={previewTheme}
      data-role={roleId}
      className={`w-full text-left ${className}`}
    >
      {/* Interactive Role & Mode Switcher Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
        <div
          role="tablist"
          aria-label="Preview workspace role"
          className="inline-flex items-center gap-1 p-1 rounded-[10px] bg-[#E5ECE9] border border-[#D8E0DD]"
        >
          {(['owner', 'manager', 'telecaller'] as WorkspaceRoleId[]).map((id) => {
            const active = roleId === id;
            const labels: Record<WorkspaceRoleId, string> = {
              owner: 'Owner View',
              manager: 'Manager View',
              telecaller: 'Telecaller View',
            };
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleRoleChange(id)}
                className={`px-3 py-1.5 rounded-[7px] text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? 'bg-white text-[#00695C] shadow-2xs'
                    : 'text-[#52605C] hover:text-[#18211F]'
                }`}
              >
                {labels[id]}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 text-xs text-[#52605C]">
          <span>Interactive Client-CRM Preview</span>
          <span aria-hidden="true">·</span>
          <button
            type="button"
            onClick={() => setPreviewTheme(isDark ? 'light' : 'dark')}
            aria-label={isDark ? 'Switch workspace preview to light mode' : 'Switch workspace preview to dark mode'}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[8px] border border-[#D8E0DD] bg-white text-[#18211F] hover:border-[#00695C]/50 font-semibold transition-colors cursor-pointer whitespace-nowrap"
          >
            {isDark ? (
              <>
                <Sun className="w-3.5 h-3.5 text-[#B45309]" aria-hidden="true" />
                <span>Light UI</span>
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5 text-[#00695C]" aria-hidden="true" />
                <span>Dark UI</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Authentic Client-CRM Shell (Light / Dark Scoped M3 Tokens) */}
      <div
        className={`rounded-[16px] border overflow-hidden transition-colors duration-200 shadow-[0_18px_48px_-18px_rgba(24,33,31,0.14)] ${
          isDark
            ? 'dark bg-[#101513] border-[#34403C] text-[#F1F5F3]'
            : 'bg-[#F7F9F8] border-[#D8E0DD] text-[#18211F]'
        }`}
      >
        <div className="flex min-h-[540px]">
          {/* LEFT SIDEBAR — Mirrors Client-CRM DPC-UXR-019 Sidebar */}
          <aside
            aria-label="CRM Workspace Sidebar Preview"
            className={`hidden md:flex flex-col justify-between border-r shrink-0 transition-all duration-200 ${
              isSidebarCompact ? 'w-[60px]' : 'w-[196px]'
            } ${
              isDark
                ? 'bg-[#0A0A0A] border-[#2C2C2E] text-white'
                : 'bg-[#FFFFFF] border-[#D8E0DD] text-[#18211F]'
            }`}
          >
            <div>
              {/* Sidebar Brand Header */}
              <div
                className={`h-12 px-3 flex items-center gap-2.5 border-b ${
                  isDark ? 'border-[#202022]' : 'border-[#E5ECE9]'
                }`}
              >
                <div className="w-6 h-6 rounded-[6px] bg-[#00695C] text-white flex items-center justify-center shrink-0">
                  <PhoneCall className="w-3.5 h-3.5 stroke-[2.2]" aria-hidden="true" />
                </div>
                {!isSidebarCompact && (
                  <div className="min-w-0 leading-tight">
                    <div className="flex items-baseline gap-1">
                      <span className="font-display font-bold text-[13px] tracking-tight">
                        DialPulse
                      </span>
                      <span
                        className={`text-[9px] font-semibold uppercase tracking-wider px-1 rounded ${
                          isDark
                            ? 'bg-[#0D2925] text-[#7EE0CE]'
                            : 'bg-[#D9F2EC] text-[#00695C]'
                        }`}
                      >
                        CRM
                      </span>
                    </div>
                    <div
                      className={`text-[10px] truncate ${
                        isDark ? 'text-[#A1A1AA]' : 'text-[#52605C]'
                      }`}
                    >
                      Client Operations
                    </div>
                  </div>
                )}
              </div>

              {/* Navigation List */}
              <div className="p-2 space-y-0.5">
                {sidebarItems.map((item, idx) => {
                  const Icon = item.icon;
                  const showGroupLabel =
                    !isSidebarCompact &&
                    (idx === 0 || sidebarItems[idx - 1].group !== item.group);

                  return (
                    <React.Fragment key={item.id}>
                      {showGroupLabel && (
                        <div
                          className={`px-2.5 pt-2.5 pb-1 text-[9px] font-semibold tracking-wider ${
                            isDark ? 'text-[#7E8F8A]' : 'text-[#52605C]'
                          }`}
                        >
                          {item.group}
                        </div>
                      )}
                      <div
                        className={`flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-[8px] text-xs ${
                          item.active
                            ? isDark
                              ? 'bg-[#0D2925] text-[#7EE0CE] font-semibold'
                              : 'bg-[#D9F2EC] text-[#00695C] font-semibold'
                            : isDark
                            ? 'text-[#D4D4D8]'
                            : 'text-[#52605C]'
                        }`}
                      >
                        <span className="flex items-center gap-2.5 min-w-0">
                          <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          {!isSidebarCompact && <span className="truncate">{item.label}</span>}
                        </span>
                        {!isSidebarCompact && item.badge && (
                          <span
                            className={`text-[10px] font-mono tabular-nums px-1.5 py-0.5 rounded-full ${
                              isDark
                                ? 'bg-[#1C1C1E] text-[#AFBBB7]'
                                : 'bg-[#F1F5F3] text-[#52605C]'
                            }`}
                          >
                            {item.badge}
                          </span>
                        )}
                      </div>
                    </React.Fragment>
                  );
                })}
              </div>
            </div>

            {/* Compact Sidebar Toggle */}
            <div
              className={`p-2 border-t ${isDark ? 'border-[#202022]' : 'border-[#E5ECE9]'}`}
            >
              <button
                type="button"
                onClick={() => setIsSidebarCompact((prev) => !prev)}
                aria-label={isSidebarCompact ? 'Expand preview sidebar' : 'Compact sidebar'}
                className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-[8px] text-[11px] font-medium transition-colors cursor-pointer ${
                  isDark
                    ? 'text-[#A1A1AA] hover:bg-[#1C1C1E] hover:text-white'
                    : 'text-[#52605C] hover:bg-[#F1F5F3] hover:text-[#18211F]'
                }`}
              >
                {!isSidebarCompact && <span className="truncate">Compact sidebar</span>}
                {isSidebarCompact ? (
                  <ChevronRight className="w-3.5 h-3.5 mx-auto" aria-hidden="true" />
                ) : (
                  <ChevronLeft className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                )}
              </button>
            </div>
          </aside>

          {/* MAIN WORKSPACE COLUMN */}
          <div className="flex-1 flex flex-col min-w-0">
            {/* CRM TOPBAR — Exact Client-CRM TopBar Layout */}
            <div
              className={`min-h-[48px] px-3 sm:px-4 py-2 border-b flex flex-wrap items-center justify-between gap-x-2.5 gap-y-2 ${
                isDark
                  ? 'bg-[#171D1B] border-[#34403C]'
                  : 'bg-[#FFFFFF] border-[#D8E0DD]'
              }`}
            >
              <div className="flex items-center gap-1.5 text-xs font-semibold whitespace-nowrap shrink-0">
                <Building2
                  className={`w-3.5 h-3.5 ${isDark ? 'text-[#80D5C4]' : 'text-[#00695C]'}`}
                  aria-hidden="true"
                />
                <span>Apex Realty</span>
              </div>

              {/* Live Search Input — full-width row on mobile, inline on sm+ */}
              <div className="relative order-last w-full sm:order-none sm:flex-1 sm:max-w-[260px] sm:min-w-[160px]">
                <Search
                  className={`w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 ${
                    isDark ? 'text-[#7E8F8A]' : 'text-[#52605C]'
                  }`}
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  aria-label="Search preview leads"
                  placeholder="Search leads by name or phone..."
                  className={`w-full h-8 pl-8 pr-7 rounded-full text-xs border transition-colors focus:outline-none ${
                    isDark
                      ? 'bg-[#101513] border-[#34403C] text-[#F1F5F3] placeholder:text-[#7E8F8A] focus:border-[#80D5C4]'
                      : 'bg-[#F7F9F8] border-[#D8E0DD] text-[#18211F] placeholder:text-[#52605C] focus:border-[#00695C]'
                  }`}
                />
                <span
                  aria-hidden="true"
                  className={`hidden sm:inline-flex items-center justify-center w-4 h-4 rounded text-[10px] font-mono absolute right-2 top-1/2 -translate-y-1/2 border ${
                    isDark
                      ? 'border-[#34403C] text-[#AFBBB7]'
                      : 'border-[#D8E0DD] text-[#52605C]'
                  }`}
                >
                  /
                </span>
              </div>

              <div className="flex items-center gap-1.5 shrink-0 sm:ml-auto">
                <button
                  type="button"
                  onClick={() =>
                    setActiveActionNotice(
                      `Quick Call ready for ${preset.userName} (${preset.roleLabel}) · WebRTC audio initialized.`
                    )
                  }
                  className={`inline-flex items-center gap-1.5 h-8 px-2.5 rounded-full text-[11px] font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                    isDark
                      ? 'bg-[#101513] border-[#34403C] text-[#F1F5F3] hover:border-[#80D5C4]'
                      : 'bg-white border-[#D8E0DD] text-[#18211F] hover:bg-[#F1F5F3]'
                  }`}
                >
                  <Phone
                    className={`w-3 h-3 ${isDark ? 'text-[#80D5C4]' : 'text-[#00695C]'}`}
                    aria-hidden="true"
                  />
                  <span className="hidden sm:inline">Quick Call</span>
                </button>

                {preset.navVisibility.showImportCsv && (
                  <button
                    type="button"
                    onClick={() =>
                      setActiveActionNotice(
                        'Bulk CSV Import validates deduplication, phone formatting, and tenant field mapping.'
                      )
                    }
                    className={`hidden xl:inline-flex items-center gap-1.5 h-8 px-2.5 rounded-full text-[11px] font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                      isDark
                        ? 'bg-[#101513] border-[#34403C] text-[#F1F5F3] hover:border-[#80D5C4]'
                        : 'bg-white border-[#D8E0DD] text-[#18211F] hover:bg-[#F1F5F3]'
                    }`}
                  >
                    <Upload className="w-3 h-3" aria-hidden="true" />
                    <span>Import CSV</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() =>
                    setActiveActionNotice(
                      `Add Lead dialog configured for ${preset.scopeLabel} scope with required DNC consent fields.`
                    )
                  }
                  className={`inline-flex items-center gap-1 h-8 px-3 rounded-full text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    isDark
                      ? 'bg-[#80D5C4] text-[#003830] hover:bg-[#A3F2E4]'
                      : 'bg-[#00695C] text-white hover:bg-[#005449]'
                  }`}
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Add Lead</span>
                </button>

                {/* TopBar User Pill */}
                <div
                  className={`hidden sm:flex items-center gap-2 pl-1.5 pr-2.5 py-1 rounded-full border ${
                    isDark
                      ? 'bg-[#101513] border-[#34403C]'
                      : 'bg-[#F7F9F8] border-[#D8E0DD]'
                  }`}
                >
                  <span
                    className={`w-6 h-6 rounded-full text-[10px] font-bold flex items-center justify-center shrink-0 ${
                      roleId === 'telecaller'
                        ? 'bg-indigo-600 text-white'
                        : 'bg-[#00695C] text-white'
                    }`}
                  >
                    {preset.userInitials}
                  </span>
                  <div className="leading-tight">
                    <div className="text-[11px] font-semibold whitespace-nowrap">
                      {preset.userName}
                    </div>
                    <div
                      className={`text-[10px] whitespace-nowrap ${
                        isDark ? 'text-[#AFBBB7]' : 'text-[#52605C]'
                      }`}
                    >
                      {preset.roleLabel}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* WORKSPACE CONTENT CANVAS */}
            <div className="p-3 sm:p-4 space-y-3.5 flex-1">
              {/* Interactive Action Status Notice */}
              {activeActionNotice && (
                <div
                  role="status"
                  className={`px-3 py-2 rounded-[10px] border text-xs flex items-center justify-between gap-2 ${
                    isDark
                      ? 'bg-[#0D2925] border-[#004F46] text-[#A3F2E4]'
                      : 'bg-[#D9F2EC] border-[#00695C]/25 text-[#00201B]'
                  }`}
                >
                  <span className="flex items-center gap-2 min-w-0">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span className="truncate">{activeActionNotice}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveActionNotice(null)}
                    aria-label="Dismiss preview notice"
                    className="p-1 rounded hover:bg-black/10 shrink-0 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              )}

              {/* Dashboard Header Panel */}
              <div
                className={`rounded-[14px] border p-3.5 flex flex-wrap items-center justify-between gap-3 ${
                  isDark
                    ? 'bg-[#171D1B] border-[#34403C]'
                    : 'bg-[#FFFFFF] border-[#D8E0DD]'
                }`}
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-baseline gap-2">
                    <h3 className="font-display font-bold text-base sm:text-lg tracking-tight">
                      {preset.dashboardTitle}
                    </h3>
                    <span
                      className={`text-xs font-semibold ${
                        isDark ? 'text-[#80D5C4]' : 'text-[#00695C]'
                      }`}
                    >
                      · {preset.roleLabel}
                    </span>
                  </div>
                  <p
                    className={`text-[11px] mt-0.5 leading-relaxed ${
                      isDark ? 'text-[#AFBBB7]' : 'text-[#52605C]'
                    }`}
                  >
                    {preset.tenantName} · Scope: <strong className="font-semibold">{preset.scopeLabel}</strong> · {preset.timezone}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <label htmlFor="preview-period-select" className="text-[11px] font-medium opacity-75">
                    Period
                  </label>
                  <select
                    id="preview-period-select"
                    value={period}
                    onChange={(e) => setPeriod(e.target.value as WorkspacePeriodId)}
                    className={`h-8 px-2.5 rounded-full text-xs font-semibold border cursor-pointer focus:outline-none ${
                      isDark
                        ? 'bg-[#101513] border-[#34403C] text-[#F1F5F3]'
                        : 'bg-[#F7F9F8] border-[#D8E0DD] text-[#18211F]'
                    }`}
                  >
                    <option value="this_month">This month</option>
                    <option value="this_week">This week</option>
                    <option value="today">Today</option>
                  </select>
                </div>
              </div>

              {/* REQUIRES ATTENTION QUEUE */}
              <div
                className={`rounded-[14px] border overflow-hidden ${
                  isDark
                    ? 'bg-[#171D1B] border-[#34403C]'
                    : 'bg-[#FFFFFF] border-[#D8E0DD]'
                }`}
              >
                <div
                  className={`px-3.5 py-2.5 border-b flex flex-wrap items-center justify-between gap-2 ${
                    isDark ? 'border-[#293330]' : 'border-[#E5ECE9]'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <AlertTriangle
                      className={`w-3.5 h-3.5 shrink-0 ${
                        isDark ? 'text-[#FCD34D]' : 'text-[#B45309]'
                      }`}
                      aria-hidden="true"
                    />
                    <span className="text-xs font-bold tracking-tight">Requires Attention</span>
                    <span
                      className={`text-[11px] tabular-nums ${
                        isDark ? 'text-[#AFBBB7]' : 'text-[#52605C]'
                      }`}
                    >
                      ({preset.attentionTotal} items)
                    </span>
                  </div>

                  {/* Interactive Filter Buttons */}
                  <div className="flex items-center gap-1 flex-wrap">
                    {[
                      { id: 'all' as AttentionCategory, label: `All (${preset.attentionTotal})` },
                      {
                        id: 'uncontacted' as AttentionCategory,
                        label: `Uncontacted (${preset.uncontactedCount})`,
                      },
                      ...(preset.complianceCount > 0
                        ? [
                            {
                              id: 'compliance' as AttentionCategory,
                              label: `Compliance (${preset.complianceCount})`,
                            },
                          ]
                        : []),
                    ].map((tab) => {
                      const active = attentionFilter === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setAttentionFilter(tab.id)}
                          className={`px-2.5 py-1 rounded-full text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                            active
                              ? isDark
                                ? 'bg-[#80D5C4] text-[#003830]'
                                : 'bg-[#00695C] text-white'
                              : isDark
                              ? 'bg-[#202825] text-[#AFBBB7] hover:text-white'
                              : 'bg-[#F1F5F3] text-[#52605C] hover:text-[#18211F]'
                          }`}
                        >
                          {tab.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Attention Rows */}
                <div
                  className={`divide-y ${isDark ? 'divide-[#293330]' : 'divide-[#E5ECE9]'}`}
                >
                  {visibleAttention.length === 0 ? (
                    <div
                      className={`px-4 py-5 text-xs text-center ${
                        isDark ? 'text-[#AFBBB7]' : 'text-[#52605C]'
                      }`}
                    >
                      No queue items match your current filter.
                    </div>
                  ) : (
                    visibleAttention.slice(0, 3).map((item) => (
                      <div
                        key={item.id}
                        className="px-3.5 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
                      >
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5 text-xs">
                            <span
                              className={`text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded ${
                                item.priority === 'HIGH'
                                  ? isDark
                                    ? 'bg-[#451A03] text-[#FCD34D]'
                                    : 'bg-[#FEF3C7] text-[#78350F]'
                                  : isDark
                                  ? 'bg-[#202825] text-[#AFBBB7]'
                                  : 'bg-[#F1F5F3] text-[#52605C]'
                              }`}
                            >
                              {item.priority}
                            </span>
                            <span className="font-medium">{item.prefix}</span>
                            <span
                              className={`font-semibold ${
                                isDark ? 'text-[#80D5C4]' : 'text-[#00695C]'
                              }`}
                            >
                              {item.leadName}
                            </span>
                          </div>
                          <div
                            className={`text-[11px] mt-0.5 tabular-nums ${
                              isDark ? 'text-[#AFBBB7]' : 'text-[#52605C]'
                            }`}
                          >
                            Owner: {item.ownerName} · {item.stage} · {item.timestamp}
                            {item.valueLabel ? ` · ${item.valueLabel}` : ''}
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          {item.actionType === 'call' ? (
                            <>
                              <button
                                type="button"
                                onClick={() => handleRowAction(item)}
                                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                                  isDark
                                    ? 'border-[#34403C] text-[#F1F5F3] hover:border-[#80D5C4]'
                                    : 'border-[#D8E0DD] bg-white text-[#18211F] hover:border-[#00695C]'
                                }`}
                              >
                                <Phone className="w-3 h-3" aria-hidden="true" />
                                <span>Call</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => handleRowAction(item)}
                                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                                  isDark
                                    ? 'bg-[#202825] text-[#F1F5F3] hover:bg-[#293330]'
                                    : 'bg-[#F1F5F3] text-[#18211F] hover:bg-[#E5ECE9]'
                                }`}
                              >
                                <span>Open lead</span>
                                <ArrowRight className="w-3 h-3" aria-hidden="true" />
                              </button>
                            </>
                          ) : (
                            <button
                              type="button"
                              onClick={() => handleRowAction(item)}
                              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                                isDark
                                  ? 'bg-[#202825] text-[#F1F5F3] hover:bg-[#293330]'
                                  : 'bg-[#F1F5F3] text-[#18211F] hover:bg-[#E5ECE9]'
                              }`}
                            >
                              <span>Review</span>
                              <ArrowRight className="w-3 h-3" aria-hidden="true" />
                            </button>
                          )}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* BUSINESS PERFORMANCE — Signature 3x2 Hairline-Divided M3 KPI Grid */}
              <div>
                <div className="flex items-center justify-between mb-1.5 px-0.5">
                  <span
                    className={`text-[10px] font-semibold tracking-wider uppercase ${
                      isDark ? 'text-[#AFBBB7]' : 'text-[#52605C]'
                    }`}
                  >
                    Business Performance · {period.replace('_', ' ')}
                  </span>
                  <span
                    className={`text-[10px] font-mono tabular-nums ${
                      isDark ? 'text-[#7E8F8A]' : 'text-[#52605C]'
                    }`}
                  >
                    Synced live
                  </span>
                </div>

                <div
                  className={`rounded-[14px] border overflow-hidden grid grid-cols-2 lg:grid-cols-3 ${
                    isDark
                      ? 'bg-[#171D1B] border-[#34403C]'
                      : 'bg-[#FFFFFF] border-[#D8E0DD]'
                  }`}
                >
                  {activeKpis.map((kpi, idx) => (
                    <div
                      key={kpi.id}
                      className={`p-3 flex flex-col justify-between ${
                        isDark ? 'border-[#293330]' : 'border-[#E5ECE9]'
                      } ${idx >= 2 ? 'border-t' : ''} ${
                        idx === 2 ? 'lg:border-t-0' : ''
                      } ${idx % 2 === 1 ? 'border-l lg:border-l-0' : ''} ${
                        idx % 3 !== 0 ? 'lg:border-l' : ''
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span
                          className={`text-[10px] font-semibold tracking-wide ${
                            isDark ? 'text-[#AFBBB7]' : 'text-[#52605C]'
                          }`}
                        >
                          {kpi.label}
                        </span>
                        <span
                          className={`text-[10px] font-medium ${
                            kpi.periodTag === 'Snapshot'
                              ? isDark
                                ? 'text-[#7E8F8A]'
                                : 'text-[#52605C]'
                              : isDark
                              ? 'text-[#80D5C4]'
                              : 'text-[#00695C]'
                          }`}
                        >
                          {kpi.periodTag}
                        </span>
                      </div>
                      <div className="font-display font-bold text-lg sm:text-xl tabular-nums tracking-tight">
                        {kpi.value}
                      </div>
                      <div
                        className={`text-[11px] mt-1 tabular-nums truncate ${
                          isDark ? 'text-[#AFBBB7]' : 'text-[#52605C]'
                        }`}
                      >
                        {kpi.subtitle}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* PIPELINE INTELLIGENCE — Bars / Table Toggle */}
              <div
                className={`rounded-[14px] border p-3.5 ${
                  isDark
                    ? 'bg-[#171D1B] border-[#34403C]'
                    : 'bg-[#FFFFFF] border-[#D8E0DD]'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div>
                    <div className="text-xs font-bold tracking-tight">Pipeline Intelligence</div>
                    <div
                      className={`text-[11px] tabular-nums ${
                        isDark ? 'text-[#AFBBB7]' : 'text-[#52605C]'
                      }`}
                    >
                      {preset.activeTotalSummary}
                    </div>
                  </div>
                  <div
                    className={`inline-flex items-center p-0.5 rounded-full border ${
                      isDark
                        ? 'bg-[#101513] border-[#34403C]'
                        : 'bg-[#F1F5F3] border-[#D8E0DD]'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setPipelineMode('bars')}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold transition-colors cursor-pointer ${
                        pipelineMode === 'bars'
                          ? isDark
                            ? 'bg-[#202825] text-[#80D5C4]'
                            : 'bg-white text-[#18211F] shadow-2xs'
                          : isDark
                          ? 'text-[#AFBBB7]'
                          : 'text-[#52605C]'
                      }`}
                    >
                      <BarChart2 className="w-3 h-3" aria-hidden="true" />
                      <span>Bars</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setPipelineMode('table')}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold transition-colors cursor-pointer ${
                        pipelineMode === 'table'
                          ? isDark
                            ? 'bg-[#202825] text-[#80D5C4]'
                            : 'bg-white text-[#18211F] shadow-2xs'
                          : isDark
                          ? 'text-[#AFBBB7]'
                          : 'text-[#52605C]'
                      }`}
                    >
                      <Table2 className="w-3 h-3" aria-hidden="true" />
                      <span>Table</span>
                    </button>
                  </div>
                </div>

                {pipelineMode === 'bars' ? (
                  <div className="space-y-2.5">
                    {preset.pipelineStages.map((row) => (
                      <div key={row.stage} className="space-y-1">
                        <div className="flex items-center justify-between text-[11px] gap-2">
                          <span className="font-semibold">
                            {row.stage}{' '}
                            <span
                              className={`font-normal ml-1 ${
                                isDark ? 'text-[#7E8F8A]' : 'text-[#52605C]'
                              }`}
                            >
                              {row.statusTag}
                            </span>
                          </span>
                          <span className="font-mono tabular-nums flex items-center gap-3">
                            <span>{row.leadsCount} leads</span>
                            <span className={isDark ? 'text-[#AFBBB7]' : 'text-[#52605C]'}>
                              {row.sharePercent}%
                            </span>
                            <span className="font-semibold">{row.valueLabel}</span>
                          </span>
                        </div>
                        <div
                          className={`h-1.5 w-full rounded-full overflow-hidden ${
                            isDark ? 'bg-[#202825]' : 'bg-[#E5ECE9]'
                          }`}
                        >
                          <div
                            className={`h-full rounded-full transition-all duration-200 ${
                              isDark ? 'bg-[#80D5C4]' : 'bg-[#00695C]'
                            }`}
                            style={{ width: `${Math.max(row.sharePercent, 10)}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-[11px] tabular-nums">
                      <thead>
                        <tr
                          className={`border-b ${
                            isDark
                              ? 'border-[#293330] text-[#AFBBB7]'
                              : 'border-[#E5ECE9] text-[#52605C]'
                          }`}
                        >
                          <th className="py-1.5 pr-3 font-semibold">Stage</th>
                          <th className="py-1.5 px-3 font-semibold text-right">Leads</th>
                          <th className="py-1.5 px-3 font-semibold text-right">Share</th>
                          <th className="py-1.5 pl-3 font-semibold text-right">Est. Value</th>
                        </tr>
                      </thead>
                      <tbody
                        className={`divide-y ${isDark ? 'divide-[#293330]' : 'divide-[#E5ECE9]'}`}
                      >
                        {preset.pipelineStages.map((row) => (
                          <tr key={row.stage}>
                            <td className="py-1.5 pr-3 font-semibold">{row.stage}</td>
                            <td className="py-1.5 px-3 text-right font-mono">{row.leadsCount}</td>
                            <td className="py-1.5 px-3 text-right font-mono">
                              {row.sharePercent}%
                            </td>
                            <td className="py-1.5 pl-3 text-right font-mono font-semibold">
                              {row.valueLabel}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
