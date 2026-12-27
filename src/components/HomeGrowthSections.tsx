import React from 'react';
import { Check, Code2, Compass, Moon, PenTool, Search, Sparkles, Users, X } from 'lucide-react';
import { PlanCards } from './PricingPage';
import {
  BookCallCta,
  CONTAINER,
  FILL,
  PANEL,
  Reveal,
  RouteLink,
  SectionHead,
  SplitHead,
  TINT,
  type Navigate,
} from './services/shared';

const SECTION = `${CONTAINER} py-14 sm:py-20`;

/* --------------------------------------------------------------- The shift */

const MINI = 'absolute rounded-[16px] bg-[#f7f7fb] text-[#14172b] shadow-[0_18px_40px_-18px_rgba(0,0,0,0.7)]';
const Line: React.FC<{ w: string }> = ({ w }) => <span className="block h-1.5 rounded-full bg-[#d6d8e3]" style={{ width: w }} />;

const ShiftArt: React.FC<{ icon: React.ElementType; from: string; to: string; children: React.ReactNode }> = ({ icon: Icon, from, to, children }) => (
  <div aria-hidden="true" className="relative h-[270px] overflow-hidden rounded-[28px]" style={{ background: `radial-gradient(90% 90% at 50% 105%, ${from}, ${to} 75%)` }}>
    <span className="absolute left-5 top-5 grid h-12 w-12 place-items-center rounded-[14px] bg-[#f7f7fb] text-[#1b1147]">
      <Icon size={21} />
    </span>
    {children}
  </div>
);

export const ShiftSection: React.FC = () => (
  <section className={SECTION}>
    <SplitHead
      title="Search changed. Your buyers already moved."
      body="People used to click through ten links. Now they ask ChatGPT, Gemini, Claude or Perplexity and get a short list of names. If you are not on it, you never hear about the deal."
    />
    <div className="mt-11 grid gap-x-6 gap-y-10 md:grid-cols-3">
      {[
        {
          title: 'You rank on Google, but not in AI answers',
          body: 'A good position helps, but it does not put you in the answer. Plenty of first-page brands are never named.',
          art: (
            <ShiftArt icon={Search} from="#7c5cf6" to="#1a1440">
              <div className={`${MINI} left-[8%] top-[92px] w-[70%] p-4`}>
                <p className="text-[12px] text-[#4c5268]">Google</p>
                <div className="mt-2 flex items-center gap-3">
                  <span className="flex-1 space-y-2"><Line w="90%" /><Line w="55%" /></span>
                  <span className="rounded-full px-2.5 py-0.5 text-[12px] font-semibold" style={FILL.violet}>#1</span>
                </div>
              </div>
              <div className={`${MINI} right-[8%] top-[178px] h-[120px] w-[72%] p-4`}>
                <p className="flex items-center gap-2 text-[12px] text-[#4c5268]"><Sparkles size={14} /> AI answer</p>
                <div className="mt-3 flex items-center gap-3">
                  <span className="flex-1 space-y-2"><Line w="95%" /><Line w="70%" /></span>
                  <span className="rounded-full border border-dashed border-[#e11d48] px-2.5 py-0.5 text-[12px] text-[#be123c]">Not named</span>
                </div>
              </div>
            </ShiftArt>
          ),
        },
        {
          title: 'Competitors get recommended first',
          body: 'AI names the brands it understands. If their facts are clearer than yours, they get the mention.',
          art: (
            <ShiftArt icon={Users} from="#1f45ff" to="#0b1a4d">
              <div className={`${MINI} left-[9%] right-[9%] top-[92px] h-[200px] p-4 text-[13.5px]`}>
                <p className="flex items-center gap-2 text-[12px] text-[#4c5268]"><Sparkles size={14} /> AI answer</p>
                {['Competitor A', 'Competitor B', 'Competitor C', 'Your brand'].map((n, i) => (
                  <p key={n} className={`mt-2.5 flex items-center gap-3 ${i === 3 ? 'text-[#5d6379]' : ''}`}>
                    <span className="grid h-5 w-5 place-items-center rounded-[6px] bg-[#e9e9f2] text-[11px]">{i === 3 ? '?' : i + 1}</span>
                    <span className="flex-1">{n}</span>
                    {i === 3 ? <X size={15} className="text-[#be123c]" /> : <Check size={15} className="text-[#5b3df5]" />}
                  </p>
                ))}
              </div>
            </ShiftArt>
          ),
        },
        {
          title: 'Good leads wait until morning',
          body: 'Being found is only half of it. Our AI agents answer, qualify and book while your team is offline.',
          art: (
            <ShiftArt icon={Moon} from="#3aa2e8" to="#0c2440">
              <div className={`${MINI} left-[8%] top-[92px] w-[74%] p-4`}>
                <p className="flex justify-between text-[12px] text-[#4c5268]"><span>New lead</span><span>9:47 pm</span></p>
                <p className="mt-1.5 text-[14px] font-medium">Can we see it this week?</p>
              </div>
              <div className={`${MINI} right-[8%] top-[182px] h-[120px] w-[74%] p-4`}>
                <p className="flex justify-between text-[12px] text-[#4c5268]"><span>HeyDots agent</span><span>9:47 pm</span></p>
                <p className="mt-1.5 flex items-center gap-2 text-[14px] font-medium">
                  <Check size={15} className="text-[#5b3df5]" /> Call booked, Thu 10:00
                </p>
              </div>
            </ShiftArt>
          ),
        },
      ].map((c, i) => (
        <Reveal key={c.title} delay={i * 0.06}>
          {c.art}
          <h3 className="mt-6 text-[21px] font-medium leading-[1.3] tracking-[-0.02em] text-[#f3f5fa]" style={{ textWrap: 'balance' }}>{c.title}</h3>
          <p className="mt-2.5 text-[15.5px] leading-[1.6] text-[#c5ccd8]">{c.body}</p>
        </Reveal>
      ))}
    </div>
  </section>
);

