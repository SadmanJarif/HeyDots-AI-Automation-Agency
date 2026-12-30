import React from 'react';
import { AlertCircle, ArrowUpRight, ArrowRight, Check, X } from 'lucide-react';
import type { Cell, ServiceArtifact } from '../../data/serviceVisuals';
import { getServiceBySlug } from '../../data/servicesData';
import { RouteLink, ServiceIcon, type Navigate } from './shared';
import './HeroCards.css';

type Vars = React.CSSProperties & Record<`--${string}`, string | number>;

/** [deep, vivid] colour the stage, [soft, ink] the pastel card and its text. */
const LOOKS: Record<string, [string, string, string, string]> = {
  'aeo-geo': ['#1d1268', '#6a45f5', '#c4b5fd', '#1b1147'],
  seo: ['#0a1c74', '#2f63f5', '#a9bdff', '#0a1a5c'],
  'content-authority': ['#4a1263', '#a743cf', '#efc0f5', '#3a0f4d'],
  'ai-agents-automation': ['#053553', '#0f82c4', '#a5dcf7', '#07283d'],
  'product-marketing': ['#6b1433', '#d2446c', '#ffc1cf', '#4a0d24'],
  gtm: ['#06403a', '#0f8a6e', '#a4f0d3', '#06352d'],
};

const look = (slug: string): Vars => {
  const [deep, vivid, soft, ink] = LOOKS[slug] ?? LOOKS['aeo-geo'];
  return { '--deep': deep, '--vivid': vivid, '--soft': soft, '--ink': ink };
};
const step = (n: number): Vars => ({ '--n-in': n });

/* ------------------------------------------------------ Sub-service pages */

const Value: React.FC<{ cell: Cell }> = ({ cell }) => {
  if (typeof cell === 'string') return <span>{cell}</span>;
  return (
    <span className="hc-pill" data-tone={cell.tone}>
      {cell.tone === 'good' && <Check size={14} strokeWidth={3} aria-hidden="true" />}
      {cell.tone === 'bad' && <X size={14} strokeWidth={3} aria-hidden="true" />}
      {cell.tone === 'warn' && <AlertCircle size={14} strokeWidth={2.6} aria-hidden="true" />}
      {cell.text}
    </span>
  );
};

