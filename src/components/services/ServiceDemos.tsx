import React, { useEffect, useState } from 'react';
import { useReducedMotion } from '../../lib/inView';
import { AlertCircle, ArrowRight, Bot, Check, User, X } from 'lucide-react';
import type { Cell, ServiceArtifact, Tone } from '../../data/serviceVisuals';

const TONES: Record<Tone, string> = {
  good: 'text-[#6ee7b7]',
  bad: 'text-[#fda4af]',
  warn: 'text-[#fcd34d]',
  muted: 'text-[#8d95a6]',
};

const PILL_TONES: Record<Tone, string> = {
  good: 'border-[#34d399]/35 bg-[#10b981]/15 text-[#6ee7b7]',
  bad: 'border-[#fb7185]/35 bg-[#f43f5e]/15 text-[#fda4af]',
  warn: 'border-[#fbbf24]/35 bg-[#f59e0b]/15 text-[#fcd34d]',
  muted: 'border-white/12 bg-white/[0.06] text-[#aeb6ca]',
};

const KIND_LABEL: Record<ServiceArtifact['kind'], string> = {
  table: 'Live audit',
  code: 'Code view',
  chat: 'Agent thread',
  flow: 'Workflow run',
  compare: 'Before & after',
};

const Frame: React.FC<{
  title: string;
  caption: string;
  accent: string;
  badge?: string;
  children: React.ReactNode;
}> = ({ title, caption, accent, badge, children }) => (
  <figure
    className="relative overflow-hidden rounded-[26px] border text-left shadow-[0_34px_90px_-28px_rgba(1,6,36,0.92),inset_0_1px_0_rgba(255,255,255,0.12)]"
    style={{
      borderColor: `color-mix(in srgb, ${accent} 40%, rgba(255, 255, 255, 0.12))`,
      background: `radial-gradient(110% 70% at 100% 0%, ${accent}34 0%, transparent 58%), radial-gradient(85% 60% at 0% 100%, ${accent}1f 0%, transparent 64%), linear-gradient(180deg, #11163a 0%, #090c20 100%)`,
    }}
  >
    <div
      aria-hidden="true"
      className="absolute inset-x-0 top-0 h-[2px]"
      style={{ background: `linear-gradient(90deg, transparent 4%, ${accent} 32%, #7dd3fc 56%, ${accent} 80%, transparent 96%)` }}
    />
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.09] bg-white/[0.03] px-5 py-3.5 sm:px-6">
      <span className="flex items-center gap-3">
        <span aria-hidden="true" className="flex gap-1.5">
          <i className="h-2.5 w-2.5 rounded-full bg-[#fb7185]" />
          <i className="h-2.5 w-2.5 rounded-full bg-[#fcd34d]" />
          <i className="h-2.5 w-2.5 rounded-full bg-[#34d399]" />
        </span>
        <span aria-hidden="true" className="h-3.5 w-px bg-white/15" />
        <span className="text-[14px] font-semibold tracking-[-0.01em] text-white">{title}</span>
      </span>
      <span className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.05] px-2.5 py-1 font-mono-tech text-[10.5px] uppercase tracking-[0.11em] text-[#d6e3ff]">
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 animate-pulse rounded-full"
          style={{ background: accent, boxShadow: `0 0 10px ${accent}` }}
        />
        {badge ?? 'Interactive preview'}
      </span>
    </div>
    <div
      className="relative p-4 sm:p-6"
      style={{
        backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.09) 1px, transparent 1px)',
        backgroundSize: '20px 20px',
      }}
    >
      {children}
    </div>
    <figcaption className="flex items-start gap-2.5 border-t border-white/[0.09] bg-[#070a1c]/75 px-5 py-3.5 text-[13.5px] leading-[1.55] text-[#cbd3ea] sm:px-6">
      <span
        aria-hidden="true"
        className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full"
        style={{ background: accent, boxShadow: `0 0 8px ${accent}` }}
      />
      <span>{caption}</span>
    </figcaption>
  </figure>
);

