import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { PixelTile, type Accent, type PixelIconName } from './PixelIcon';
import { BookCallCta, CONTAINER, FILL, Reveal, SectionHead } from './services/shared';

const AGENTS: { title: string; body: string; icon: PixelIconName; accent: Accent; day: [string, string][]; tools: string }[] = [
  { title: 'AI Sales Agents', body: 'Qualify leads, send follow-ups, update CRMs and move deals forward automatically, without missing opportunities.', icon: 'chart', accent: 'mint', day: [['9:47 pm', 'New enquiry answered'], ['9:49 pm', 'Budget and team size confirmed'], ['9:50 pm', 'Call booked for Thursday'], ['Thu', 'Notes ready before the call']], tools: 'HubSpot, Gmail, your calendar' },
  { title: 'AI Customer Support Agents', body: 'Answer customer questions instantly, resolve common issues and escalate only when human input is needed.', icon: 'chat', accent: 'sky', day: [['10:02', 'Delivery question answered'], ['10:05', 'Address changed in the shop'], ['10:11', 'Refund above the limit: sent to you'], ['10:14', 'You approved, customer told']], tools: 'Intercom, Slack, your help pages' },
  { title: 'AI Operations Agents', body: 'Automate internal processes like reporting, data handling, task coordination and documentation management.', icon: 'list', accent: 'sun', day: [['7:00', 'Yesterday’s orders checked'], ['7:04', 'Two missing entries flagged'], ['8:30', 'Report posted in Slack'], ['4:00 pm', 'Open tasks chased']], tools: 'Google Sheets, Notion, Airtable' },
  { title: 'Marketing and Outreach Agents', body: 'Personalize outreach, generate content drafts and manage campaigns across platforms at scale.', icon: 'horn', accent: 'pink', day: [['Mon', 'Ten accounts researched'], ['Mon', 'First messages drafted for review'], ['Wed', 'Article turned into three posts'], ['Fri', 'Replies sorted by interest']], tools: 'LinkedIn drafts, email, your CRM' },
  { title: 'Custom Internal AI Agents', body: 'Purpose-built agents designed for your unique systems, data and business logic.', icon: 'bot', accent: 'violet', day: [['Ask', '“What did we promise this client?”'], ['Find', 'Contract, page 3'], ['Reply', 'Answer with its source'], ['Log', 'Question saved for the handbook']], tools: 'Drive, your database, any API' },
];

const PAIRS = [
  ['Manual work slows everything down', 'Workflows run automatically, 24/7'],
  ['Leads go cold due to slow follow-ups', 'Leads are qualified and routed instantly'],
  ['Support teams are overwhelmed', 'Customers get immediate responses'],
  ['Internal knowledge is scattered', 'Internal systems answer questions on demand'],
  ['Scaling means hiring more people', 'You scale operations without scaling headcount'],
];

export const WhatWeBuildSection: React.FC<{ onOpenContact?: (plan?: string) => void }> = () => {
  const [on, setOn] = useState(0);
  return (
    <section id="solutions" className={`${CONTAINER} space-y-14 py-11 sm:space-y-28 sm:py-24`}>
      <div>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead label="What we build" title="Custom AI agents designed around your workflows" />
          <BookCallCta />
        </div>
        <ul className="mt-11 space-y-3">
          {AGENTS.map((a, i) => {
            const open = i === on;
            return (
              <li key={a.title} className={`overflow-hidden rounded-panel border transition-colors duration-500 ${open ? 'border-[#8b7bff]/70 bg-[#161b45]' : 'border-white/15 bg-surface hover:border-white/35'}`}>
                <h3>
                  <button type="button" aria-expanded={open} aria-controls={`agent-${i}`} onClick={() => setOn(open ? -1 : i)} className="flex min-h-[92px] w-full cursor-pointer items-center gap-5 px-5 text-left text-[21px] font-medium tracking-[-0.03em] text-white focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#c4b5fd] sm:px-8 sm:text-[25px]">
                    <PixelTile name={a.icon} accent={a.accent} size={52} />
                    <span className="flex-1">{a.title}</span>
                    <ArrowRight size={22} aria-hidden="true" className={`shrink-0 transition-transform duration-300 ${open ? 'rotate-90' : ''}`} />
                  </button>
                </h3>
                <div id={`agent-${i}`} hidden={!open} className="px-5 pb-7 sm:px-8 sm:pb-9 lg:pl-[104px]">
                  <div className="grid gap-7 lg:grid-cols-[1fr_1.15fr] lg:gap-12">
                    <div>
                      <p className="text-[17px] leading-[1.6] text-soft">{a.body}</p>
                      <p className="mt-4 text-[15.5px] text-white">Works with {a.tools}.</p>
                    </div>
                    <ol className="space-y-2">
                      {a.day.map(([t, w], k) => (
                        <li key={k} className="flex items-center gap-4 rounded-control bg-[#f7f7fd] px-4 py-3 text-[15.5px] text-navy">
                          <span className="w-[68px] shrink-0 text-[14.5px] tabular-nums text-[#525b80]">{t}</span>
                          <span className="font-medium">{w}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
      <div id="benefits">
        <SectionHead label="Why AI agents" title="The reality for most teams" />
        <div className="mt-10 overflow-hidden rounded-panel border border-white/15">
          <div className="hidden grid-cols-2 text-[17px] font-medium sm:grid">
            <p className="bg-surface px-8 py-5 text-soft">The problems</p>
            <p className="px-8 py-5" style={FILL.violet}>The outcome with AI agents</p>
          </div>
          <ul>
            {PAIRS.map(([bad, good]) => (
              <li key={bad} className="grid border-t border-white/15 sm:grid-cols-2">
                <p className="flex items-center gap-4 bg-surface px-5 py-4 text-[16px] sm:py-5 sm:text-[16.5px] leading-[1.45] text-soft sm:px-8"><span aria-hidden="true" className="mx-[5px] h-2.5 w-2.5 shrink-0 bg-rose" />{bad}</p>
                <p className="flex items-center gap-4 bg-[#231a5e] px-5 py-4 text-[16px] sm:py-5 sm:text-[16.5px] font-medium leading-[1.45] text-white sm:px-8"><Check size={20} strokeWidth={2.8} aria-hidden="true" className="shrink-0 text-mint" />{good}</p>
              </li>
            ))}
          </ul>
        </div>
        <Reveal className="mt-7"><p className="text-[16px] text-soft">An agent is only worth building when the job repeats often. If it does not, we will tell you.</p></Reveal>
      </div>
    </section>
  );
};

export default WhatWeBuildSection;
