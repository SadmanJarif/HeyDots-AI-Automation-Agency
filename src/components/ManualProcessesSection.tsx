import React, { useRef } from 'react';
import { ArrowDown, Check, Clock, Send, Unplug } from 'lucide-react';
import { useTicker } from '../lib/useTicker';
import { PixelTile, type Accent, type PixelIconName } from './PixelIcon';
import { CONTAINER, FILL, Initials, Reveal } from './services/shared';

const Row: React.FC<{ children: React.ReactNode; tag: string; tone: 'ok' | 'wait' | 'late' }> = ({ children, tag, tone }) => (
  <p className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 rounded-control bg-white px-3 py-2.5 text-[13.5px] sm:px-3.5 sm:text-[14.5px] font-medium text-navy">
    <span className="flex min-w-0 items-center gap-2 sm:gap-2.5">{children}</span>
    <span className={`shrink-0 rounded-chip px-2 py-1 text-[12px] sm:px-2.5 sm:text-[13px] ${tone === 'ok' ? 'bg-[#c9f5e1] text-[#0b4a33]' : tone === 'wait' ? 'bg-[#e6e8f5] text-[#414a70]' : 'bg-[#ffd9e1] text-[#8f0f2f]'}`}>{tag}</span>
  </p>
);

const Handoffs: React.FC = () => (
  <div className="space-y-2">
    <Row tag="Done" tone="ok"><Check size={16} /> Lead captured</Row>
    <Row tag="In someone’s inbox" tone="wait"><Clock size={16} /> Assigned</Row>
    <Row tag="Waiting" tone="late"><Send size={16} /> Proposal sent</Row>
  </div>
);
const SlowReply: React.FC = () => (
  <div className="space-y-2">
    <Row tag="Waiting 2 days" tone="late"><Initials name="Sarah K" size={28} /> Sarah, new lead</Row>
    <Row tag="Waiting 5 hours" tone="wait"><Initials name="John" size={28} /> John, new lead</Row>
  </div>
);
const Blind: React.FC = () => (
  <div className="space-y-3.5 rounded-inner bg-white p-4 text-navy">
    {[['Leads', 68, '#5b3df5'], ['Conversion', 12, '#5b3df5'], ['Revenue', 0, '#c0133d']].map(([n, v, c]) => (
      <div key={n as string}>
        <p className="flex justify-between text-[14px] font-medium"><span>{n}</span><span className="text-[#525b80]">{v ? 'Last month' : 'No data'}</span></p>
        <span className="mt-1.5 block h-2.5 rounded-full bg-[#e6e8f5]"><span className="grow-x block h-full rounded-full" style={{ width: `${v || 3}%`, background: c as string }} /></span>
      </div>
    ))}
  </div>
);
const Tools: React.FC = () => (
  <div className="flex items-center rounded-inner bg-white p-4 text-[14.5px] font-medium text-navy">
    <span className="rounded-control px-4 py-3" style={FILL.violet}>CRM</span>
    <span className="flex-1 border-t-2 border-dashed border-[#d3264f]" />
    <span className="grid h-10 w-10 place-items-center rounded-full bg-[#ffd9e1] text-[#8f0f2f]"><Unplug size={18} /></span>
    <span className="flex-1 border-t-2 border-dashed border-[#d3264f]" />
    <span className="rounded-control px-4 py-3" style={FILL.cobalt}>Email</span>
  </div>
);

const PROBLEMS: { title: string; body: string; cost: string; icon: PixelIconName; accent: Accent; art: React.FC }[] = [
  { title: 'Manual handoffs', body: 'Manual handoffs lead to delays and costly errors.', cost: 'Work stops when one person is away', icon: 'people', accent: 'cobalt', art: Handoffs },
  { title: 'Slow lead response', body: 'Manual qualification slows down sales cycles.', cost: 'The buyer has already called someone else', icon: 'clock', accent: 'rose', art: SlowReply },
  { title: 'Limited visibility', body: 'No real-time visibility into performance and metrics.', cost: 'Decisions are made on last month’s numbers', icon: 'chart', accent: 'sun', art: Blind },
  { title: 'Disconnected tools', body: 'Your CRM and email tools don’t talk to each other.', cost: 'Someone types the same thing twice', icon: 'plug', accent: 'mint', art: Tools },
];

export const ManualProcessesSection: React.FC<{ onOpenContact?: (plan?: string) => void }> = () => {
  const ref = useRef<HTMLUListElement>(null);
  const [active] = useTicker(ref, PROBLEMS.length, 2600);
  return (
    <section className={`${CONTAINER} py-11 sm:py-24`}>
      <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-8 lg:grid-cols-[1fr_1.35fr] lg:gap-14">
        <Reveal className="lg:sticky lg:top-12">
          <h2 className="display h-section">
            Manual processes <span className="text-[#9fb0f0]">are slowing your growth.</span>
          </h2>
          <p className="mt-5 max-w-[440px] text-[17.5px] leading-[1.65] text-soft">
            AI can send you more buyers. Copying notes between tools and replying a day late is how you lose them.
          </p>
          <a href="#ai-automation" className="aph-btn-secondary mt-8">
            See how we fix this <ArrowDown size={18} aria-hidden="true" />
          </a>
        </Reveal>
        <ul ref={ref} className="swipe grid gap-4">
          {PROBLEMS.map((p, i) => (
            <li key={p.title} className="lg:sticky" style={{ top: 48 + i * 18 }}>
              <Reveal className="h-full">
                <div className={`grid h-full items-center gap-6 max-sm:grid-rows-[1fr_auto] rounded-panel border p-5 transition-colors duration-700 sm:grid-cols-2 sm:p-8 ${i === active ? 'border-[#8b7bff]' : 'border-white/15'}`} style={{ background: 'linear-gradient(120deg,#141a3c,#0b0f26 70%)' }}>
                  <div className="self-start sm:self-center">
                    <PixelTile name={p.icon} accent={p.accent} size={46} />
                    <h3 className="mt-5 text-[24px] font-medium tracking-[-0.03em] text-white">{p.title}</h3>
                    <p className="mt-2 text-[16px] leading-[1.55] text-soft">{p.body}</p>
                    <p className="mt-3 text-[15px] font-medium text-rose">{p.cost}</p>
                  </div>
                  <div aria-hidden="true"><p.art /></div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default ManualProcessesSection;