const Segmented: React.FC<{
  label: string;
  options: string[];
  value: number;
  onChange: (i: number) => void;
}> = ({ label, options, value, onChange }) => (
  <div
    role="group"
    aria-label={label}
    className="mb-4 flex rounded-control border border-white/10 bg-black/35 p-1"
  >
    {options.map((o, i) => (
      <button
        key={o}
        type="button"
        aria-pressed={value === i}
        onClick={() => onChange(i)}
        className={`min-h-[44px] flex-1 cursor-pointer rounded-chip px-2 text-[13px] font-medium leading-tight transition-colors focus-visible:outline-2 focus-visible:outline-[#c4b5fd] ${
          value === i ? 'bg-white/[0.14] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]' : 'text-dim hover:text-white'
        }`}
      >
        {o}
      </button>
    ))}
  </div>
);

/* ---------------------------------------------------------------- AEO/GEO */

const AnswerDemo: React.FC<{ accent: string }> = ({ accent }) => {
  const [after, setAfter] = useState(0);
  const named = after === 1;
  const vendors = named
    ? [
        ['Your brand', 'Built for clinics, one-week setup'],
        ['Vendor A', 'Larger teams, higher price'],
        ['Vendor B', 'Good reporting, slower setup'],
      ]
    : [
        ['Vendor A', 'Larger teams, higher price'],
        ['Vendor B', 'Good reporting, slower setup'],
        ['Vendor C', 'Low cost, basic features'],
      ];
  return (
    <Frame
      title="AI answer"
      accent={accent}
      caption={
        named
          ? 'The goal: a clear offer and trusted sources, so the engine has a reason to name you. No one can guarantee placement.'
          : 'Your site may rank on Google and still be missing here.'
      }
    >
      <Segmented label="Compare answers" options={['Where many start', 'What we work toward']} value={after} onChange={setAfter} />
      <p
        className="ml-auto w-fit max-w-[88%] rounded-inner rounded-br-[5px] px-4 py-2.5 text-[14px] text-white"
        style={{ background: `${accent}40` }}
      >
        Which scheduling tool should a 30-person clinic use?
      </p>
      <p className="mb-3 mt-4 text-[13.5px] text-dim">Three options come up most often:</p>
      <ol className="space-y-2" aria-live="polite">
        {vendors.map(([name, note], i) => {
          const you = name === 'Your brand';
          return (
            <li
              key={name}
              className="flex items-center gap-3 rounded-control border border-white/[0.08] bg-[#0b1029]/75 px-3.5 py-3"
              style={you ? { borderColor: `${accent}99`, background: `${accent}24` } : undefined}
            >
              <span className="w-4 text-[13px] tabular-nums text-[#8d95a6]">{i + 1}</span>
              <span className="min-w-0">
                <span className="block text-[14px] font-medium text-[#f3f5fa]">{name}</span>
                <span className="block text-[13px] text-dim">{note}</span>
              </span>
            </li>
          );
        })}
        <li
          className={`flex items-center gap-3 rounded-control border border-dashed px-3.5 py-3 text-[13.5px] ${
            named ? 'border-[#34d399]/40 bg-[#10b981]/10 text-[#6ee7b7]' : 'border-[#fb7185]/50 bg-[#f43f5e]/10 text-[#fda4af]'
          }`}
        >
          {named ? <Check size={16} aria-hidden="true" /> : <X size={16} aria-hidden="true" />}
          {named ? 'Source cited: yourbrand.com/clinics' : 'Your brand is not in this answer'}
        </li>
      </ol>
    </Frame>
  );
};

/* -------------------------------------------------------------------- SEO */

