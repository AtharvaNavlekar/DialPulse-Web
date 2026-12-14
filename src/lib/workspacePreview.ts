export type WorkspaceRoleId = 'owner' | 'manager' | 'telecaller';
export type AttentionCategory = 'all' | 'uncontacted' | 'compliance';
export type WorkspacePeriodId = 'this_month' | 'this_week' | 'today';

export interface AttentionItem {
  id: string;
  priority: 'MEDIUM' | 'HIGH';
  category: 'uncontacted' | 'compliance';
  prefix: string;
  leadName: string;
  ownerName: string;
  stage: string;
  timestamp: string;
  valueLabel?: string;
  phone: string;
  actionType: 'call' | 'review';
}

export interface KpiMetric {
  id: string;
  label: string;
  periodTag: string;
  value: string;
  subtitle: string;
  footnote?: string;
}

export interface PipelineStageRow {
  stage: string;
  statusTag: string;
  leadsCount: number;
  sharePercent: number;
  valueLabel: string;
}

export interface RoleWorkspacePreset {
  id: WorkspaceRoleId;
  userName: string;
  userInitials: string;
  roleLabel: string;
  dashboardTitle: string;
  scopeLabel: string;
  tenantName: string;
  timezone: string;
  description: string;
  leadsCountBadge: number;
  attentionTotal: number;
  uncontactedCount: number;
  complianceCount: number;
  attentionItems: AttentionItem[];
  kpis: Record<WorkspacePeriodId, KpiMetric[]>;
  pipelineStages: PipelineStageRow[];
  activeTotalSummary: string;
  navVisibility: {
    showReports: boolean;
    showAdmin: boolean;
    showImportCsv: boolean;
  };
}

