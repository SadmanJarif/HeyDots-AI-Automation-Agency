import React, { useMemo } from 'react';
import { LEGAL_DOCS, LEGAL_UPDATED } from '../data/legal';
import { LEGAL_PATHS } from '../lib/legalPaths';
import { usePageMeta } from '../lib/usePageMeta';
import { PageHero } from './PageHero';
import { PixelTile, type Accent, type PixelIconName } from './PixelIcon';
import { CONTAINER, RouteLink, breadcrumbSchema, type Navigate } from './services/shared';

const ICON: Record<string, [PixelIconName, Accent]> = {
  '/privacy': ['eye', 'violet'],
  '/terms': ['doc', 'cobalt'],
  '/cookie-policy': ['globe', 'sun'],
  '/data-protection': ['shield', 'mint'],
  '/disclaimer': ['flag', 'pink'],
};
const LINE2: Record<string, string> = {
  '/privacy': 'in plain words.',
  '/terms': 'without the small print.',
  '/cookie-policy': 'with no cookies in it.',
  '/data-protection': 'you can check.',
  '/disclaimer': 'and what we stand for.',
};

/** Turns `[label](url)` into links. */
const Rich: React.FC<{ text: string }> = ({ text }) => (
  <>
    {text.split(/(\[[^\]]+\]\([^)]+\))/).map((part, i) => {
      const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (!m) return part;
      const out = m[2].startsWith('http');
      return (
        <a key={i} href={m[2]} {...(out ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="font-medium text-[#3417c9] underline underline-offset-4 hover:text-navy">
          {m[1]}
        </a>
      );
    })}
  </>
);

export const LegalPage: React.FC<{ path: string; onNavigate: Navigate }> = ({ path, onNavigate }) => {
  const doc = LEGAL_DOCS[path];
  const jsonLd = useMemo(() => [breadcrumbSchema([{ label: 'Home', path: '/' }, { label: doc.title, path }])], [doc, path]);
  usePageMeta({ title: doc.metaTitle, description: doc.description, canonicalPath: path, jsonLd });

  return (
    <>
      <PageHero
        onNavigate={onNavigate}
        trail={[{ label: 'Home', to: '/' }, { label: doc.title }]}
        lines={[doc.title + ',', LINE2[path]]}
        body={doc.lead}
        seed={8100 + path.length * 91}
        visual={
          <div className="rounded-panel border border-white/25 bg-[#070a1e]/95 p-6 text-left sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="display text-[34px]">The short version</h2>
              <p className="text-[15.5px] text-soft">Updated <time dateTime={LEGAL_UPDATED.iso}>{LEGAL_UPDATED.label}</time></p>
            </div>
            <dl className="mt-6 grid gap-x-10 sm:grid-cols-2">
              {doc.short.map(([a, b]) => (
                <div key={a} className="border-t border-white/20 py-4">
                  <dt className="text-[15.5px] text-soft">{a}</dt>
                  <dd className="mt-1 text-[19px] font-medium leading-[1.35] tracking-[-0.02em] text-white">{b}</dd>
                </div>
              ))}
            </dl>
          </div>
        }
      />

      <div className={`${CONTAINER} grid gap-10 py-14 sm:py-20 lg:grid-cols-[270px_minmax(0,1fr)] lg:gap-14`}>
        <div className="lg:sticky lg:top-12 lg:self-start">
          <nav aria-label="Policies">
            <ul className="flex gap-2 max-lg:overflow-x-auto max-lg:pb-2 lg:flex-col">
              {LEGAL_PATHS.map((p) => (
                <li key={p} className="shrink-0">
                  <RouteLink to={p} onNavigate={onNavigate} aria-current={p === path ? 'page' : undefined} className={`flex min-h-[56px] items-center gap-3 rounded-inner px-3 pr-5 text-[16px] font-medium text-white transition-colors focus-visible:outline-2 focus-visible:outline-[#c4b5fd] ${p === path ? 'bg-white/[0.14]' : 'hover:bg-white/[0.08]'}`}>
                    <PixelTile name={ICON[p][0]} accent={ICON[p][1]} size={36} />
                    {LEGAL_DOCS[p].title}
                  </RouteLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <article className="rounded-panel bg-[#f7f7fd] p-6 text-navy sm:p-14">
          <nav aria-label="On this page" className="mb-12 border-b border-[#ccd1ea] pb-8">
            <ol className="gap-x-10 sm:columns-2">
              {doc.sections.map((s, i) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="flex min-h-[44px] items-center gap-3 text-[16px] font-medium text-[#3417c9] hover:underline"><span className="w-5 tabular-nums text-[#525b80]">{i + 1}</span>{s.heading}</a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="space-y-12">
            {doc.sections.map((s) => (
              <section key={s.id} id={s.id}>
                <h2 className="display text-[32px] !text-navy sm:text-[40px]">{s.heading}</h2>
                <div className="mt-4 max-w-[680px] space-y-4 text-[17px] leading-[1.7] text-[#343b5e]">{s.body.map((p) => <p key={p}><Rich text={p} /></p>)}</div>
                {s.list && <ul className="mt-5 max-w-[680px] space-y-2.5 text-[17px] leading-[1.55] text-[#343b5e]">{s.list.map((x) => <li key={x} className="flex gap-3.5"><span aria-hidden="true" className="mt-[9px] h-2 w-2 shrink-0 bg-[#6d4aff]" />{x}</li>)}</ul>}
                {s.table && (
                  <table className="mt-6 w-full border-collapse text-left text-[16.5px] leading-[1.5]">
                    <thead><tr>{s.table.headers.map((h) => <th key={h} className="border-b-2 border-navy py-3 pr-5 font-semibold">{h}</th>)}</tr></thead>
                    <tbody>{s.table.rows.map((r) => <tr key={r[0]} className="align-top">{r.map((c, i) => <td key={i} className={`border-b border-[#ccd1ea] py-3.5 pr-5 ${i ? 'text-[#343b5e]' : 'w-[34%] font-medium'}`}><Rich text={c} /></td>)}</tr>)}</tbody>
                  </table>
                )}
              </section>
            ))}
          </div>
        </article>
      </div>
    </>
  );
};