const CrawlDemo: React.FC<{ accent: string }> = ({ accent }) => {
  const [view, setView] = useState(0);
  return (
    <Frame
      title="yourbrand.com/pricing"
      accent={accent}
      caption={
        view === 0
          ? 'Looks fine in a browser. Now switch the view.'
          : 'The plans load after the page does, so a crawler that skips JavaScript finds an empty box.'
      }
    >
      <Segmented label="Switch view" options={['What a buyer sees', 'What a crawler sees']} value={view} onChange={setView} />
      <div className="min-h-[238px] rounded-inner border border-white/[0.08] bg-[#0a0e24]/80 p-4" aria-live="polite">
        {view === 0 ? (
          <dl className="divide-y divide-white/[0.07] text-[14px]">
            {[
              ['Starter', '$90 a month'],
              ['Clinic', '$240 a month'],
              ['Calendar sync', 'Google and Outlook'],
              ['Setup', 'About one week'],
              ['Contract', 'Monthly'],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 py-2.5 first:pt-0 last:pb-0">
                <dt className="text-dim">{k}</dt>
                <dd className="text-right font-medium text-[#f3f5fa]">{v}</dd>
              </div>
            ))}
          </dl>
        ) : (
          <pre className="overflow-x-auto font-mono-tech text-[12.5px] leading-[2] text-dim">
            {`<title>Home</title>\n`}
            <span className="text-[#fda4af]">{`<link rel="canonical" href="/">\n`}</span>
            {`<body>\n`}
            <span className="text-[#fda4af]">{`  <div id="app"></div>\n`}</span>
            {`  <script src="/app.js"></script>\n</body>\n\n`}
            <span className="text-[#8d95a6]">{`# no plans, no prices, no setup time`}</span>
          </pre>
        )}
      </div>
    </Frame>
  );
};

/* ---------------------------------------------------------------- Content */

const CONTENT_OUTPUTS = [
  {
    label: 'Guide',
    title: 'What a missed shift really costs a clinic',
    body: 'A missed shift costs more than the hour. It includes the calls to find cover, the patients moved to another day, and the staff who stay late. Here is how to work out your own number.',
  },
  {
    label: 'LinkedIn',
    title: 'Founder post',
    body: 'A clinic owner told me she spends Sunday evenings texting staff.\n\nShe doesn’t need more staff. She needs to see Friday’s gap on Tuesday.',
  },
  {
    label: 'Sales email',
    title: 'Sent after a discovery call',
    body: 'You mentioned Friday cover is the hardest part. This guide has the worksheet we talked about. Page two is the one to share with your manager.',
  },
];

const ContentDemo: React.FC<{ accent: string }> = ({ accent }) => {
  const [i, setI] = useState(0);
  const out = CONTENT_OUTPUTS[i];
  return (
    <Frame title="One 30-minute interview" accent={accent} caption="One conversation with your founder, written up for three different readers.">
      <blockquote className="mb-4 border-l-2 pl-4 text-[14.5px] italic leading-[1.6] text-soft" style={{ borderColor: accent }}>
        “They think they need more staff. They need to know on Tuesday that Friday is short.”
      </blockquote>
      <Segmented label="Choose an output" options={CONTENT_OUTPUTS.map((o) => o.label)} value={i} onChange={setI} />
      <div className="min-h-[176px] rounded-control border border-white/[0.08] bg-[#0a0e24]/80 p-4" aria-live="polite">
        <p className="mb-2 text-[15px] font-medium text-[#f3f5fa]">{out.title}</p>
        <p className="whitespace-pre-line text-[14px] leading-[1.65] text-dim">{out.body}</p>
      </div>
    </Frame>
  );
};

/* ----------------------------------------------------------------- Agents */

const AGENT_STEPS = [
  ['Lead comes in', 'Website form, 9:47 pm'],
  ['Checks your documents', 'Finds the approved answer on pricing'],
  ['Checks the rules', 'Clinic, 32 staff: a fit'],
  ['Replies and offers times', 'Thursday 10:00 is booked'],
  ['Updates the CRM', 'Contact, notes and owner saved'],
];

const AgentDemo: React.FC<{ accent: string }> = ({ accent }) => {
  const reduced = useReducedMotion();
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (reduced) return;
    const t = window.setInterval(() => setStep((s) => (s + 1) % (AGENT_STEPS.length + 1)), 1600);
    return () => window.clearInterval(t);
  }, [reduced]);
  const reached = reduced ? AGENT_STEPS.length : step;
  return (
    <Frame title="After-hours lead" accent={accent} caption="If a rule fails or the agent is unsure, the lead goes to a person with the full conversation.">
      <ol className="relative space-y-1">
        {AGENT_STEPS.map(([label, detail], i) => {
          const done = i < reached;
          return (
            <li key={label} className="flex items-start gap-3.5 py-2.5">
              <span
                className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full border text-[12px] transition-colors duration-500"
                style={
                  done
                    ? { background: accent, borderColor: accent, color: '#04101a' }
                    : { borderColor: 'rgba(255,255,255,0.18)', color: '#aeb5c0' }
                }
              >
                {done ? <Check size={14} strokeWidth={3} aria-hidden="true" /> : i + 1}
              </span>
              <span>
                <span className="block text-[14.5px] font-medium text-[#f3f5fa]">{label}</span>
                <span className="block text-[13.5px] text-dim">{detail}</span>
              </span>
            </li>
          );
        })}
      </ol>
    </Frame>
  );
};