export const WORKSPACE_ROLE_PRESETS: Record<WorkspaceRoleId, RoleWorkspacePreset> = {
  owner: {
    id: 'owner',
    userName: 'Rahul Sharma',
    userInitials: 'RS',
    roleLabel: 'Owner',
    dashboardTitle: 'Executive Operations Dashboard',
    scopeLabel: 'Company',
    tenantName: 'Apex Realty & Financial Services',
    timezone: 'Asia/Kolkata',
    description: 'Company-wide pipeline exposure, follow-up risk, team output, and workflow health.',
    leadsCountBadge: 40,
    attentionTotal: 34,
    uncontactedCount: 26,
    complianceCount: 8,
    attentionItems: [
      {
        id: 'att-1',
        priority: 'MEDIUM',
        category: 'uncontacted',
        prefix: 'New lead awaiting first contact:',
        leadName: 'Dr. Sunita Nambiar',
        ownerName: 'Amit Verma',
        stage: 'New',
        timestamp: '11 Dec, 04:33 pm',
        valueLabel: '₹15.00 L',
        phone: '+91 98201 44120',
        actionType: 'call',
      },
      {
        id: 'att-2',
        priority: 'MEDIUM',
        category: 'uncontacted',
        prefix: 'New lead awaiting first contact:',
        leadName: 'Vikram Malhotra',
        ownerName: 'Amit Verma',
        stage: 'New',
        timestamp: '11 Dec, 06:33 pm',
        valueLabel: '₹2.50 Cr',
        phone: '+91 98114 78230',
        actionType: 'call',
      },
      {
        id: 'att-3',
        priority: 'HIGH',
        category: 'compliance',
        prefix: 'Opt-out / outreach pause active:',
        leadName: 'Opted Out Customer',
        ownerName: 'Rahul Sharma',
        stage: 'New',
        timestamp: '11 Dec, 09:45 pm',
        phone: '+91 98765 00192',
        actionType: 'review',
      },
      {
        id: 'att-4',
        priority: 'MEDIUM',
        category: 'compliance',
        prefix: 'Frequency cap review needed:',
        leadName: 'Rohan Deshmukh',
        ownerName: 'Priya Nair',
        stage: 'Follow-up',
        timestamp: '12 Dec, 10:15 am',
        valueLabel: '₹42.00 L',
        phone: '+91 98220 55814',
        actionType: 'review',
      },
    ],
    kpis: {
      this_month: [
        { id: 'open_pipeline', label: 'OPEN PIPELINE', periodTag: 'Snapshot', value: '₹5.00 Cr', subtitle: '38 active · excl. Won/Lost' },
        { id: 'followups_due', label: 'FOLLOW-UPS DUE', periodTag: 'Snapshot', value: '6', subtitle: '4 today · 2 overdue' },
        { id: 'leads_created', label: 'LEADS CREATED', periodTag: 'This month', value: '40', subtitle: '+14% vs prior period' },
        { id: 'calls_completed', label: 'CALLS COMPLETED', periodTag: 'This month', value: '318', subtitle: '142 connected · 11h 24m talk' },
        { id: 'messages', label: 'MESSAGES', periodTag: 'This month', value: '184', subtitle: '126 out · 58 in' },
        { id: 'won_value', label: 'WON VALUE (EST.)', periodTag: 'This month', value: '₹85.00 L', subtitle: '3 won opportunities' },
      ],
      this_week: [
        { id: 'open_pipeline', label: 'OPEN PIPELINE', periodTag: 'Snapshot', value: '₹5.00 Cr', subtitle: '38 active · excl. Won/Lost' },
        { id: 'followups_due', label: 'FOLLOW-UPS DUE', periodTag: 'Snapshot', value: '6', subtitle: '4 today · 2 overdue' },
        { id: 'leads_created', label: 'LEADS CREATED', periodTag: 'This week', value: '12', subtitle: '+9% vs prior week' },
        { id: 'calls_completed', label: 'CALLS COMPLETED', periodTag: 'This week', value: '86', subtitle: '39 connected · 3h 10m talk' },
        { id: 'messages', label: 'MESSAGES', periodTag: 'This week', value: '52', subtitle: '36 out · 16 in' },
        { id: 'won_value', label: 'WON VALUE (EST.)', periodTag: 'This week', value: '₹28.00 L', subtitle: '1 won opportunity' },
      ],
      today: [
        { id: 'open_pipeline', label: 'OPEN PIPELINE', periodTag: 'Snapshot', value: '₹5.00 Cr', subtitle: '38 active · excl. Won/Lost' },
        { id: 'followups_due', label: 'FOLLOW-UPS DUE', periodTag: 'Snapshot', value: '4', subtitle: 'Scheduled before 7:00 pm IST' },
        { id: 'leads_created', label: 'LEADS CREATED', periodTag: 'Today', value: '4', subtitle: 'Assigned via round-robin' },
        { id: 'calls_completed', label: 'CALLS COMPLETED', periodTag: 'Today', value: '24', subtitle: '11 connected · 48m talk' },
        { id: 'messages', label: 'MESSAGES', periodTag: 'Today', value: '17', subtitle: '12 out · 5 in' },
        { id: 'won_value', label: 'WON VALUE (EST.)', periodTag: 'Today', value: '₹15.00 L', subtitle: '1 closing pending verification' },
      ],
    },
    pipelineStages: [
      { stage: 'New', statusTag: 'Active', leadsCount: 16, sharePercent: 40, valueLabel: '₹2.65 Cr' },
      { stage: 'Contacted', statusTag: 'Active', leadsCount: 12, sharePercent: 30, valueLabel: '₹1.25 Cr' },
      { stage: 'Qualified', statusTag: 'Active', leadsCount: 7, sharePercent: 18, valueLabel: '₹72.00 L' },
      { stage: 'Follow-up', statusTag: 'Active', leadsCount: 3, sharePercent: 8, valueLabel: '₹38.00 L' },
    ],
    activeTotalSummary: 'Active: 38 (₹5.00 Cr) · Won: 1 · Lost: 1 · Total: 40',
    navVisibility: { showReports: true, showAdmin: true, showImportCsv: true },
  },
  manager: {
    id: 'manager',
    userName: 'Priya Nair',
    userInitials: 'PN',
    roleLabel: 'Manager',
    dashboardTitle: 'Managed Teams Overview',
    scopeLabel: 'Managed Teams',
    tenantName: 'Apex Realty & Financial Services',
    timezone: 'Asia/Kolkata',
    description: 'Cross-team workload balance, exception queue, and sales execution across supervised branches.',
    leadsCountBadge: 22,
    attentionTotal: 14,
    uncontactedCount: 10,
    complianceCount: 4,
    attentionItems: [
      {
        id: 'mgr-1',
        priority: 'MEDIUM',
        category: 'uncontacted',
        prefix: 'Branch lead awaiting reassignment:',
        leadName: 'Ananya Kulkarni',
        ownerName: 'West Desk',
        stage: 'New',
        timestamp: '12 Dec, 09:10 am',
        valueLabel: '₹64.00 L',
        phone: '+91 98204 11908',
        actionType: 'call',
      },
      {
        id: 'mgr-2',
        priority: 'MEDIUM',
        category: 'uncontacted',
        prefix: 'Callback SLA nearing breach:',
        leadName: 'Karanvir Singh',
        ownerName: 'Amit Verma',
        stage: 'Follow-up',
        timestamp: '12 Dec, 11:05 am',
        valueLabel: '₹1.10 Cr',
        phone: '+91 98102 64421',
        actionType: 'call',
      },
      {
        id: 'mgr-3',
        priority: 'HIGH',
        category: 'compliance',
        prefix: 'Frequency cap review needed:',
        leadName: 'Rohan Deshmukh',
        ownerName: 'Priya Nair',
        stage: 'Follow-up',
        timestamp: '12 Dec, 10:15 am',
        valueLabel: '₹42.00 L',
        phone: '+91 98220 55814',
        actionType: 'review',
      },
    ],
    kpis: {
      this_month: [
        { id: 'open_pipeline', label: 'OPEN PIPELINE', periodTag: 'Snapshot', value: '₹3.40 Cr', subtitle: '21 active · 2 supervised teams' },
        { id: 'followups_due', label: 'FOLLOW-UPS DUE', periodTag: 'Snapshot', value: '4', subtitle: '3 due today · 1 overdue' },
        { id: 'leads_created', label: 'LEADS CREATED', periodTag: 'This month', value: '22', subtitle: '+11% vs prior period' },
        { id: 'calls_completed', label: 'CALLS COMPLETED', periodTag: 'This month', value: '194', subtitle: '88 connected · 6h 45m talk' },
        { id: 'messages', label: 'MESSAGES', periodTag: 'This month', value: '108', subtitle: '74 out · 34 in' },
        { id: 'won_value', label: 'WON VALUE (EST.)', periodTag: 'This month', value: '₹54.00 L', subtitle: '2 won opportunities' },
      ],
      this_week: [
        { id: 'open_pipeline', label: 'OPEN PIPELINE', periodTag: 'Snapshot', value: '₹3.40 Cr', subtitle: '21 active · 2 supervised teams' },
        { id: 'followups_due', label: 'FOLLOW-UPS DUE', periodTag: 'Snapshot', value: '4', subtitle: '3 due today · 1 overdue' },
        { id: 'leads_created', label: 'LEADS CREATED', periodTag: 'This week', value: '7', subtitle: '+5% vs prior week' },
        { id: 'calls_completed', label: 'CALLS COMPLETED', periodTag: 'This week', value: '52', subtitle: '24 connected · 1h 58m talk' },
        { id: 'messages', label: 'MESSAGES', periodTag: 'This week', value: '31', subtitle: '21 out · 10 in' },
        { id: 'won_value', label: 'WON VALUE (EST.)', periodTag: 'This week', value: '₹28.00 L', subtitle: '1 won opportunity' },
      ],
      today: [
        { id: 'open_pipeline', label: 'OPEN PIPELINE', periodTag: 'Snapshot', value: '₹3.40 Cr', subtitle: '21 active · 2 supervised teams' },
        { id: 'followups_due', label: 'FOLLOW-UPS DUE', periodTag: 'Snapshot', value: '3', subtitle: 'Team SLA on track' },
        { id: 'leads_created', label: 'LEADS CREATED', periodTag: 'Today', value: '2', subtitle: 'Distributed to West Desk' },
        { id: 'calls_completed', label: 'CALLS COMPLETED', periodTag: 'Today', value: '16', subtitle: '8 connected · 34m talk' },
        { id: 'messages', label: 'MESSAGES', periodTag: 'Today', value: '9', subtitle: '6 out · 3 in' },
        { id: 'won_value', label: 'WON VALUE (EST.)', periodTag: 'Today', value: '₹0', subtitle: 'No closures logged today' },
      ],
    },
    pipelineStages: [
      { stage: 'New', statusTag: 'Active', leadsCount: 9, sharePercent: 41, valueLabel: '₹1.60 Cr' },
      { stage: 'Contacted', statusTag: 'Active', leadsCount: 7, sharePercent: 32, valueLabel: '₹1.05 Cr' },
      { stage: 'Qualified', statusTag: 'Active', leadsCount: 5, sharePercent: 23, valueLabel: '₹75.00 L' },
    ],
    activeTotalSummary: 'Active: 21 (₹3.40 Cr) · Won: 1 · Lost: 0 · Total: 22',
    navVisibility: { showReports: true, showAdmin: false, showImportCsv: true },
  },
  telecaller: {
    id: 'telecaller',
    userName: 'Amit Verma',
    userInitials: 'AV',
    roleLabel: 'Telecaller',
    dashboardTitle: 'My Sales Workspace',
    scopeLabel: 'Own Records',
    tenantName: 'Apex Realty & Financial Services',
    timezone: 'Asia/Kolkata',
    description: 'Your due callbacks, uncontacted leads, personal pipeline, and daily call output.',
    leadsCountBadge: 4,
    attentionTotal: 2,
    uncontactedCount: 2,
    complianceCount: 0,
    attentionItems: [
      {
        id: 'tel-1',
        priority: 'MEDIUM',
        category: 'uncontacted',
        prefix: 'New lead awaiting first contact:',
        leadName: 'Dr. Sunita Nambiar',
        ownerName: 'Amit Verma',
        stage: 'New',
        timestamp: '11 Dec, 04:33 pm',
        valueLabel: '₹15.00 L',
        phone: '+91 98201 44120',
        actionType: 'call',
      },
      {
        id: 'tel-2',
        priority: 'MEDIUM',
        category: 'uncontacted',
        prefix: 'New lead awaiting first contact:',
        leadName: 'Vikram Malhotra',
        ownerName: 'Amit Verma',
        stage: 'New',
        timestamp: '11 Dec, 06:33 pm',
        valueLabel: '₹2.50 Cr',
        phone: '+91 98114 78230',
        actionType: 'call',
      },
    ],
    kpis: {
      this_month: [
        { id: 'open_pipeline', label: 'OPEN PIPELINE', periodTag: 'Snapshot', value: '₹2.66 Cr', subtitle: '3 active · excl. Won/Lost' },
        { id: 'followups_due', label: 'FOLLOW-UPS DUE', periodTag: 'Snapshot', value: '2', subtitle: 'Scheduled for today' },
        { id: 'leads_created', label: 'LEADS CREATED', periodTag: 'This month', value: '4', subtitle: 'Assigned to Own Records' },
        { id: 'calls_completed', label: 'CALLS COMPLETED', periodTag: 'This month', value: '64', subtitle: '29 connected · 2h 18m talk' },
        { id: 'messages', label: 'MESSAGES', periodTag: 'This month', value: '38', subtitle: '26 out · 12 in' },
        { id: 'won_value', label: 'WON VALUE (EST.)', periodTag: 'This month', value: '₹85.00 L', subtitle: '1 won opportunity' },
      ],
      this_week: [
        { id: 'open_pipeline', label: 'OPEN PIPELINE', periodTag: 'Snapshot', value: '₹2.66 Cr', subtitle: '3 active · excl. Won/Lost' },
        { id: 'followups_due', label: 'FOLLOW-UPS DUE', periodTag: 'Snapshot', value: '2', subtitle: 'Scheduled for today' },
        { id: 'leads_created', label: 'LEADS CREATED', periodTag: 'This week', value: '2', subtitle: 'Assigned to Own Records' },
        { id: 'calls_completed', label: 'CALLS COMPLETED', periodTag: 'This week', value: '18', subtitle: '9 connected · 42m talk' },
        { id: 'messages', label: 'MESSAGES', periodTag: 'This week', value: '11', subtitle: '8 out · 3 in' },
        { id: 'won_value', label: 'WON VALUE (EST.)', periodTag: 'This week', value: '₹28.00 L', subtitle: '1 won opportunity' },
      ],
      today: [
        { id: 'open_pipeline', label: 'OPEN PIPELINE', periodTag: 'Snapshot', value: '₹2.66 Cr', subtitle: '3 active · excl. Won/Lost' },
        { id: 'followups_due', label: 'FOLLOW-UPS DUE', periodTag: 'Snapshot', value: '2', subtitle: 'Next callback at 4:30 pm' },
        { id: 'leads_created', label: 'LEADS CREATED', periodTag: 'Today', value: '1', subtitle: 'Inbound enquiry' },
        { id: 'calls_completed', label: 'CALLS COMPLETED', periodTag: 'Today', value: '7', subtitle: '4 connected · 19m talk' },
        { id: 'messages', label: 'MESSAGES', periodTag: 'Today', value: '4', subtitle: '3 out · 1 in' },
        { id: 'won_value', label: 'WON VALUE (EST.)', periodTag: 'Today', value: '₹0', subtitle: 'No closures logged today' },
      ],
    },
    pipelineStages: [
      { stage: 'New', statusTag: 'Active', leadsCount: 2, sharePercent: 50, valueLabel: '₹2.65 Cr' },
      { stage: 'Contacted', statusTag: 'Active', leadsCount: 1, sharePercent: 25, valueLabel: '₹1.25 L' },
      { stage: 'Won', statusTag: 'Closed', leadsCount: 1, sharePercent: 25, valueLabel: '₹85.00 L' },
    ],
    activeTotalSummary: 'Active: 3 (₹2.66 Cr) · Won: 1 · Lost: 0 · Total: 4',
    navVisibility: { showReports: false, showAdmin: false, showImportCsv: false },
  },
};

