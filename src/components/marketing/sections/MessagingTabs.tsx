import React, { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { ArrowRight, MessageSquare, Smartphone, Zap, FileText } from 'lucide-react';
import { OmnichannelMockup } from '@/components/marketing/mockups/OmnichannelMockup';

export function MessagingTabs() {
  const [activeTab, setActiveTab] = useState('inbox');

  const tabs = [
    { id: 'inbox', label: 'Unified Inbox', icon: MessageSquare },
    { id: 'whatsapp', label: 'WhatsApp', icon: Smartphone },
    { id: 'broadcasts', label: 'Bulk Broadcasts', icon: Zap },
    { id: 'templates', label: 'Templates', icon: FileText },
  ];

  return (
    <section className="py-14 md:py-20 bg-[#0B1E36] relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <div className="text-xs sm:text-sm font-bold text-cyan-400 tracking-widest uppercase mb-3">Unified Communications</div>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mb-5 leading-tight">
            Every message in one place.
          </h2>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            Don't force your agents to switch tabs. DialPulse brings WhatsApp, SMS, and Email into a single threaded interface linked directly to the lead profile.
          </p>
        </div>

        <div className="flex justify-center mb-8 sm:mb-10">
          <div className="inline-flex flex-wrap justify-center gap-1.5 bg-slate-800/50 p-1.5 rounded-2xl border border-slate-700/50 max-w-full">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`min-h-[44px] flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all ${
                  activeTab === tab.id
                    ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
                    : 'text-slate-400 hover:text-slate-200 border border-transparent'
                }`}
              >
                <tab.icon className="w-4 h-4 shrink-0" />
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="max-w-6xl mx-auto relative transition-opacity duration-300">
           {/* In a real app we'd swap mockups based on activeTab. For now we use the main mockup for all or slightly tweak opacity/content */}
           <div className={`transition-opacity duration-300 ${activeTab === 'inbox' ? 'opacity-100' : 'opacity-80'}`}>
              <OmnichannelMockup />
           </div>
        </div>
      </div>
    </section>
  );
}
