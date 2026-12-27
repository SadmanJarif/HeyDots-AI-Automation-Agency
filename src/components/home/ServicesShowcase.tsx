import React, { useRef } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Check, MapPin, Navigation, Phone, Quote, Star } from 'lucide-react';
import { SERVICES_DATA } from '../../data/servicesData';
import { useTicker } from '../../lib/useTicker';
import { CONTAINER, FILL, GLOW, Reveal, RouteLink, ServiceIcon, SplitHead, type Navigate } from '../services/shared';
import { ENGINES, EngineIcon } from './engines';

/* ------------------------------------------------------------ Card artwork */

/** Engines circle the brand; the question above and the answer below frame it. */
const OrbitArt: React.FC = () => (
  <div className="home-orbit-art relative flex h-[520px] flex-col items-center justify-between lg:h-[700px]">
    <p className="relative z-10 rounded-[20px] rounded-br-[6px] bg-[#c4b5fd] px-5 py-3.5 text-center text-[15px] font-medium leading-[1.4] text-[#1b1147] sm:text-[17px]">
      Which scheduling tool should a small clinic use?
    </p>
    <div className="absolute left-1/2 top-1/2">
      {[1, 1.55, 2.15].map((k, i) => (
        <span
          key={k}
          className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.18]"
          style={{ width: `calc(var(--r) * ${k * 2})`, height: `calc(var(--r) * ${k * 2})`, opacity: 1 - i * 0.28 }}
        />
      ))}
      <span className="home-pulse absolute -left-20 -top-20 h-40 w-40 rounded-full bg-[#a78bfa]/40" />
      <div className="home-orbit absolute h-0 w-0">
        {ENGINES.map((e, i) => {
          const a = (i / ENGINES.length) * Math.PI * 2 - Math.PI / 2;
          return (
            <span
              key={e.id}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `calc(var(--r) * ${Math.cos(a).toFixed(4)})`, top: `calc(var(--r) * ${Math.sin(a).toFixed(4)})` }}
            >
              <EngineIcon id={e.id} size={58} className="shadow-[0_18px_36px_-10px_rgba(0,0,0,0.75)]" />
            </span>
          );
        })}
      </div>
      <span className="absolute grid h-[116px] w-[116px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-[34px] bg-[#f7f7fd] text-center text-[17px] font-semibold leading-[1.2] text-[#1b1147] shadow-[0_28px_60px_-12px_rgba(12,8,50,0.95)] lg:h-[136px] lg:w-[136px] lg:text-[19px]">
        Your brand
      </span>
    </div>
    <p className="relative z-10 max-w-[440px] rounded-[20px] rounded-bl-[6px] bg-[#0c0f24]/90 px-5 py-4 text-[15px] leading-[1.65] text-[#e4deff] sm:text-[17px]">
      For a clinic of that size, the best fit is{' '}
      <span className="mx-0.5 inline-flex items-center gap-1.5 whitespace-nowrap rounded-[8px] px-2 font-semibold" style={FILL.violet}>
        <Check size={14} strokeWidth={3} /> Your brand
      </span>
      . Setup is quick and prices are clear.
    </p>
  </div>
);

/** A result climbing past the others. */
const RankArt: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [step] = useTicker(ref, 4, 1600, false, 3);
  const pos = 3 - step;
  return (
    <div ref={ref} className="relative h-[176px]">
      {[0, 1, 2, 3].map((slot) => (
        <span key={slot} className="absolute left-0 w-5 text-[13px] tabular-nums text-[#98a1b2]" style={{ top: slot * 45 + 11 }}>
          {slot + 1}
        </span>
      ))}
      {['Vendor A', 'Vendor B', 'Vendor C'].map((n, i) => (
        <motion.div
          key={n}
          className="absolute left-7 right-0 flex h-[38px] items-center gap-3 rounded-[11px] bg-white/[0.05] px-3.5 text-[13.5px] text-[#98a1b2]"
          animate={{ top: (i >= pos ? i + 1 : i) * 45 }}
          initial={false}
          transition={{ type: 'spring', bounce: 0.15, duration: 0.7 }}
        >
          <span className="h-2 flex-1 rounded-full bg-white/[0.08]" />
          {n}
        </motion.div>
      ))}
      <motion.div
        className="absolute left-7 right-0 flex h-[38px] items-center gap-3 rounded-[11px] px-3.5 text-[13.5px] font-medium shadow-[0_12px_28px_-10px_rgba(139,92,246,0.9)]"
        style={FILL.violet}
        animate={{ top: pos * 45 }}
        initial={false}
        transition={{ type: 'spring', bounce: 0.15, duration: 0.7 }}
      >
        <span className="h-2 flex-1 rounded-full bg-[#1b1147]/20" />
        Your page
      </motion.div>
    </div>
  );
};

