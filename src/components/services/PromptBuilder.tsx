import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { CONTAINER, FILL, PANEL, Reveal, SectionHead } from './shared';

const FIELDS = [
  { id: 'sell', label: 'I sell', placeholder: 'scheduling software' },
  { id: 'to', label: 'To', placeholder: 'small clinics' },
  { id: 'care', label: 'They care about', placeholder: 'a quick setup' },
] as const;

/** Turns three short answers into questions a buyer would really ask an AI engine. */
export const PromptBuilder: React.FC = () => {
  const [values, setValues] = useState({ sell: '', to: '', care: '' });
  const [copied, setCopied] = useState<number | null>(null);
  const v = Object.fromEntries(FIELDS.map((f) => [f.id, values[f.id].trim() || f.placeholder])) as typeof values;
  const prompts = [
    `What is the best ${v.sell} for ${v.to}?`,
    `I work with ${v.to} and need ${v.care}. Which ${v.sell} should I look at, and why?`,
    `Compare the top options for ${v.sell} for ${v.to}, with ${v.care} as the priority.`,
  ];

  const copy = async (text: string, i: number) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(i);
      window.setTimeout(() => setCopied(null), 1800);
    } catch {
      setCopied(null);
    }
  };

  return (
    <section className={`${CONTAINER} py-14 sm:py-20`}>
      <SectionHead
        label="Try it yourself"
        title="Ask AI what your buyers ask"
        body="Fill in three blanks, then paste a question into ChatGPT, Gemini or Perplexity. See if you come up."
        align="center"
      />
      <Reveal className="mt-11">
        <div className={`${PANEL} grid gap-8 p-5 sm:p-10 lg:grid-cols-[1fr_1.35fr] lg:gap-12 lg:p-14`} style={FILL.cobalt}>
          <div className="space-y-5">
            {FIELDS.map((f) => (
              <div key={f.id}>
                <label htmlFor={`pb-${f.id}`} className="mb-2 block text-[16px] font-medium">
                  {f.label}
                </label>
                <input
                  id={`pb-${f.id}`}
                  value={values[f.id]}
                  maxLength={60}
                  autoComplete="off"
                  onChange={(e) => setValues((s) => ({ ...s, [f.id]: e.target.value }))}
                  placeholder={f.placeholder}
                  className="min-h-[54px] w-full rounded-[13px] border border-[#5168c9] bg-white px-4 text-[16.5px] text-[#14172b] placeholder:text-[#6b7285] focus:outline-2 focus:outline-[#6d4aff]"
                />
              </div>
            ))}
          </div>
          <ul className="space-y-3">
            {prompts.map((p, i) => (
              <li key={i} className="flex items-start justify-between gap-4 rounded-[22px] bg-[#f8f9ff] p-5 sm:p-6">
                <p className="min-w-0 text-[17px] font-medium leading-[1.45] text-[#14172b] [overflow-wrap:anywhere]">{p}</p>
                <button
                  type="button"
                  onClick={() => copy(p, i)}
                  aria-label={copied === i ? 'Copied' : `Copy question ${i + 1}`}
                  className="grid h-11 w-11 shrink-0 cursor-pointer place-items-center rounded-[13px] bg-[#1b1147] text-white transition-colors hover:bg-[#2b1d66] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6d4aff]"
                >
                  {copied === i ? <Check size={18} /> : <Copy size={18} />}
                </button>
              </li>
            ))}
          </ul>
          <span role="status" className="sr-only">{copied !== null ? 'Question copied' : ''}</span>
        </div>
      </Reveal>
    </section>
  );
};