export function filterAttentionItems(
  items: AttentionItem[],
  category: AttentionCategory,
  searchQuery: string
): AttentionItem[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();
  return items.filter((item) => {
    const matchesCategory = category === 'all' || item.category === category;
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;
    return (
      item.leadName.toLowerCase().includes(normalizedQuery) ||
      item.ownerName.toLowerCase().includes(normalizedQuery) ||
      item.stage.toLowerCase().includes(normalizedQuery) ||
      item.phone.toLowerCase().includes(normalizedQuery)
    );
  });
}

export interface PreviewKanbanLead {
  id: string;
  name: string;
  contact: string;
  value: string;
  owner: string;
  stage: 'New' | 'Contacted' | 'Qualified';
}

export const INITIAL_KANBAN_LEADS: PreviewKanbanLead[] = [
  { id: 'lead-1', name: 'Dr. Sunita Nambiar', contact: 'Home Loan · Mumbai', value: '₹15.00 L', owner: 'Amit Verma', stage: 'New' },
  { id: 'lead-2', name: 'Vikram Malhotra', contact: 'Commercial Property', value: '₹2.50 Cr', owner: 'Amit Verma', stage: 'New' },
  { id: 'lead-3', name: 'Ananya Kulkarni', contact: 'LAP · Pune Desk', value: '₹64.00 L', owner: 'Priya Nair', stage: 'Contacted' },
  { id: 'lead-4', name: 'Karanvir Singh', contact: 'Luxury Villa Enquiry', value: '₹1.10 Cr', owner: 'Rahul Sharma', stage: 'Contacted' },
  { id: 'lead-5', name: 'Meera Iyer', contact: 'Pre-approved Corporate', value: '₹85.00 L', owner: 'Priya Nair', stage: 'Qualified' },
];