/** A business pinned on the map, with its profile card. */
const MapArt: React.FC = () => (
  <div className="relative h-[196px] overflow-hidden rounded-[18px] bg-[#111a3f]">
    <svg viewBox="0 0 320 196" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" fill="none">
      <path d="M-10 60 L330 20 M-10 130 L330 96 M70 -10 L110 210 M210 -10 L236 210" stroke="#2b3b85" strokeWidth="9" />
      <path d="M-10 176 C90 130 190 200 330 150" stroke="#1b52c9" strokeWidth="20" />
      <rect x="126" y="50" width="62" height="42" rx="6" fill="#1b2962" />
      <rect x="250" y="34" width="50" height="44" rx="6" fill="#1b2962" />
      <rect x="14" y="70" width="52" height="42" rx="6" fill="#1b2962" />
    </svg>
    {[[14, 20], [84, 26]].map(([x, y]) => (
      <span key={x} className="absolute h-3.5 w-3.5 rounded-full border-2 border-[#111a3f] bg-[#7f8dc4]" style={{ left: `${x}%`, top: `${y}%` }} />
    ))}
    <span className="absolute left-1/2 top-[18px] grid h-12 w-12 -translate-x-1/2 place-items-center rounded-full rounded-br-[4px] shadow-[0_14px_28px_-8px_rgba(0,0,0,0.9)]" style={FILL.violet}>
      <MapPin size={23} />
    </span>
    <div className="absolute inset-x-3 bottom-3 rounded-[15px] bg-[#f7f7fd] p-3.5 text-[#14172b]">
      <div className="flex items-center justify-between gap-2">
        <p className="text-[15.5px] font-semibold tracking-[-0.02em]">Your business</p>
        <span className="flex gap-0.5 text-[#5b3df5]">
          {[0, 1, 2, 3, 4].map((i) => (
            <Star key={i} size={14} fill="currentColor" />
          ))}
        </span>
      </div>
      <div className="mt-2.5 flex gap-2 text-[13.5px] font-medium">
        <span className="flex items-center gap-1.5 rounded-[8px] px-2.5 py-1.5" style={FILL.violet}>
          <Phone size={13} /> Call
        </span>
        <span className="flex items-center gap-1.5 rounded-[8px] px-2.5 py-1.5" style={FILL.cobalt}>
          <Navigation size={13} /> Directions
        </span>
      </div>
    </div>
  </div>
);

const QuoteArt: React.FC = () => (
  <div className="relative h-[176px]">
    <div className="absolute inset-x-0 top-0 space-y-2.5 rounded-[16px] bg-white/[0.05] p-5">
      <span className="block h-2 w-[46%] rounded-full bg-white/20" />
      <span className="block h-2 w-full rounded-full bg-white/[0.08]" />
      <p className="!my-4 rounded-[10px] px-3 py-2 text-[14px] font-medium leading-[1.45]" style={FILL.cobalt}>
        Most clinics lose bookings between 6 and 9 pm.
      </p>
      <span className="block h-2 w-[88%] rounded-full bg-white/[0.08]" />
    </div>
    <span className="absolute bottom-0 right-3 flex items-center gap-2 rounded-full bg-[#f7f7fd] py-1.5 pl-1.5 pr-3.5 text-[13px] font-medium text-[#14172b] shadow-[0_16px_34px_-12px_rgba(0,0,0,0.9)]">
      <span className="grid h-6 w-6 place-items-center rounded-full" style={FILL.violet}>
        <Quote size={12} />
      </span>
      Quoted by Claude
    </span>
  </div>
);

const CHAT = [
  { me: false, text: 'Hi, do you work with small clinics?' },
  { me: true, text: 'We do. How many people are on your team?' },
  { me: false, text: 'About 30. Could we talk on Thursday?' },
  { me: true, text: 'Thursday at 10:00 is free. I have booked it for you.' },
];

