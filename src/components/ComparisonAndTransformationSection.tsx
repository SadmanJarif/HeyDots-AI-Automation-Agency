import React from 'react';
import { Check, X } from 'lucide-react';
import { BookCallCta, CONTAINER, FILL, Reveal, SectionHead } from './services/shared';
import { Wordmark } from './Wordmark';

const ROWS = [
  ['What gets checked', 'What five AI engines say about you', 'Keyword positions and clicks'],
  ['What is covered', 'Search, content and AI agents in one system', 'One vendor for search, another for content, another for AI'],
  ['Price', 'On the website, before the first call', 'After several sales calls'],
  ['Who does the work', 'We make the changes, you approve them', 'A list of tasks for you to do'],
  ['Reports', 'A person reviews every report and every page', 'Automatic exports nobody explains'],
  ['Ownership', 'You own the code, content and accounts', 'Work locked inside their tools'],
];

/** HeyDots next to a typical agency. Used on the landing page and the pricing page. */
export const ComparisonSection: React.FC = () => (
  <section className={`${CONTAINER} py-11 sm:py-24`}>
    <SectionHead
      label="Compare"
      title="HeyDots is the clear choice for AI search and automation"
      body="Most agencies stop at rankings, or at a chatbot. We cover the whole path, from the AI answer to the booked call."
    />
    <Reveal className="mt-8 sm:mt-11">
      <table className="block w-full overflow-hidden rounded-panel border border-white/15 text-left text-[16.5px] leading-[1.45] sm:table">
        <thead className="max-sm:sr-only">
          <tr>
            <th className="w-[24%] bg-surface px-7 py-6 font-medium text-soft">What matters</th>
            <th className="w-[40%] px-7 py-6" style={FILL.violet}><Wordmark title="HeyDots" className="h-[32px] w-auto" /></th>
            <th className="bg-surface px-7 py-6 font-medium text-soft">Typical agency</th>
          </tr>
        </thead>
        <tbody className="max-sm:block">
          {ROWS.map(([a, b, c]) => (
            <tr key={a} className="border-t border-white/15 max-sm:block">
              <th scope="row" className="bg-surface px-7 py-5 font-medium text-white max-sm:block max-sm:px-5 max-sm:pb-2 max-sm:pt-4">{a}</th>
              <td className="bg-[#231a5e] px-7 py-5 font-medium text-white max-sm:block max-sm:px-5 max-sm:py-3"><span className="flex gap-3.5"><Check size={20} strokeWidth={2.8} aria-hidden="true" className="mt-0.5 shrink-0 text-mint" />{b}</span></td>
              <td className="bg-surface px-7 py-5 text-soft max-sm:block max-sm:px-5 max-sm:pb-4 max-sm:pt-3"><span className="flex gap-3.5"><X size={19} strokeWidth={2.6} aria-hidden="true" className="mt-0.5 shrink-0 text-rose" />{c}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </Reveal>
    <div className="mt-8"><BookCallCta /></div>
  </section>
);

export default ComparisonSection;
