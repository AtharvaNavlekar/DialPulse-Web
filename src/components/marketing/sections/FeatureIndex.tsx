import React, { useState } from 'react';
import { PipelineMockup } from '@/components/marketing/mockups/PipelineMockup';
import { OmnichannelMockup } from '@/components/marketing/mockups/OmnichannelMockup';
import { AnalyticsMockup } from '@/components/marketing/mockups/AnalyticsMockup';
import { ComplianceMockup } from '@/components/marketing/mockups/ComplianceMockup';

const CAPABILITIES = [
  {
    num: '01.',
    title: 'Leads & Pipeline',
    desc: 'Role-scoped lead lists and Kanban boards with keyboard-accessible stage updates and estimated deal values.',
  },
  {
    num: '02.',
    title: 'Calling & Dispositions',
    desc: 'In-browser call logging with structured dispositions, callback reminders, and automated compliance verification.',
  },
  {
    num: '03.',
    title: 'Messages Inbox',
    desc: 'Unified customer conversations and call timelines in one tenant-isolated workspace with opt-out safeguards.',
  },
  {
    num: '04.',
    title: 'Reports & Intelligence',
    desc: 'Tabular pipeline snapshots, period comparisons, and bar-or-table reporting scoped to each role.',
  },
  {
    num: '05.',
    title: 'Compliance Engine',
    desc: 'Pre-dispatch evaluation for DNC registries, TRAI quiet-hour cutoffs, and rolling 24-hour frequency caps.',
  },
];

interface FeatureIndexProps {
  activeTab?: number;
  onTabChange?: (index: number) => void;
}

export function FeatureIndex({ activeTab: controlledTab, onTabChange }: FeatureIndexProps = {}) {
  const [internalTab, setInternalTab] = useState(0);
  const activeTab = controlledTab ?? internalTab;

  const handleSelectTab = (index: number) => {
    setInternalTab(index);
    onTabChange?.(index);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
      {/* Left Navigation List */}
      <div
        role="tablist"
        aria-label="Platform capabilities"
        className="lg:col-span-4 flex flex-col gap-2 min-w-0"
      >
        {CAPABILITIES.map((feat, i) => {
          const isActive = activeTab === i;
          return (
            <button
              key={feat.num}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => handleSelectTab(i)}
              className={`w-full min-h-[44px] text-left p-4 rounded-[12px] border transition-colors duration-150 cursor-pointer ${
                isActive
                  ? 'bg-[#D9F2EC]/65 border-[#00695C]/40'
                  : 'bg-[#FFFFFF] border-[#D8E0DD] hover:bg-[#F7F9F8]'
              }`}
            >
              <div className="flex items-baseline gap-2.5">
                <span
                  className={`font-mono text-xs font-semibold tabular-nums shrink-0 ${
                    isActive ? 'text-[#00695C]' : 'text-[#52605C]'
                  }`}
                >
                  {feat.num}
                </span>
                <h3
                  className={`text-sm sm:text-base font-display font-bold tracking-tight ${
                    isActive ? 'text-[#00201B]' : 'text-[#18211F]'
                  }`}
                >
                  {feat.title}
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-[#52605C] mt-1.5 leading-relaxed pl-7">
                {feat.desc}
              </p>
            </button>
          );
        })}
      </div>

      {/* Right Interactive Preview Surface */}
      <div className="lg:col-span-8 min-w-0 flex">
        <div className="w-full min-h-[440px]">
          {activeTab === 0 && <PipelineMockup />}
          {(activeTab === 1 || activeTab === 2) && <OmnichannelMockup />}
          {activeTab === 3 && <AnalyticsMockup />}
          {activeTab === 4 && <ComplianceMockup />}
        </div>
      </div>
    </div>
  );
}