const Artifact: React.FC<{ a: ServiceArtifact }> = ({ a }) => {
  switch (a.kind) {
    case 'table':
      return (
        <div className="hc-paper relative overflow-hidden">
          <table className="hc-table">
            <thead>
              <tr>
                {a.columns.map((c) => (
                  <th key={c} scope="col">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {a.rows.map(([first, ...rest], r) => (
                <tr key={r} className="hc-in" style={step(r + 1)}>
                  <th scope="row">
                    <Value cell={first} />
                  </th>
                  {rest.map((cell, c) => (
                    <td key={c} data-label={a.columns[c + 1]}>
                      <Value cell={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case 'code':
      return (
        <div className="hc-code" tabIndex={0} role="region" aria-label={a.title}>
          {a.lines.map((l, i) => (
            <div key={i} data-tone={l.tone}>
              {l.text || ' '}
            </div>
          ))}
        </div>
      );
    case 'chat':
      return (
        <div className="mx-auto max-w-[680px] space-y-3">
          {a.messages.map((m, i) => {
            const right = m.side === 'right';
            return (
              <div key={i} className={`hc-in w-fit max-w-[88%] ${right ? 'ml-auto' : ''}`} style={step(i * 2)}>
                <p className={`mb-1 text-[14px] font-medium ${right ? 'text-right' : ''}`}>{m.from}</p>
                <p className={`px-5 py-3.5 text-[16.5px] leading-[1.45] ${right ? 'hc-note rounded-br-[4px]' : 'hc-paper rounded-bl-[4px]'}`}>{m.text}</p>
              </div>
            );
          })}
        </div>
      );
    case 'flow':
      return (
        <ol className="hc-flow" style={{ '--n': a.steps.length } as Vars}>
          {a.steps.map((s, i) => (
            <li key={i} className="hc-paper hc-in" data-tone={s.tone} style={{ '--i': i, '--n-in': i } as Vars}>
              <span aria-hidden="true" className="hc-flow-mark">
                {s.tone === 'good' ? <Check size={18} strokeWidth={3} /> : s.tone === 'warn' ? <AlertCircle size={18} strokeWidth={2.5} /> : i + 1}
              </span>
              <span className="min-w-0">
                <span className="block text-[17px] font-semibold leading-[1.25] tracking-[-0.02em]">{s.label}</span>
                <span className="mt-1 block text-[15px] leading-[1.45] text-[#41475f] [overflow-wrap:anywhere]">{s.detail}</span>
              </span>
            </li>
          ))}
        </ol>
      );
    case 'compare':
      return (
        <div className="hc-compare">
          <div className="hc-in" style={step(0)}>
            <p className="text-[15px] font-medium">{a.beforeLabel}</p>
            <p className="mt-2.5 text-[17px] leading-[1.5]">{a.before}</p>
          </div>
          <div className="hc-paper hc-in" style={step(3)}>
            <p className="hc-pill" data-tone="good">
              <Check size={14} strokeWidth={3} aria-hidden="true" />
              {a.afterLabel}
            </p>
            <p className="mt-4 text-[22px] font-semibold leading-[1.27] tracking-[-0.03em] sm:text-[27px]">{a.after}</p>
          </div>
        </div>
      );
  }
};

/** Sub-service page: one worked example, drawn as what it is (ledger, code, chat, steps or rewrite). */
export const SubServiceHeroCard: React.FC<{ slug: string; artifact: ServiceArtifact }> = ({ slug, artifact }) => (
  <figure className="hc hc-sheet mx-auto max-w-[1040px]" style={look(slug)}>
    <h2 className="display mb-6 px-2 text-[34px] sm:mb-8 sm:px-0 sm:text-[44px]">{artifact.title}</h2>
    <Artifact a={artifact} />
    <figcaption className="mt-6 px-2 text-[16px] font-medium leading-[1.5] sm:mt-7 sm:px-0 sm:text-[17px]">
      <span className="inline-block rounded-control bg-[#04061c]/55 px-4 py-2.5">{artifact.caption}</span>
    </figcaption>
  </figure>
);

/* ----------------------------------------------------------- Services hub */

const NEEDS = [
  { need: 'AI recommends my competitors', to: 'aeo-geo' },
  { need: 'We do not show up on Google or Maps', to: 'seo' },
  { need: 'We never find time to publish', to: 'content-authority' },
  { need: 'New leads wait too long for a reply', to: 'ai-agents-automation' },
  { need: 'People do not get what we do', to: 'product-marketing' },
  { need: 'We need a plan for getting customers', to: 'gtm' },
];

/** Start from the problem instead of the service name. */
export const ServiceFinder: React.FC<{ onNavigate: Navigate }> = ({ onNavigate }) => (
  <div className="hc">
    <h2 className="sr-only">What sounds most like you?</h2>
    <ul className="hc-finder grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
      {NEEDS.map((n, i) => {
        const s = getServiceBySlug(n.to)!;
        return (
          <li key={n.to} className="hc-in" style={{ ...look(n.to), ...step(i) }}>
            <RouteLink to={`/services/${n.to}`} onNavigate={onNavigate}>
              <span className="flex items-start justify-between gap-3">
                <ServiceIcon name={s.icon} size={52} />
                <ArrowUpRight size={28} aria-hidden="true" />
              </span>
              <span>
                <span className="display block !text-inherit text-[31px] sm:text-[35px]">{n.need}</span>
                <span className="mt-3 block text-[16px] font-semibold">{s.name}</span>
              </span>
            </RouteLink>
          </li>
        );
      })}
    </ul>
  </div>
);
