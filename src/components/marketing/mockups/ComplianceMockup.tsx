import React, { useState } from 'react';
import { ShieldCheck, CheckCircle2, XCircle, Smartphone } from 'lucide-react';
import {
  evaluateComplianceScenario,
  type ComplianceScenarioId,
} from '@/lib/workspacePreview';

const SCENARIOS: Array<{ id: ComplianceScenarioId; label: string }> = [
  { id: 'frequency_cap', label: 'Frequency Cap' },
  { id: 'quiet_hours', label: 'Quiet Hours' },
  { id: 'allowed', label: 'Permitted Call' },
];

export function ComplianceMockup() {
  const [scenarioId, setScenarioId] = useState<ComplianceScenarioId>('frequency_cap');
  const evaluation = evaluateComplianceScenario(scenarioId);

  return (
    <div className="w-full h-full bg-[#FFFFFF] rounded-[16px] border border-[#D8E0DD] flex flex-col overflow-hidden text-left">
      {/* Header */}
      <div className="px-5 py-4 border-b border-[#D8E0DD] bg-[#F7F9F8] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 rounded-[10px] bg-[#D9F2EC] text-[#00695C] flex items-center justify-center shrink-0">
            <ShieldCheck className="w-5 h-5" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <h3 className="text-[#18211F] font-display font-bold text-base sm:text-lg leading-tight">
              Policy Engine Evaluation
            </h3>
            <p className="text-xs text-[#52605C]">
              Deterministic pre-dispatch enforcement · Test a scenario
            </p>
          </div>
        </div>

        {/* Interactive Scenario Switcher */}
        <div
          role="tablist"
          aria-label="Compliance scenarios"
          className="inline-flex items-center p-0.5 rounded-[8px] bg-[#E5ECE9] border border-[#D8E0DD]"
        >
          {SCENARIOS.map((sc) => {
            const active = scenarioId === sc.id;
            return (
              <button
                key={sc.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setScenarioId(sc.id)}
                className={`px-2.5 py-1 rounded-[6px] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  active ? 'bg-white text-[#00695C]' : 'text-[#52605C] hover:text-[#18211F]'
                }`}
              >
                {sc.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Request Summary & Outcome */}
      <div className="p-5 space-y-4 flex-1">
        <div className="rounded-[12px] border border-[#D8E0DD] bg-[#F7F9F8] p-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-8 h-8 rounded-[8px] bg-white border border-[#D8E0DD] flex items-center justify-center text-[#52605C] shrink-0">
              <Smartphone className="w-4 h-4" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <div className="text-xs font-semibold text-[#18211F] truncate">
                {evaluation.requestSummary}
              </div>
              <div className="text-[11px] font-mono text-[#52605C] tabular-nums">
                Evaluated at {evaluation.timestamp}
              </div>
            </div>
          </div>

          <div
            className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-[6px] border whitespace-nowrap shrink-0 ${
              evaluation.outcome === 'allowed'
                ? 'bg-[#D1FAE5] text-[#064E3B] border-[#047857]/25'
                : 'bg-[#FFDAD6] text-[#410002] border-[#BA1A1A]/25'
            }`}
          >
            {evaluation.outcome === 'allowed' ? (
              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            <span>{evaluation.outcomeLabel}</span>
          </div>
        </div>

        {/* Hairline-Divided Evaluation Steps (Zero thick border-l-4 stripes) */}
        <div className="rounded-[12px] border border-[#D8E0DD] divide-y divide-[#E5ECE9] overflow-hidden">
          {evaluation.steps.map((step) => {
            const isBlocked = step.status === 'blocked';
            return (
              <div
                key={step.id}
                className={`p-3.5 flex items-start justify-between gap-3 ${
                  isBlocked ? 'bg-[#FFDAD6]/35' : 'bg-white'
                }`}
              >
                <div className="flex items-start gap-3 min-w-0">
                  {isBlocked ? (
                    <XCircle
                      className="w-4 h-4 text-[#BA1A1A] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                  ) : (
                    <CheckCircle2
                      className="w-4 h-4 text-[#047857] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                  )}
                  <div className="min-w-0">
                    <div
                      className={`text-xs font-semibold ${
                        isBlocked ? 'text-[#410002]' : 'text-[#18211F]'
                      }`}
                    >
                      {step.title}
                    </div>
                    <p
                      className={`text-xs mt-0.5 leading-relaxed ${
                        isBlocked ? 'text-[#7F1D1D]' : 'text-[#52605C]'
                      }`}
                    >
                      {step.detail}
                    </p>
                  </div>
                </div>
                <span
                  className={`text-[11px] font-mono font-semibold shrink-0 ${
                    isBlocked ? 'text-[#BA1A1A]' : 'text-[#047857]'
                  }`}
                >
                  {isBlocked ? 'Blocked' : 'Passed'}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
