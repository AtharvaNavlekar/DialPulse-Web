import React, { useState } from 'react';
import { BarChart2, Table2 } from 'lucide-react';

const REPORT_DATA = {
  month: {
    label: 'This month',
    metrics: [
      { label: 'OPEN PIPELINE', value: '₹5.00 Cr', note: '38 active leads' },
      { label: 'CONNECT RATE', value: '44.6%', note: '+3.8% vs prior month' },
      { label: 'WON VALUE', value: '₹85.00 L', note: '3 closed opportunities' },
    ],
    stages: [
      { name: 'New Enquiries', count: 16, share: 40, value: '₹2.65 Cr' },
      { name: 'Contacted', count: 12, share: 30, value: '₹1.25 Cr' },
      { name: 'Qualified', count: 7, share: 18, value: '₹72.00 L' },
      { name: 'Follow-up Due', count: 3, share: 8, value: '₹38.00 L' },
    ],
  },
  quarter: {
    label: 'Last 90 days',
    metrics: [
      { label: 'OPEN PIPELINE', value: '₹14.20 Cr', note: '112 active leads' },
      { label: 'CONNECT RATE', value: '41.2%', note: '+6.1% quarter over quarter' },
      { label: 'WON VALUE', value: '₹2.95 Cr', note: '11 closed opportunities' },
    ],
    stages: [
      { name: 'New Enquiries', count: 44, share: 39, value: '₹6.40 Cr' },
      { name: 'Contacted', count: 35, share: 31, value: '₹4.10 Cr' },
      { name: 'Qualified', count: 22, share: 20, value: '₹2.55 Cr' },
      { name: 'Follow-up Due', count: 11, share: 10, value: '₹1.15 Cr' },
    ],
  },
};

export function AnalyticsMockup() {
  const [range, setRange] = useState<'month' | 'quarter'>('month');
  const [viewMode, setViewMode] = useState<'bars' | 'table'>('bars');
  const active = REPORT_DATA[range];

  return (
    <div className="w-full h-full bg-[#FFFFFF] rounded-[16px] border border-[#D8E0DD] flex flex-col overflow-hidden text-left">
      {/* Header */}
      <div className="px-5 py-3.5 border-b border-[#D8E0DD] bg-[#F7F9F8] flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-display font-bold text-base sm:text-lg text-[#18211F] tracking-tight">
            Reports & Pipeline Intelligence
          </h3>
          <p className="text-xs text-[#52605C]">
            Role-scoped metrics with tabular alignment and bar/table views
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="inline-flex items-center p-0.5 rounded-[8px] bg-[#E5ECE9] border border-[#D8E0DD]">
            <button
              type="button"
              onClick={() => setRange('month')}
              className={`px-2.5 py-1 rounded-[6px] text-xs font-semibold cursor-pointer transition-colors ${
                range === 'month' ? 'bg-white text-[#00695C]' : 'text-[#52605C]'
              }`}
            >
              This month
            </button>
            <button
              type="button"
              onClick={() => setRange('quarter')}
              className={`px-2.5 py-1 rounded-[6px] text-xs font-semibold cursor-pointer transition-colors ${
                range === 'quarter' ? 'bg-white text-[#00695C]' : 'text-[#52605C]'
              }`}
            >
              Last 90 days
            </button>
          </div>
        </div>
      </div>

      {/* Hairline-Divided Metric Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#E5ECE9] border-b border-[#D8E0DD]">
        {active.metrics.map((metric) => (
          <div key={metric.label} className="p-4">
            <div className="text-[11px] font-semibold text-[#52605C] tracking-wide">
              {metric.label}
            </div>
            <div className="text-2xl font-display font-bold text-[#18211F] tabular-nums tracking-tight mt-1">
              {metric.value}
            </div>
            <div className="text-xs text-[#52605C] mt-1">{metric.note}</div>
          </div>
        ))}
      </div>

      {/* Breakdown Area */}
      <div className="p-5 flex-1 flex flex-col justify-between bg-[#F7F9F8]/40">
        <div>
          <div className="flex items-center justify-between gap-2 mb-4">
            <span className="text-xs font-bold text-[#18211F]">
              Stage Conversion Breakdown · {active.label}
            </span>
            <div className="inline-flex items-center p-0.5 rounded-full border border-[#D8E0DD] bg-[#F1F5F3]">
              <button
                type="button"
                onClick={() => setViewMode('bars')}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold cursor-pointer ${
                  viewMode === 'bars' ? 'bg-white text-[#18211F]' : 'text-[#52605C]'
                }`}
              >
                <BarChart2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Bars</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('table')}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold cursor-pointer ${
                  viewMode === 'table' ? 'bg-white text-[#18211F]' : 'text-[#52605C]'
                }`}
              >
                <Table2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Table</span>
              </button>
            </div>
          </div>

          {viewMode === 'bars' ? (
            <div className="space-y-4">
              {active.stages.map((stage) => (
                <div key={stage.name} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs gap-2">
                    <span className="font-semibold text-[#18211F]">{stage.name}</span>
                    <span className="font-mono tabular-nums text-[#52605C] flex items-center gap-4">
                      <span>{stage.count} leads</span>
                      <span>{stage.share}%</span>
                      <span className="font-semibold text-[#18211F]">{stage.value}</span>
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-[#E5ECE9] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#00695C] transition-all duration-200"
                      style={{ width: `${stage.share * 2}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="overflow-x-auto bg-white rounded-[12px] border border-[#D8E0DD]">
              <table className="w-full text-left text-xs tabular-nums">
                <thead>
                  <tr className="border-b border-[#E5ECE9] text-[#52605C] bg-[#F7F9F8]">
                    <th className="py-2.5 px-3 font-semibold">Stage</th>
                    <th className="py-2.5 px-3 font-semibold text-right">Leads</th>
                    <th className="py-2.5 px-3 font-semibold text-right">Share</th>
                    <th className="py-2.5 px-3 font-semibold text-right">Value</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5ECE9]">
                  {active.stages.map((stage) => (
                    <tr key={stage.name}>
                      <td className="py-2.5 px-3 font-semibold text-[#18211F]">{stage.name}</td>
                      <td className="py-2.5 px-3 text-right font-mono text-[#52605C]">
                        {stage.count}
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono text-[#52605C]">
                        {stage.share}%
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono font-semibold text-[#18211F]">
                        {stage.value}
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
  );
}