const STAGE_ORDER: Array<PreviewKanbanLead['stage']> = ['New', 'Contacted', 'Qualified'];

export function advanceLeadStage(
  leads: PreviewKanbanLead[],
  leadId: string
): PreviewKanbanLead[] {
  return leads.map((lead) => {
    if (lead.id !== leadId) return lead;
    const currentIndex = STAGE_ORDER.indexOf(lead.stage);
    const nextStage = STAGE_ORDER[(currentIndex + 1) % STAGE_ORDER.length];
    return { ...lead, stage: nextStage };
  });
}

export type ComplianceScenarioId = 'frequency_cap' | 'quiet_hours' | 'allowed';

export interface ComplianceCheckStep {
  id: string;
  title: string;
  detail: string;
  status: 'pass' | 'blocked';
}

export interface ComplianceScenarioResult {
  id: ComplianceScenarioId;
  label: string;
  requestSummary: string;
  timestamp: string;
  outcome: 'blocked' | 'allowed';
  outcomeLabel: string;
  steps: ComplianceCheckStep[];
}

export function evaluateComplianceScenario(
  scenarioId: ComplianceScenarioId
): ComplianceScenarioResult {
  if (scenarioId === 'allowed') {
    return {
      id: 'allowed',
      label: 'Permitted Call',
      requestSummary: 'Outbound Call to Dr. Sunita Nambiar (+91 98201 44120)',
      timestamp: '14:20:08 IST',
      outcome: 'allowed',
      outcomeLabel: 'Cleared for Dispatch',
      steps: [
        {
          id: 'consent',
          title: 'Consent & DNC Registry Check',
          detail: 'Lead opted in via web enquiry form; not listed on tenant DNC registry.',
          status: 'pass',
        },
        {
          id: 'quiet_hours',
          title: 'TRAI Calling Window Validation',
          detail: 'Recipient local time 14:20 IST falls within 09:00–21:00 permitted window.',
          status: 'pass',
        },
        {
          id: 'frequency',
          title: 'Daily Frequency Cap Check',
          detail: '1 of 3 permitted daily contact attempts used in rolling 24h window.',
          status: 'pass',
        },
      ],
    };
  }

  if (scenarioId === 'quiet_hours') {
    return {
      id: 'quiet_hours',
      label: 'Quiet Hours Block',
      requestSummary: 'Outbound Call to Vikram Malhotra (+91 98114 78230)',
      timestamp: '21:18:44 IST',
      outcome: 'blocked',
      outcomeLabel: 'Blocked · Quiet Hours',
      steps: [
        {
          id: 'consent',
          title: 'Consent & DNC Registry Check',
          detail: 'Active enquiry consent verified; no opt-out flag on lead profile.',
          status: 'pass',
        },
        {
          id: 'quiet_hours',
          title: 'TRAI Calling Window Validation',
          detail: 'Blocked: 21:18 IST exceeds tenant quiet-hours cutoff (21:00 IST). Rescheduled for 09:00 IST.',
          status: 'blocked',
        },
        {
          id: 'audit',
          title: 'Immutable Compliance Audit Logged',
          detail: 'HTTP 403 block recorded against user session and tenant compliance log.',
          status: 'pass',
        },
      ],
    };
  }

  return {
    id: 'frequency_cap',
    label: 'Frequency Cap Block',
    requestSummary: 'Outbound Message to Rohan Deshmukh (+91 98220 55814)',
    timestamp: '16:04:19 IST',
    outcome: 'blocked',
    outcomeLabel: 'Blocked · Frequency Cap',
    steps: [
      {
        id: 'consent',
        title: 'Consent & DNC Registry Check',
        detail: 'Contact verified opted-in via inbound lead capture.',
        status: 'pass',
      },
      {
        id: 'quiet_hours',
        title: 'Timezone & Calling Window Validation',
        detail: 'Recipient local time 16:04 IST is inside the permitted outreach window.',
        status: 'pass',
      },
      {
        id: 'frequency',
        title: 'Frequency Limit Exceeded',
        detail: 'Tenant policy MAX_CONTACTS_24H (2/2 reached): outbound dispatch paused until cooldown expires.',
        status: 'blocked',
      },
    ],
  };
}