/* ------------------------------------------------------ Product marketing */

const MESSAGE_PLACES = [
  { label: 'Website', title: 'Fill every shift before Friday', body: 'Rota software for clinics with 5 to 50 staff. Set up in about a week.' },
  { label: 'Sales call', title: '“Who covers when someone is off sick?”', body: 'Start with the gap, show how one text fills it, then talk about price.' },
  { label: 'Onboarding', title: 'Let’s fill your first open shift', body: 'Add three staff and one gap. We’ll text them for you. It takes about four minutes.' },
];

const MessageDemo: React.FC<{ accent: string }> = ({ accent }) => {
  const [i, setI] = useState(0);
  const place = MESSAGE_PLACES[i];
  return (
    <Frame title="One message, everywhere" accent={accent} caption="A buyer should hear the same promise on your site, on the call and inside the product.">
      <div className="mb-4 rounded-control border p-4" style={{ borderColor: `${accent}80`, background: `${accent}1a` }}>
        <p className="text-[13px] text-soft">The message</p>
        <p className="mt-1 text-[16px] font-medium leading-[1.45] text-white">Clinics can fill an open shift with one text.</p>
      </div>
      <Segmented label="Choose where it is used" options={MESSAGE_PLACES.map((p) => p.label)} value={i} onChange={setI} />
      <div className="min-h-[136px] rounded-control border border-white/[0.08] bg-[#0a0e24]/80 p-4" aria-live="polite">
        <p className="text-[16px] font-medium leading-[1.4] text-[#f3f5fa]">{place.title}</p>
        <p className="mt-2 text-[14px] leading-[1.65] text-dim">{place.body}</p>
      </div>
    </Frame>
  );
};

/* -------------------------------------------------------------------- GTM */

const GTM_AGENTS = [
  { label: 'Signals', input: 'Clinic group posts four front-desk jobs', output: '“Saw you’re hiring for the front desk. Is covering shifts part of the reason?”' },
  { label: 'Content', input: 'Buyers ask how to replace a spreadsheet rota', output: 'Draft: “Moving off a spreadsheet rota, step by step.” Two sources attached.' },
  { label: 'Distribution', input: 'A 40-minute webinar recording', output: 'Three LinkedIn drafts, one newsletter section and a recap for open deals.' },
];

const GtmDemo: React.FC<{ accent: string }> = ({ accent }) => {
  const [i, setI] = useState(0);
  const [approved, setApproved] = useState(false);
  const agent = GTM_AGENTS[i];
  return (
    <Frame title="Agent work queue" accent={accent} caption="Agents prepare the work. Nothing reaches a customer until a person approves it.">
      <Segmented
        label="Choose an agent"
        options={GTM_AGENTS.map((a) => a.label)}
        value={i}
        onChange={(n) => {
          setI(n);
          setApproved(false);
        }}
      />
      <div className="min-h-[166px]">
        <p className="text-[13px] text-dim">Found</p>
        <p className="mb-4 mt-1 text-[15px] text-[#f3f5fa]">{agent.input}</p>
        <p className="text-[13px] text-dim">Prepared</p>
        <p className="mt-1 rounded-control border border-white/[0.08] bg-[#0a0e24]/80 p-3.5 text-[14.5px] leading-[1.6] text-[#f3f5fa]">
          {agent.output}
        </p>
      </div>
      <button
        type="button"
        aria-pressed={approved}
        onClick={() => setApproved((a) => !a)}
        className="mt-4 inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-control border text-[14px] font-medium text-white transition-colors focus-visible:outline-2 focus-visible:outline-[#c4b5fd]"
        style={{ borderColor: approved ? '#34d399' : `${accent}99`, background: approved ? '#34d39926' : `${accent}26` }}
      >
        {approved && <Check size={16} aria-hidden="true" />}
        {approved ? 'Approved by you' : 'Approve'}
      </button>
    </Frame>
  );
};

