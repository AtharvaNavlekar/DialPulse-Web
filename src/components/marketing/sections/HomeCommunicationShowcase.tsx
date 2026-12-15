import React from 'react';
import { Link } from 'react-router-dom';
import {
  MessageSquare,
  PhoneCall,
  Clock,
  ShieldCheck,
  Lock,
  FileCheck2,
  ArrowRight,
} from 'lucide-react';
import { OmnichannelMockup } from '@/components/marketing/mockups/OmnichannelMockup';

const LEFT_CAPABILITIES = [
  {
    icon: MessageSquare,
    title: 'Unified Conversation History',
    detail:
      'Every customer message and call disposition stays attached to the lead timeline chronologically.',
  },
  {
    icon: PhoneCall,
    title: 'Calling & Dispositions',
    detail:
      'Log structured call outcomes and schedule next actions directly inside the same workspace.',
  },
  {
    icon: Clock,
    title: 'Follow-Up & SLA Control',
    detail:
      'Due callbacks and uncontacted enquiries surface automatically before leads go cold.',
  },
];

const RIGHT_CAPABILITIES = [
  {
    icon: ShieldCheck,
    title: 'Pre-Dispatch Compliance Gate',
    detail:
      'DNC registries, TRAI calling windows, and 24-hour frequency caps are verified before outreach.',
  },
  {
    icon: Lock,
    title: 'Tenant-Isolated Messaging',
    detail:
      'Conversations remain strictly scoped to the signed-in organization and authorized role tier.',
  },
  {
    icon: FileCheck2,
    title: 'Audit-Ready Activity Logs',
    detail:
      'Every sent follow-up, opt-out update, and call record writes to the immutable tenant audit trail.',
  },
];

export function HomeCommunicationShowcase() {
  return (
    <section className="py-20 sm:py-24 lg:py-28 bg-[#FFFFFF] border-b border-[#D8E0DD]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Centered Header */}
        <div className="max-w-2xl mx-auto text-center mb-12 lg:mb-16">
          <p className="text-xs font-mono font-semibold text-[#00695C] tracking-[0.08em] mb-3">
            Connected Communication Workspace
          </p>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#18211F] tracking-tight leading-[1.14] mb-4">
            Calling, Messages, and follow-ups anchored to every lead.
          </h2>
          <p className="text-[15px] sm:text-base text-[#52605C] leading-relaxed">
            Switch between customer threads, review consent status, and send compliant follow-ups inside one browser-based communication hub.
          </p>
        </div>

        {/* 3-Column PeopleVision-Inspired Composition: Labels Left · Interactive Workspace Center · Labels Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-7 items-center">
          {/* Left Capabilities */}
          <div className="lg:col-span-3 space-y-6 order-2 lg:order-1">
            {LEFT_CAPABILITIES.map((cap) => {
              const Icon = cap.icon;
              return (
                <div
                  key={cap.title}
                  className="p-4 sm:p-5 rounded-[14px] border border-[#E5ECE9] bg-[#F7F9F8] lg:text-right"
                >
                  <div className="flex items-center lg:justify-end gap-2.5 mb-2">
                    <div className="w-8 h-8 rounded-[8px] bg-[#CCE8E1] text-[#00201B] flex items-center justify-center shrink-0 lg:order-2">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <h3 className="text-sm sm:text-[15px] font-display font-bold text-[#18211F] tracking-tight">
                      {cap.title}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-[13px] text-[#52605C] leading-relaxed">
                    {cap.detail}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Center Product Showcase */}
          <div className="lg:col-span-6 order-1 lg:order-2">
            <div className="rounded-[20px] p-2.5 sm:p-3.5 bg-gradient-to-b from-[#CCE8E1]/50 via-[#F1F5F3] to-[#F7F9F8] border border-[#D8E0DD] shadow-[0_24px_60px_-24px_rgba(0,32,27,0.16)]">
              <OmnichannelMockup />
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-[#52605C]">
              <span>Interactive simulated inbox · Select a conversation or test a follow-up reply</span>
              <span aria-hidden="true">·</span>
              <Link
                to="/solutions/customer-communication"
                className="inline-flex items-center gap-1 font-semibold text-[#00695C] hover:text-[#004D40]"
              >
                <span>Communication workflow</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Right Capabilities */}
          <div className="lg:col-span-3 space-y-6 order-3">
            {RIGHT_CAPABILITIES.map((cap) => {
              const Icon = cap.icon;
              return (
                <div
                  key={cap.title}
                  className="p-4 sm:p-5 rounded-[14px] border border-[#E5ECE9] bg-[#F7F9F8] text-left"
                >
                  <div className="flex items-center gap-2.5 mb-2">
                    <div className="w-8 h-8 rounded-[8px] bg-[#CCE8E1] text-[#00201B] flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <h3 className="text-sm sm:text-[15px] font-display font-bold text-[#18211F] tracking-tight">
                      {cap.title}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-[13px] text-[#52605C] leading-relaxed">
                    {cap.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