/* -------------------------------------------------------------- The system */

const STEPS = [
  { title: 'Check', body: 'We ask five AI engines the questions your buyers ask, crawl your site and look at how leads are handled today. You see who gets named instead of you, and why.', tint: TINT.cobalt, fill: FILL.cobalt },
  { title: 'Fix', body: 'We rewrite the pages that matter, add the schema and brand facts engines rely on, and connect the tools your team already uses. You approve every change.', tint: TINT.violet, fill: FILL.violet },
  { title: 'Grow', body: 'We earn mentions on sites AI trusts, launch the campaigns that fit, and put AI agents on follow-up. New work goes out each week, with an honest report.', tint: TINT.sky, fill: FILL.sky },
];

export const SystemSection: React.FC = () => (
  <section className={SECTION}>
    <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr] lg:items-end">
      <SectionHead
        title="How we get you recommended"
        body="Our strategists, writers and engineers follow one plan, so your search work, your content and your automations support each other."
      />
      <Reveal delay={0.06} className="flex items-end gap-5 lg:justify-end">
        <span className="text-[112px] font-semibold leading-[0.8] tracking-[-0.06em] text-white">3</span>
        <span className="max-w-[130px] text-[16px] leading-[1.4] text-[#c5ccd8]">steps in your first 90 days</span>
      </Reveal>
    </div>
    <ol className="mt-12 grid gap-5 md:grid-cols-3 lg:gap-7">
      {STEPS.map((s, i) => (
        <li key={s.title}>
          <Reveal delay={i * 0.07} className="h-full">
            <div className={`${PANEL} flex h-full min-h-[340px] flex-col p-7 sm:p-10`} style={{ background: s.tint }}>
              <span className="grid h-14 w-14 place-items-center rounded-[17px] text-[20px] font-semibold tabular-nums" style={s.fill}>{i + 1}</span>
              <h3 className="mt-auto pt-10 text-[28px] font-medium tracking-[-0.03em] text-white">{s.title}</h3>
              <p className="mt-3 text-[16px] leading-[1.6] text-[#d5dce6]">{s.body}</p>
            </div>
          </Reveal>
        </li>
      ))}
    </ol>
  </section>
);

/* ------------------------------------------------------- Who does the work */

const ROLES = [
  { icon: Compass, title: 'Strategy', body: 'Runs the first check, picks the buyer questions that matter and owns the 90-day plan.', fill: FILL.violet },
  { icon: Code2, title: 'Technical build', body: 'Ships schema, page structure and integrations, then builds and watches your AI agents.', fill: FILL.cobalt },
  { icon: PenTool, title: 'Writing', body: 'Rewrites the pages AI quotes from: comparisons, pricing, FAQs and product pages.', fill: FILL.sky },
];

export const TeamSection: React.FC = () => (
  <section className={SECTION}>
    <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <div>
        <SectionHead title="People who ship it, not another tool to manage" />
        <Reveal delay={0.05} className="mt-6 max-w-[500px] space-y-4 text-[16.5px] leading-[1.65] text-[#c5ccd8]">
          <p>We work inside the tools you already have, from your website and CRM to Slack and your inbox.</p>
          <p>We start with read-only access. You see every draft and every change before it goes live, and you own all of it.</p>
          <p>Would your team rather make the changes? We hand over the exact copy, code and instructions.</p>
        </Reveal>
        <div className="mt-8"><BookCallCta /></div>
      </div>
      <ul className="space-y-4">
        {ROLES.map((r, i) => (
          <li key={r.title}>
            <Reveal delay={i * 0.06}>
              <div className="flex gap-5 rounded-[28px] p-7 sm:p-8" style={{ background: TINT.slate }}>
                <span aria-hidden="true" className="grid h-14 w-14 shrink-0 place-items-center rounded-[17px]" style={r.fill}><r.icon size={23} /></span>
                <div>
                  <h3 className="text-[21px] font-medium tracking-[-0.02em] text-white">{r.title}</h3>
                  <p className="mt-1.5 text-[15.5px] leading-[1.6] text-[#c5ccd8]">{r.body}</p>
                </div>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

/* ----------------------------------------------------------------- Pricing */

export const PricingPreviewSection: React.FC<{
  onNavigate: Navigate;
  onOpenContact: (plan?: string) => void;
}> = ({ onNavigate, onOpenContact }) => (
  <section id="pricing" className={`${SECTION} scroll-mt-6`}>
    <SectionHead title="Clear prices, before the call" body="Pay once for an automation, or monthly for a team that runs your growth." align="center" />
    <div className="mt-11">
      <PlanCards onOpenContact={onOpenContact} />
    </div>
    <div className="mt-9 flex flex-wrap justify-center gap-3">
      <BookCallCta />
      <RouteLink to="/pricing" onNavigate={onNavigate} className="aph-btn-secondary">
        Compare plans
      </RouteLink>
    </div>
  </section>
);