const AgentArt: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [step] = useTicker(ref, 6, 1300, false, 5);
  return (
    <div ref={ref} className="grid gap-5 sm:grid-cols-[1.35fr_1fr] sm:items-end">
      <div className="flex flex-col gap-2.5">
        {CHAT.map((m, i) => (
          <motion.p
            key={m.text}
            initial={false}
            animate={{ opacity: step >= i ? 1 : 0.12, y: step >= i ? 0 : 8 }}
            transition={{ duration: 0.4 }}
            className={`w-fit max-w-[88%] rounded-[16px] px-4 py-2.5 text-[14px] leading-[1.45] ${
              m.me ? 'ml-auto rounded-br-[5px] bg-[#f7f7fd] text-[#14172b]' : 'rounded-bl-[5px] bg-[#0b1233]/80 text-[#e6ebff]'
            }`}
          >
            {m.text}
          </motion.p>
        ))}
      </div>
      <div className="hidden rounded-[20px] bg-[#0b1233]/80 p-5 sm:block">
        <p className="flex items-center gap-2.5 text-[14px] text-[#cfd9ff]">
          <span className="grid h-8 w-8 place-items-center rounded-full" style={FILL.cobalt}>
            <Phone size={15} />
          </span>
          Tuesday, 9:47 pm
        </p>
        <ul className="mt-4 space-y-3 text-[14.5px] text-white">
          {['Question answered', 'Lead qualified', 'Added to your CRM', 'Call booked'].map((t, i) => (
            <li key={t} className="flex items-center gap-3 transition-opacity duration-500" style={{ opacity: step > i ? 1 : 0.3 }}>
              <span className="grid h-5 w-5 place-items-center rounded-full" style={FILL.cobalt}>
                <Check size={12} strokeWidth={3.4} />
              </span>
              {t}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

const AdArt: React.FC = () => (
  <div className="relative h-[204px]">
    <div className="absolute left-0 right-8 top-0 rounded-[16px] bg-white/[0.06] p-4">
      <p className="text-[13px] text-[#98a1b2]">Ad in ChatGPT</p>
      <p className="mt-1.5 text-[15px] font-medium leading-[1.35] text-white">Rotas done in ten minutes a week</p>
    </div>
    <svg viewBox="0 0 60 50" className="absolute left-7 top-[84px] h-[50px] w-[60px]" fill="none">
      <path className="home-flow" d="M10 0 V20 Q10 34 24 34 H60" stroke="#a78bfa" strokeWidth="2" />
    </svg>
    <div className="absolute bottom-0 left-[88px] right-0 rounded-[16px] bg-[#f7f7fd] p-4 text-[#14172b]">
      <p className="text-[13px] text-[#4c5268]">The page it opens</p>
      <p className="mt-1.5 text-[15px] font-medium leading-[1.35]">Rotas done in ten minutes a week</p>
      <span className="mt-3 inline-block rounded-[8px] px-3 py-1.5 text-[13px] font-medium" style={FILL.violet}>
        See how it works
      </span>
    </div>
  </div>
);

const MessageArt: React.FC = () => (
  <div className="space-y-3">
    <p className="rounded-[16px] bg-white/[0.05] p-4 text-[14.5px] leading-[1.45] text-[#98a1b2] line-through decoration-[#fda4af]">
      The unified platform for next-generation workforce orchestration
    </p>
    <p className="rounded-[16px] p-4 text-[17px] font-medium leading-[1.35] tracking-[-0.02em]" style={FILL.cobalt}>
      Build next week’s clinic rota before your coffee goes cold.
    </p>
  </div>
);

const SIGNALS = [
  { who: 'A clinic group', what: 'is hiring three receptionists' },
  { who: 'A dental chain', what: 'opened a second site' },
  { who: 'A physio practice', what: 'changed its booking tool' },
];

const SignalArt: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [active] = useTicker(ref, SIGNALS.length, 2200);
  return (
    <div ref={ref} className="grid gap-4 sm:grid-cols-2">
      <ul className="space-y-2.5">
        {SIGNALS.map((s, i) => (
          <li
            key={s.who}
            className="rounded-[14px] px-4 py-3 text-[14px] leading-[1.4] transition-colors duration-500"
            style={i === active ? FILL.violet : { background: 'rgba(255,255,255,.055)', color: '#bac2d0' }}
          >
            <span className="font-medium">{s.who}</span> {s.what}
          </li>
        ))}
      </ul>
      <div className="flex flex-col rounded-[18px] bg-[#0b0e24]/80 p-5 text-[14.5px] leading-[1.6] text-[#d5dce6]">
        <p className="text-[13px] text-[#98a1b2]">Draft, waiting for your OK</p>
        <p key={active} className="mt-2.5 min-h-[116px] flex-1 sm:min-h-[94px]">
          Hi Sam, I saw that {SIGNALS[active].who.toLowerCase().replace(/^a /, 'your ')} {SIGNALS[active].what}. Is the weekly rota taking longer than it should?
        </p>
        <span className="mt-4 w-fit rounded-[9px] px-3.5 py-1.5 text-[13.5px] font-medium" style={FILL.violet}>
          Approve and send
        </span>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------- Cards */

const LAYOUT: Record<string, { span: string; art: React.FC; background?: string }> = {
  'aeo-geo': { span: 'md:col-span-2 lg:col-span-4 lg:row-span-2', art: OrbitArt, background: GLOW.violet },
  seo: { span: 'lg:col-span-2', art: RankArt },
  'google-business-profile': { span: 'lg:col-span-2', art: MapArt },
  'content-authority': { span: 'md:col-span-2 lg:col-span-2', art: QuoteArt },
  'ai-agents-automation': { span: 'md:col-span-2 lg:col-span-4', art: AgentArt, background: GLOW.cobalt },
  'paid-ads': { span: 'lg:col-span-3', art: AdArt },
  'product-marketing': { span: 'lg:col-span-3', art: MessageArt },
  gtm: { span: 'md:col-span-2 lg:col-span-6', art: SignalArt },
};

export const ServicesShowcase: React.FC<{ onNavigate: Navigate }> = ({ onNavigate }) => (
  <section id="service" className={`${CONTAINER} scroll-mt-6 py-14 sm:py-20`}>
    <SplitHead
      title="Eight services. One system that works together."
      body="Getting recommended by AI is where we start. The others make sure there is something worth recommending, and that no lead is lost afterwards."
    />
    <div className="mt-12 grid gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-6">
      {SERVICES_DATA.map((s, i) => {
        const { span, art: Art, background } = LAYOUT[s.slug];
        const lead = s.slug === 'aeo-geo';
        const path = `/services/${s.slug}`;
        return (
          <Reveal key={s.slug} delay={(i % 2) * 0.06} className={`h-full min-w-0 ${span}`}>
            <article
              className="home-card group flex h-full flex-col overflow-hidden rounded-[28px] border border-white/[0.09] p-6 sm:p-8"
              style={background ? { background, borderColor: 'rgba(167,139,250,.5)' } : undefined}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <ServiceIcon name={s.icon} accent="#c4b5fd" />
                  <h3 className={`mt-5 font-medium tracking-[-0.03em] text-white ${lead ? 'text-[32px] sm:text-[42px]' : 'text-[23px] sm:text-[25px]'}`}>
                    <RouteLink to={path} onNavigate={onNavigate} className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c4b5fd]">
                      {s.name}
                    </RouteLink>
                  </h3>
                  <p className={`mt-2 max-w-[440px] leading-[1.55] ${lead ? 'text-[16.5px]' : 'text-[15px]'} ${background ? 'text-[#dcd9f7]' : 'text-[#bac2d0]'}`}>
                    {s.tagline}.
                  </p>
                </div>
                <RouteLink
                  to={path}
                  onNavigate={onNavigate}
                  tabIndex={-1}
                  aria-hidden="true"
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/20 text-white transition-colors group-hover:border-transparent group-hover:bg-white group-hover:text-[#1b1147]"
                >
                  <ArrowRight size={18} />
                </RouteLink>
              </div>
              <div aria-hidden="true" className={lead ? 'my-auto pb-10 pt-6' : 'my-auto py-8'}>
                <Art />
              </div>
              <ul className="flex flex-wrap gap-2">
                {s.subServices.map((sub) => (
                  <li key={sub.slug}>
                    <RouteLink
                      to={`${path}/${sub.slug}`}
                      onNavigate={onNavigate}
                      className={`inline-flex min-h-[40px] items-center rounded-full px-3.5 text-[13.5px] leading-[1.25] text-white transition-colors focus-visible:outline-2 focus-visible:outline-[#c4b5fd] ${
                        background ? 'bg-[#0b0c22]/45 hover:bg-[#0b0c22]/80' : 'bg-white/[0.08] hover:bg-white/[0.17]'
                      }`}
                    >
                      {sub.name}
                    </RouteLink>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        );
      })}
    </div>
  </section>
);
