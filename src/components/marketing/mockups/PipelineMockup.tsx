import React, { useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import {
  INITIAL_KANBAN_LEADS,
  advanceLeadStage,
  type PreviewKanbanLead,
} from '@/lib/workspacePreview';

const STAGES: Array<PreviewKanbanLead['stage']> = ['New', 'Contacted', 'Qualified'];

export function PipelineMockup() {
  const [leads, setLeads] = useState<PreviewKanbanLead[]>(INITIAL_KANBAN_LEADS);
  const [query, setQuery] = useState('');

  const filteredLeads = leads.filter(
    (lead) =>
      !query.trim() ||
      lead.name.toLowerCase().includes(query.trim().toLowerCase()) ||
      lead.contact.toLowerCase().includes(query.trim().toLowerCase())
  );

  const handleAdvance = (leadId: string) => {
    setLeads((prev) => advanceLeadStage(prev, leadId));
  };

  return (
    <div className="w-full h-full bg-[#FFFFFF] rounded-[16px] border border-[#D8E0DD] flex flex-col overflow-hidden text-left">
      {/* Header */}
      <div className="px-5 py-3.5 border-b border-[#D8E0DD] flex flex-wrap items-center justify-between gap-3 bg-[#F7F9F8]">
        <div>
          <h3 className="font-display font-bold text-base sm:text-lg text-[#18211F] tracking-tight">
            Pipeline Board
          </h3>
          <p className="text-xs text-[#52605C]">
            Keyboard-accessible stage progression · Click Advance to move a lead
          </p>
        </div>

        <div className="relative w-full sm:w-56">
          <Search
            className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#52605C]"
            aria-hidden="true"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Filter pipeline leads"
            placeholder="Filter leads..."
            className="w-full h-9 pl-8 pr-3 rounded-[8px] border border-[#D8E0DD] bg-white text-xs text-[#18211F] placeholder:text-[#52605C] focus:outline-none focus:border-[#00695C]"
          />
        </div>
      </div>

      {/* Board Columns */}
      <div className="flex-1 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#E5ECE9] bg-[#F7F9F8]/60">
        {STAGES.map((stage) => {
          const stageLeads = filteredLeads.filter((l) => l.stage === stage);
          return (
            <div key={stage} className="p-4 flex flex-col gap-3 min-w-0">
              <div className="flex items-center justify-between pb-2 border-b border-[#E5ECE9]">
                <span className="text-xs font-bold text-[#18211F] tracking-tight">{stage}</span>
                <span className="text-xs font-mono tabular-nums text-[#52605C]">
                  {stageLeads.length}
                </span>
              </div>

              <div className="flex flex-col gap-2.5">
                {stageLeads.map((card) => (
                  <div
                    key={card.id}
                    className="bg-white p-3.5 rounded-[12px] border border-[#D8E0DD] hover:border-[#00695C]/50 transition-colors"
                  >
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <div className="font-semibold text-sm text-[#18211F] leading-snug">
                        {card.name}
                      </div>
                      <span className="text-xs font-mono font-semibold text-[#00695C] tabular-nums shrink-0">
                        {card.value}
                      </span>
                    </div>
                    <div className="text-xs text-[#52605C] mb-3">
                      {card.contact} · {card.owner}
                    </div>
                    <div className="pt-2.5 border-t border-[#F1F5F3] flex items-center justify-between">
                      <span className="text-[11px] text-[#52605C]">Stage: {card.stage}</span>
                      <button
                        type="button"
                        onClick={() => handleAdvance(card.id)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#00695C] hover:text-[#004D40] cursor-pointer"
                      >
                        <span>Advance</span>
                        <ArrowRight className="w-3 h-3" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                ))}

                {stageLeads.length === 0 && (
                  <div className="p-4 rounded-[12px] border border-dashed border-[#D8E0DD] text-xs text-[#52605C] text-center">
                    No leads in {stage}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
