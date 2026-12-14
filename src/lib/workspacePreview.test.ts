import test from 'node:test';
import assert from 'node:assert/strict';
import {
  WORKSPACE_ROLE_PRESETS,
  INITIAL_KANBAN_LEADS,
  filterAttentionItems,
  advanceLeadStage,
  evaluateComplianceScenario,
} from './workspacePreview';

test('role presets map accurately to Client-CRM plain business terminology', () => {
  assert.equal(WORKSPACE_ROLE_PRESETS.owner.dashboardTitle, 'Executive Operations Dashboard');
  assert.equal(WORKSPACE_ROLE_PRESETS.owner.scopeLabel, 'Company');
  assert.equal(WORKSPACE_ROLE_PRESETS.manager.scopeLabel, 'Managed Teams');
  assert.equal(WORKSPACE_ROLE_PRESETS.telecaller.dashboardTitle, 'My Sales Workspace');
  assert.equal(WORKSPACE_ROLE_PRESETS.telecaller.scopeLabel, 'Own Records');
});

test('filterAttentionItems filters by category and search query', () => {
  const ownerItems = WORKSPACE_ROLE_PRESETS.owner.attentionItems;
  const complianceOnly = filterAttentionItems(ownerItems, 'compliance', '');
  assert.equal(complianceOnly.length, 2);
  assert.ok(complianceOnly.every((item) => item.category === 'compliance'));

  const searchMatch = filterAttentionItems(ownerItems, 'all', 'sunita');
  assert.equal(searchMatch.length, 1);
  assert.equal(searchMatch[0].leadName, 'Dr. Sunita Nambiar');

  const noMatch = filterAttentionItems(ownerItems, 'uncontacted', 'rohan');
  assert.equal(noMatch.length, 0);
});

test('advanceLeadStage cycles a lead across Kanban stages deterministically', () => {
  const step1 = advanceLeadStage(INITIAL_KANBAN_LEADS, 'lead-1');
  assert.equal(step1.find((l) => l.id === 'lead-1')?.stage, 'Contacted');

  const step2 = advanceLeadStage(step1, 'lead-1');
  assert.equal(step2.find((l) => l.id === 'lead-1')?.stage, 'Qualified');

  const step3 = advanceLeadStage(step2, 'lead-1');
  assert.equal(step3.find((l) => l.id === 'lead-1')?.stage, 'New');
});

test('evaluateComplianceScenario returns deterministic outcomes for allowed, quiet hours, and frequency cap', () => {
  const allowed = evaluateComplianceScenario('allowed');
  assert.equal(allowed.outcome, 'allowed');
  assert.ok(allowed.steps.every((s) => s.status === 'pass'));

  const quiet = evaluateComplianceScenario('quiet_hours');
  assert.equal(quiet.outcome, 'blocked');
  assert.equal(quiet.steps.some((s) => s.id === 'quiet_hours' && s.status === 'blocked'), true);

  const freq = evaluateComplianceScenario('frequency_cap');
  assert.equal(freq.outcome, 'blocked');
  assert.equal(freq.steps.some((s) => s.id === 'frequency' && s.status === 'blocked'), true);
});
