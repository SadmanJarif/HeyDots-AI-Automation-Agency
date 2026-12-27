import React, { useEffect, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { ArrowBigUp, Check, MessageSquare, X } from 'lucide-react';
import type { Cell, ServiceArtifact, Tone } from '../../data/serviceVisuals';
import { CARD } from './shared';

const TONES: Record<Tone, string> = {
  good: 'text-[#6ee7b7]',
  bad: 'text-[#fda4af]',
  warn: 'text-[#fcd34d]',
  muted: 'text-[#8d95a6]',
};

const Frame: React.FC<{
  title: string;
  caption: string;
  accent: string;
  children: React.ReactNode;
}> = ({ title, caption, accent, children }) => (
  <figure className={`${CARD} relative overflow-hidden text-left`}>
    <div
      aria-hidden="true"
      className="absolute inset-x-0 top-0 h-px"
      style={{ background: `linear-gradient(90deg, transparent, ${accent}, transparent)` }}
    />
    <div className="flex items-center justify-between gap-3 border-b border-white/[0.07] px-5 py-3.5">
      <p className="text-[14px] font-medium text-[#edf0f5]">{title}</p>
      <span className="rounded-full border border-white/12 px-2.5 py-0.5 text-[12px] text-[#aeb5c0]">Example</span>
    </div>
    <div className="p-4 sm:p-5">{children}</div>
    <figcaption className="border-t border-white/[0.07] px-5 py-3.5 text-[13.5px] leading-[1.55] text-[#aeb5c0]">
      {caption}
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
    className="mb-4 flex rounded-[12px] border border-white/10 bg-black/30 p-1"
  >
    {options.map((o, i) => (
      <button
        key={o}
        type="button"
        aria-pressed={value === i}
        onClick={() => onChange(i)}
        className={`min-h-[44px] flex-1 cursor-pointer rounded-[9px] px-2 text-[13px] font-medium leading-tight transition-colors focus-visible:outline-2 focus-visible:outline-[#c4b5fd] ${
          value === i ? 'bg-white/[0.12] text-white' : 'text-[#aeb5c0] hover:text-white'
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
        className="ml-auto w-fit max-w-[88%] rounded-[16px] rounded-br-[5px] px-4 py-2.5 text-[14px] text-white"
        style={{ background: `${accent}40` }}
      >
        Which scheduling tool should a 30-person clinic use?
      </p>
      <p className="mb-3 mt-4 text-[13.5px] text-[#aeb5c0]">Three options come up most often:</p>
      <ol className="space-y-2" aria-live="polite">
        {vendors.map(([name, note], i) => {
          const you = name === 'Your brand';
          return (
            <li
              key={name}
              className="flex items-center gap-3 rounded-[12px] border border-white/[0.08] bg-white/[0.03] px-3.5 py-3"
              style={you ? { borderColor: `${accent}99`, background: `${accent}24` } : undefined}
            >
              <span className="w-4 text-[13px] tabular-nums text-[#8d95a6]">{i + 1}</span>
              <span className="min-w-0">
                <span className="block text-[14px] font-medium text-[#f3f5fa]">{name}</span>
                <span className="block text-[13px] text-[#aeb5c0]">{note}</span>
              </span>
            </li>
          );
        })}
        <li
          className={`flex items-center gap-3 rounded-[12px] border border-dashed px-3.5 py-3 text-[13.5px] ${
            named ? 'border-white/12 text-[#aeb5c0]' : 'border-[#fb7185]/50 text-[#fda4af]'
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
      <div className="min-h-[238px]" aria-live="polite">
        {view === 0 ? (
          <dl className="divide-y divide-white/[0.07] text-[14px]">
            {[
              ['Starter', '$90 a month'],
              ['Clinic', '$240 a month'],
              ['Calendar sync', 'Google and Outlook'],
              ['Setup', 'About one week'],
              ['Contract', 'Monthly'],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 py-3">
                <dt className="text-[#aeb5c0]">{k}</dt>
                <dd className="text-right font-medium text-[#f3f5fa]">{v}</dd>
              </div>
            ))}
          </dl>
        ) : (
          <pre className="overflow-x-auto font-mono-tech text-[12.5px] leading-[2] text-[#aeb5c0]">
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
      <blockquote className="mb-4 border-l-2 pl-4 text-[14.5px] italic leading-[1.6] text-[#d5dce6]" style={{ borderColor: accent }}>
        “They think they need more staff. They need to know on Tuesday that Friday is short.”
      </blockquote>
      <Segmented label="Choose an output" options={CONTENT_OUTPUTS.map((o) => o.label)} value={i} onChange={setI} />
      <div className="min-h-[176px] rounded-[12px] border border-white/[0.08] bg-white/[0.03] p-4" aria-live="polite">
        <p className="mb-2 text-[15px] font-medium text-[#f3f5fa]">{out.title}</p>
        <p className="whitespace-pre-line text-[14px] leading-[1.65] text-[#aeb5c0]">{out.body}</p>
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
                <span className="block text-[13.5px] text-[#aeb5c0]">{detail}</span>
              </span>
            </li>
          );
        })}
      </ol>
    </Frame>
  );
};

/* -------------------------------------------------------------- Paid ads */

const AdsDemo: React.FC<{ accent: string }> = ({ accent }) => {
  const [i, setI] = useState(0);
  return (
    <Frame
      title="Your ad, in context"
      accent={accent}
      caption={
        i === 0
          ? 'Shown below the answer and marked as sponsored. Availability depends on your account, industry and region.'
          : 'Written the way people in the community talk, with the limits stated up front.'
      }
    >
      <Segmented label="Choose a channel" options={['ChatGPT Ads', 'Reddit Ads']} value={i} onChange={setI} />
      <div className="min-h-[250px]" aria-live="polite">
        {i === 0 ? (
          <>
            <p className="ml-auto w-fit max-w-[88%] rounded-[16px] rounded-br-[5px] bg-white/[0.1] px-4 py-2.5 text-[14px] text-white">
              Alternatives to Vendor A for a small clinic?
            </p>
            <p className="mt-4 text-[14px] leading-[1.6] text-[#aeb5c0]">
              Vendor B and Vendor C are both common picks for smaller teams. Vendor B has stronger reporting.
            </p>
            <div className="mt-4 rounded-[14px] border p-4" style={{ borderColor: `${accent}80`, background: `${accent}1a` }}>
              <p className="flex justify-between text-[13px] text-[#d5dce6]">
                <span>Your brand</span>
                <span>Sponsored</span>
              </p>
              <p className="mt-1.5 text-[15.5px] font-medium text-white">Clinic rotas, set up in a week</p>
              <p className="mt-1 text-[13.5px] text-[#d5dce6]">See the plan for teams under 50.</p>
            </div>
          </>
        ) : (
          <div className="rounded-[14px] border border-white/10 bg-white/[0.03] p-4">
            <p className="text-[13px] text-[#aeb5c0]">
              u/yourbrand <span style={{ color: accent }}>Promoted</span>
            </p>
            <p className="mt-2 text-[16px] font-medium leading-[1.4] text-white">
              We build rota software for clinics. Here’s the price, and what it can’t do yet.
            </p>
            <p className="mt-2 text-[14px] leading-[1.6] text-[#aeb5c0]">
              No payroll, no mobile app for managers. It does fill open shifts by text, and you can cancel monthly.
            </p>
            <div className="mt-4 flex gap-5 text-[13px] text-[#aeb5c0]" aria-hidden="true">
              <span className="flex items-center gap-1.5">
                <ArrowBigUp size={17} /> Vote
              </span>
              <span className="flex items-center gap-1.5">
                <MessageSquare size={15} /> Comments
              </span>
            </div>
          </div>
        )}
      </div>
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
      <div className="mb-4 rounded-[12px] border p-4" style={{ borderColor: `${accent}80`, background: `${accent}1a` }}>
        <p className="text-[13px] text-[#d5dce6]">The message</p>
        <p className="mt-1 text-[16px] font-medium leading-[1.45] text-white">Clinics can fill an open shift with one text.</p>
      </div>
      <Segmented label="Choose where it is used" options={MESSAGE_PLACES.map((p) => p.label)} value={i} onChange={setI} />
      <div className="min-h-[136px] rounded-[12px] border border-white/[0.08] bg-white/[0.03] p-4" aria-live="polite">
        <p className="text-[16px] font-medium leading-[1.4] text-[#f3f5fa]">{place.title}</p>
        <p className="mt-2 text-[14px] leading-[1.65] text-[#aeb5c0]">{place.body}</p>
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
        <p className="text-[13px] text-[#aeb5c0]">Found</p>
        <p className="mb-4 mt-1 text-[15px] text-[#f3f5fa]">{agent.input}</p>
        <p className="text-[13px] text-[#aeb5c0]">Prepared</p>
        <p className="mt-1 rounded-[12px] border border-white/[0.08] bg-white/[0.03] p-3.5 text-[14.5px] leading-[1.6] text-[#f3f5fa]">
          {agent.output}
        </p>
      </div>
      <button
        type="button"
        aria-pressed={approved}
        onClick={() => setApproved((a) => !a)}
        className="mt-4 inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-[12px] border text-[14px] font-medium text-white transition-colors focus-visible:outline-2 focus-visible:outline-[#c4b5fd]"
        style={{ borderColor: approved ? '#34d399' : `${accent}99`, background: approved ? '#34d39926' : `${accent}26` }}
      >
        {approved && <Check size={16} aria-hidden="true" />}
        {approved ? 'Approved by you' : 'Approve'}
      </button>
    </Frame>
  );
};

/* ------------------------------------------------ Google Business Profile */

const PROFILE = [
  [
    ['Category', 'Doctor', false],
    ['Hours', 'Saturday not listed', false],
    ['Photos', 'One, from years ago', false],
    ['Latest review', 'No reply', false],
    ['Booking', 'No link', false],
  ],
  [
    ['Category', 'Dental clinic', true],
    ['Hours', 'Open Saturday, 09:00 to 14:00', true],
    ['Photos', 'Entrance, rooms and people', true],
    ['Latest review', 'Answered the same day', true],
    ['Booking', 'Opens your calendar', true],
  ],
] as const;

const ProfileDemo: React.FC<{ accent: string }> = ({ accent }) => {
  const [i, setI] = useState(0);
  return (
    <Frame title="A clinic’s profile" accent={accent} caption="Same clinic, same address. The second profile gives people a reason to call.">
      <Segmented label="Compare the profile" options={['Before', 'After']} value={i} onChange={setI} />
      <dl aria-live="polite">
        {PROFILE[i].map(([k, v, ok]) => (
          <div key={k} className="flex min-h-[52px] items-center gap-3 border-b border-white/[0.07] py-2.5 last:border-0">
            <dt className="w-[104px] shrink-0 text-[14px] text-[#aeb5c0]">{k}</dt>
            <dd className="flex flex-1 items-center justify-between gap-3 text-[15px] text-[#f3f5fa]">
              {v}
              {ok ? <Check size={17} aria-hidden="true" className="shrink-0 text-[#6ee7b7]" /> : <X size={17} aria-hidden="true" className="shrink-0 text-[#fda4af]" />}
            </dd>
          </div>
        ))}
      </dl>
    </Frame>
  );
};

export const PillarDemo: React.FC<{ slug: string; accent: string }> = ({ slug, accent }) => {
  switch (slug) {
    case 'seo':
      return <CrawlDemo accent={accent} />;
    case 'google-business-profile':
      return <ProfileDemo accent={accent} />;
    case 'content-authority':
      return <ContentDemo accent={accent} />;
    case 'ai-agents-automation':
      return <AgentDemo accent={accent} />;
    case 'paid-ads':
      return <AdsDemo accent={accent} />;
    case 'product-marketing':
      return <MessageDemo accent={accent} />;
    case 'gtm':
      return <GtmDemo accent={accent} />;
    default:
      return <AnswerDemo accent={accent} />;
  }
};

/* ---------------------------------------------- Capability page artifacts */

const renderCell = (cell: Cell) =>
  typeof cell === 'string' ? cell : <span className={`font-medium ${TONES[cell.tone]}`}>{cell.text}</span>;

export const ArtifactView: React.FC<{ artifact: ServiceArtifact; accent: string }> = ({ artifact, accent }) => {
  let body: React.ReactNode;
  switch (artifact.kind) {
    case 'table':
      body = (
        <div
          className="overflow-x-auto focus-visible:outline-2 focus-visible:outline-[#c4b5fd]"
          tabIndex={0}
          role="region"
          aria-label={artifact.title}
        >
          <table className="w-full min-w-[480px] border-collapse text-left text-[14px]">
            <thead>
              <tr>
                {artifact.columns.map((c) => (
                  <th key={c} scope="col" className="border-b border-white/12 px-3 py-3 text-[13px] font-medium text-[#aeb5c0]">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {artifact.rows.map((row, r) => (
                <tr key={r} className="border-b border-white/[0.06] last:border-0">
                  {row.map((cell, c) => (
                    <td key={c} className={`px-3 py-3.5 ${c === 0 ? 'text-[#f3f5fa]' : 'text-[#aeb5c0]'}`}>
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
        <pre
          tabIndex={0}
          className="overflow-x-auto font-mono-tech text-[13px] leading-[1.9] text-[#d5dce6] focus-visible:outline-2 focus-visible:outline-[#c4b5fd]"
        >
          {artifact.lines.map((l, i) => (
            <span key={i} className={`block ${l.tone ? TONES[l.tone] : ''}`}>
              {l.text || ' '}
            </span>
          ))}
        </pre>
      );
      break;
    case 'chat':
      body = (
        <div className="space-y-3">
          {artifact.messages.map((m, i) => (
            <div key={i} className={`max-w-[84%] ${m.side === 'right' ? 'ml-auto' : ''}`}>
              <p className={`mb-1 text-[12.5px] text-[#8d95a6] ${m.side === 'right' ? 'text-right' : ''}`}>{m.from}</p>
              <p
                className={`rounded-[16px] px-4 py-2.5 text-[14px] leading-[1.55] text-[#f3f5fa] ${
                  m.side === 'right' ? 'rounded-br-[5px] bg-white/[0.09]' : 'rounded-bl-[5px]'
                }`}
                style={m.side === 'left' ? { background: `${accent}2e` } : undefined}
              >
                {m.text}
              </p>
            </div>
          ))}
        </div>
      );
      break;
    case 'flow':
      body = (
        <ol>
          {artifact.steps.map((s, i) => (
            <li key={i} className="relative flex gap-4 pb-5 last:pb-0">
              {i < artifact.steps.length - 1 && (
                <span aria-hidden="true" className="absolute left-[5px] top-4 h-full w-px bg-white/12" />
              )}
              <span
                aria-hidden="true"
                className="relative mt-1.5 h-[11px] w-[11px] shrink-0 rounded-full"
                style={{ background: s.tone === 'warn' ? '#fcd34d' : s.tone === 'good' ? '#34d399' : accent }}
              />
              <span>
                <span className="block text-[14.5px] font-medium text-[#f3f5fa]">{s.label}</span>
                <span className="block text-[14px] text-[#aeb5c0]">{s.detail}</span>
              </span>
            </li>
          ))}
        </ol>
      );
      break;
    case 'compare':
      body = (
        <div className="grid gap-3 md:grid-cols-2">
          <div className="rounded-[14px] border border-white/[0.08] bg-white/[0.02] p-5">
            <p className="mb-2 text-[13px] text-[#fda4af]">{artifact.beforeLabel}</p>
            <p className="text-[16px] leading-[1.55] text-[#aeb5c0]">{artifact.before}</p>
          </div>
          <div className="rounded-[14px] border p-5" style={{ borderColor: `${accent}73`, background: `${accent}1a` }}>
            <p className="mb-2 text-[13px] text-[#6ee7b7]">{artifact.afterLabel}</p>
            <p className="text-[16px] leading-[1.55] text-white">{artifact.after}</p>
          </div>
        </div>
      );
  }
  return (
    <Frame title={artifact.title} caption={artifact.caption} accent={accent}>
      {body}
    </Frame>
  );
};