export const PillarDemo: React.FC<{ slug: string; accent: string }> = ({ slug, accent }) => {
  switch (slug) {
    case 'seo':
      return <CrawlDemo accent={accent} />;
    case 'content-authority':
      return <ContentDemo accent={accent} />;
    case 'ai-agents-automation':
      return <AgentDemo accent={accent} />;
    case 'product-marketing':
      return <MessageDemo accent={accent} />;
    case 'gtm':
      return <GtmDemo accent={accent} />;
    default:
      return <AnswerDemo accent={accent} />;
  }
};

/* ---------------------------------------------- Capability page artifacts */

const renderCell = (cell: Cell) => {
  if (typeof cell === 'string') return cell;
  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[12.5px] font-semibold leading-[1.35] ${PILL_TONES[cell.tone]}`}>
      {cell.tone === 'good' && <Check size={12} strokeWidth={3} aria-hidden="true" />}
      {cell.tone === 'bad' && <X size={12} strokeWidth={3} aria-hidden="true" />}
      {cell.tone === 'warn' && <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#fcd34d]" />}
      {cell.text}
    </span>
  );
};

export const ArtifactView: React.FC<{ artifact: ServiceArtifact; accent: string }> = ({ artifact, accent }) => {
  let body: React.ReactNode;
  switch (artifact.kind) {
    case 'table':
      body = (
        <div
          className="overflow-x-auto rounded-[16px] border border-white/[0.09] bg-[#0a0e24]/85 focus-visible:outline-2 focus-visible:outline-[#c4b5fd]"
          tabIndex={0}
          role="region"
          aria-label={artifact.title}
        >
          <table className="w-full min-w-[480px] border-collapse text-left text-[14px]">
            <thead>
              <tr className="border-b border-white/[0.1] bg-white/[0.035]">
                {artifact.columns.map((c) => (
                  <th key={c} scope="col" className="px-4 py-3 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.11em] text-[#9aa7cd]">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {artifact.rows.map((row, r) => (
                <tr key={r} className="border-b border-white/[0.06] transition-colors last:border-0 hover:bg-white/[0.03]">
                  {row.map((cell, c) => (
                    <td key={c} className={`px-4 py-3.5 ${c === 0 ? 'font-medium text-[#f3f5fa]' : 'text-[#c4cce2]'}`}>
                      {renderCell(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      break;
    case 'code':
      body = (
        <div
          tabIndex={0}
          className="overflow-x-auto rounded-[16px] border border-white/[0.09] bg-[#080c1f]/95 py-3 font-mono-tech text-[13px] leading-[1.85] text-soft focus-visible:outline-2 focus-visible:outline-[#c4b5fd]"
        >
          {artifact.lines.map((l, i) => {
            const isAdd = l.tone === 'good' && l.text.trimStart().startsWith('+');
            const isDel = l.tone === 'bad' && l.text.trimStart().startsWith('-');
            return (
              <div
                key={i}
                className={`flex gap-4 px-4 ${
                  isAdd ? 'bg-[#10b981]/[0.12]' : isDel ? 'bg-[#f43f5e]/[0.12]' : ''
                }`}
              >
                <span aria-hidden="true" className="w-5 shrink-0 select-none text-right text-[11.5px] text-[#566187] tabular-nums">
                  {i + 1}
                </span>
                <span className={`whitespace-pre ${l.tone ? TONES[l.tone] : 'text-[#e5ecff]'}`}>
                  {l.text || ' '}
                </span>
              </div>
            );
          })}
        </div>
      );
      break;
    case 'chat':
      body = (
        <div className="space-y-3.5">
          {artifact.messages.map((m, i) => {
            const right = m.side === 'right';
            return (
              <div key={i} className={`flex items-end gap-2.5 ${right ? 'flex-row-reverse' : ''}`}>
                <span
                  aria-hidden="true"
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-full border"
                  style={
                    right
                      ? { borderColor: 'rgba(255,255,255,0.16)', background: 'rgba(255,255,255,0.08)', color: '#d8e0f5' }
                      : { borderColor: `${accent}88`, background: `${accent}2b`, color: '#ffffff' }
                  }
                >
                  {right ? <User size={14} /> : <Bot size={14} />}
                </span>
                <div className={`max-w-[82%] ${right ? 'text-right' : ''}`}>
                  <p className="mb-1 text-[12px] font-medium text-[#95a0be]">{m.from}</p>
                  <p
                    className={`rounded-[16px] border px-4 py-2.5 text-left text-[14.5px] leading-[1.55] text-[#f3f5fa] ${
                      right ? 'rounded-br-[5px] border-white/12 bg-white/[0.08]' : 'rounded-bl-[5px]'
                    }`}
                    style={!right ? { borderColor: `${accent}55`, background: `linear-gradient(135deg, ${accent}2b, rgba(16,22,52,0.88))` } : undefined}
                  >
                    {m.text}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      );
      break;
    case 'flow':
      body = (
        <ol className="relative space-y-2.5">
          {artifact.steps.map((s, i) => {
            const dotColor = s.tone === 'warn' ? '#fcd34d' : s.tone === 'good' ? '#34d399' : accent;
            return (
              <li key={i} className="relative flex items-start gap-3.5">
                {i < artifact.steps.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute left-[15px] top-8 bottom-[-12px] w-px"
                    style={{ background: `linear-gradient(180deg, ${dotColor}80, rgba(255,255,255,0.12))` }}
                  />
                )}
                <span
                  aria-hidden="true"
                  className="relative z-10 mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-full border text-[12px] font-semibold tabular-nums"
                  style={{
                    borderColor: `${dotColor}88`,
                    background: `color-mix(in srgb, ${dotColor} 20%, #0b1029)`,
                    color: dotColor,
                    boxShadow: `0 0 16px -4px ${dotColor}aa`,
                  }}
                >
                  {s.tone === 'good' ? <Check size={14} strokeWidth={3} /> : s.tone === 'warn' ? <AlertCircle size={14} /> : i + 1}
                </span>
                <div className="flex-1 rounded-[14px] border border-white/[0.08] bg-[#0b1029]/80 px-4 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
                  <span className="block text-[14.5px] font-semibold text-[#f3f5fa]">{s.label}</span>
                  <span className="mt-0.5 block text-[13.5px] leading-[1.5] text-[#b4bed8]">{s.detail}</span>
                </div>
              </li>
            );
          })}
        </ol>
      );
      break;
    case 'compare':
      body = (
        <div className="relative grid gap-3.5 md:grid-cols-2">
          <div className="rounded-[18px] border border-[#fb7185]/25 bg-[#120d22]/85 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#fb7185]/35 bg-[#f43f5e]/15 px-2.5 py-0.5 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.08em] text-[#fda4af]">
              <X size={11} strokeWidth={3} aria-hidden="true" />
              {artifact.beforeLabel}
            </span>
            <p className="mt-3.5 text-[16px] leading-[1.6] text-[#a7b0c8]">{artifact.before}</p>
          </div>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 z-10 hidden h-9 w-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border bg-[#0c1130] text-white shadow-[0_8px_24px_rgba(0,0,0,0.6)] md:grid"
            style={{ borderColor: `${accent}88` }}
          >
            <ArrowRight size={16} />
          </span>
          <div
            className="rounded-[18px] border p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]"
            style={{
              borderColor: `${accent}88`,
              background: `linear-gradient(145deg, ${accent}2b 0%, rgba(16, 22, 56, 0.92) 72%)`,
            }}
          >
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#34d399]/40 bg-[#10b981]/20 px-2.5 py-0.5 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.08em] text-[#6ee7b7]">
              <Check size={11} strokeWidth={3} aria-hidden="true" />
              {artifact.afterLabel}
            </span>
            <p className="mt-3.5 text-[16.5px] font-medium leading-[1.6] text-white">{artifact.after}</p>
          </div>
        </div>
      );
  }
  return (
    <Frame title={artifact.title} caption={artifact.caption} accent={accent} badge={KIND_LABEL[artifact.kind]}>
      {body}
    </Frame>
  );
};
