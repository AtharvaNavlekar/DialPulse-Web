import React, { useState } from 'react';
import { Phone, MessageSquare, CheckCheck, ShieldCheck, Send } from 'lucide-react';

interface ThreadMessage {
  id: string;
  sender: 'agent' | 'lead';
  text: string;
  time: string;
}

interface PreviewThread {
  id: string;
  name: string;
  initials: string;
  channel: 'Messages' | 'Call Log';
  lastTime: string;
  consentNote: string;
  messages: ThreadMessage[];
}

const INITIAL_THREADS: PreviewThread[] = [
  {
    id: 't1',
    name: 'Dr. Sunita Nambiar',
    initials: 'SN',
    channel: 'Messages',
    lastTime: '04:33 pm',
    consentNote: 'Opted-in · TRAI window permitted',
    messages: [
      {
        id: 'm1',
        sender: 'agent',
        text: 'Hello Dr. Nambiar, sharing the pre-approved home loan rate sheet we discussed on our call.',
        time: '04:18 pm',
      },
      {
        id: 'm2',
        sender: 'lead',
        text: 'Received, thank you. Can we review the tenure options tomorrow at 11 am?',
        time: '04:33 pm',
      },
    ],
  },
  {
    id: 't2',
    name: 'Vikram Malhotra',
    initials: 'VM',
    channel: 'Call Log',
    lastTime: '02:10 pm',
    consentNote: 'Opted-in · 1 of 3 daily touches used',
    messages: [
      {
        id: 'm3',
        sender: 'agent',
        text: 'Outbound call logged (04m 18s) · Disposition: Follow-up scheduled for commercial floor plan.',
        time: '02:10 pm',
      },
      {
        id: 'm4',
        sender: 'lead',
        text: 'Please send the revised commercial layout PDF here so my partner can review.',
        time: '02:14 pm',
      },
    ],
  },
  {
    id: 't3',
    name: 'Ananya Kulkarni',
    initials: 'AK',
    channel: 'Messages',
    lastTime: 'Yesterday',
    consentNote: 'Opted-in · DNC verified clear',
    messages: [
      {
        id: 'm5',
        sender: 'agent',
        text: 'Hi Ananya, your documentation checklist for Pune Desk is ready inside your lead file.',
        time: 'Yesterday',
      },
    ],
  },
];

export function OmnichannelMockup() {
  const [threads, setThreads] = useState<PreviewThread[]>(INITIAL_THREADS);
  const [activeId, setActiveId] = useState<string>('t1');
  const [draft, setDraft] = useState('');

  const activeThread = threads.find((t) => t.id === activeId) ?? threads[0];

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setThreads((prev) =>
      prev.map((thread) =>
        thread.id === activeThread.id
          ? {
              ...thread,
              lastTime: 'Just now',
              messages: [
                ...thread.messages,
                { id: `m-${Date.now()}`, sender: 'agent', text, time: 'Just now' },
              ],
            }
          : thread
      )
    );
    setDraft('');
  };

  return (
    <div className="w-full h-full bg-[#FFFFFF] rounded-[16px] border border-[#D8E0DD] flex flex-col md:flex-row overflow-hidden text-left">
      {/* Conversations List */}
      <div className="w-full md:w-5/12 border-b md:border-b-0 md:border-r border-[#D8E0DD] bg-[#F7F9F8] flex flex-col min-w-0">
        <div className="px-4 py-3 border-b border-[#D8E0DD] bg-white">
          <div className="text-sm font-display font-bold text-[#18211F]">Messages</div>
          <div className="text-xs text-[#52605C]">Unified call & message timeline</div>
        </div>

        <div className="flex-1 divide-y divide-[#E5ECE9]">
          {threads.map((thread) => {
            const active = thread.id === activeThread.id;
            const lastMsg = thread.messages[thread.messages.length - 1];
            return (
              <button
                key={thread.id}
                type="button"
                onClick={() => setActiveId(thread.id)}
                className={`w-full text-left p-3.5 flex items-start gap-3 transition-colors cursor-pointer ${
                  active ? 'bg-[#D9F2EC]/55' : 'hover:bg-white'
                }`}
              >
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                    active ? 'bg-[#00695C] text-white' : 'bg-[#E5ECE9] text-[#18211F]'
                  }`}
                >
                  {thread.initials}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#18211F] truncate">
                      {thread.name}
                    </span>
                    <span className="text-[11px] font-mono text-[#52605C] shrink-0 tabular-nums">
                      {thread.lastTime}
                    </span>
                  </div>
                  <p className="text-xs text-[#52605C] truncate mt-0.5">{lastMsg?.text}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Thread */}
      <div className="flex-1 flex flex-col bg-white min-w-0">
        <div className="px-4 py-3 border-b border-[#D8E0DD] flex items-center justify-between gap-2">
          <div className="min-w-0">
            <div className="text-sm font-semibold text-[#18211F] truncate">{activeThread.name}</div>
            <div className="text-xs text-[#52605C] truncate">{activeThread.consentNote}</div>
          </div>
          <span className="inline-flex items-center gap-1 text-xs font-medium text-[#047857] shrink-0">
            <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
            <span>DNC Clear</span>
          </span>
        </div>

        <div className="flex-1 p-4 space-y-3 bg-[#F7F9F8]/60 overflow-y-auto min-h-[240px]">
          {activeThread.messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.sender === 'agent' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[85%] rounded-[12px] px-3.5 py-2.5 text-xs leading-relaxed ${
                  msg.sender === 'agent'
                    ? 'bg-[#00695C] text-white'
                    : 'bg-white border border-[#D8E0DD] text-[#18211F]'
                }`}
              >
                <p>{msg.text}</p>
                <div
                  className={`flex items-center justify-end gap-1 mt-1 text-[10px] font-mono tabular-nums ${
                    msg.sender === 'agent' ? 'text-[#CCE8E1]' : 'text-[#52605C]'
                  }`}
                >
                  <span>{msg.time}</span>
                  {msg.sender === 'agent' && <CheckCheck className="w-3 h-3" aria-hidden="true" />}
                </div>
              </div>
            </div>
          ))}
        </div>

        <form onSubmit={handleSend} className="p-3 border-t border-[#D8E0DD] bg-white">
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              aria-label={`Message ${activeThread.name}`}
              placeholder="Write a compliant follow-up message..."
              className="flex-1 min-w-0 h-10 px-3 rounded-[8px] border border-[#D8E0DD] bg-[#F7F9F8] text-xs text-[#18211F] placeholder:text-[#52605C] focus:outline-none focus:border-[#00695C] focus:bg-white"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 h-10 px-3.5 rounded-[8px] bg-[#00695C] hover:bg-[#005449] text-white text-xs font-semibold transition-colors cursor-pointer shrink-0"
            >
              <Send className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Send</span>
            </button>
          </div>
          <div className="flex items-center justify-between mt-2 text-[11px] text-[#52605C]">
            <span className="inline-flex items-center gap-1.5">
              {activeThread.channel === 'Call Log' ? (
                <Phone className="w-3 h-3 text-[#00695C]" aria-hidden="true" />
              ) : (
                <MessageSquare className="w-3 h-3 text-[#00695C]" aria-hidden="true" />
              )}
              <span>Logged to tenant audit trail</span>
            </span>
            <span>Simulated preview</span>
          </div>
        </form>
      </div>
    </div>
  );
}
