import React, { useId, useState } from 'react';
import { Check } from 'lucide-react';
import { FORMBOLD_ENDPOINT, submitToFormBold } from '../lib/formbold';
import { track } from '../lib/track';
import { validateContactForm } from '../utils/clavionLogic';

const EMPTY = { name: '', email: '', company: '', howFound: '', monthlyBudget: '', message: '' };

const HOW_FOUND_OPTIONS = [
  'Google',
  'ChatGPT or another AI tool',
  'LinkedIn',
  'Referral',
  'Other',
];

const BUDGET_OPTIONS = [
  'Under $3k',
  '$3k to $5k',
  '$5k to $10k',
  '$10k+',
];

/** One form for the contact page, the dialog and tool results. Nothing is stored in the browser. */
export const ContactForm: React.FC<{
  topic: string;
  source: string;
  messageHint?: string;
  /** Added under the visitor's own words, such as a tool result. */
  details?: string;
  onDone?: () => void;
}> = ({ topic, source, messageHint = 'What do you sell, and what is not working yet?', details, onDone }) => {
  const id = useId();
  const [v, setV] = useState(EMPTY);
  const [state, setState] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [error, setError] = useState('');
  const set =
    (k: keyof typeof EMPTY) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setV((o) => ({ ...o, [k]: e.target.value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const check = validateContactForm({ ...v, plan: topic });
    if (!check.valid) {
      setError(check.error ?? 'Please fill in your name, email and message.');
      return;
    }
    setError('');
    setState('sending');
    const metaLines = [
      v.howFound ? `How did you find us: ${v.howFound}` : '',
      v.monthlyBudget ? `Monthly budget: ${v.monthlyBudget}` : '',
    ].filter(Boolean);
    const fullMessage = [
      v.message,
      metaLines.length ? metaLines.join('\n') : '',
      details ? `---\n${details}` : '',
    ]
      .filter(Boolean)
      .join('\n\n');
    try {
      const r = await submitToFormBold({
        ...v,
        plan: topic,
        howFound: v.howFound,
        monthlyBudget: v.monthlyBudget,
        message: fullMessage,
        source,
      });
      if (r.ok) {
        setState('sent');
        track('contact-sent', { source });
        return;
      }
      setError(r.error ?? 'That did not send. Please try again.');
    } catch {
      setError('No connection. Please try again, or write to info@heydots.com.');
    }
    setState('idle');
  };

  if (state === 'sent')
    return (
      <div role="status" className="rounded-card bg-[#e4deff] p-7 text-[#1b1147]">
        <span className="grid h-12 w-12 place-items-center rounded-control bg-[#1b1147] text-white">
          <Check size={22} aria-hidden="true" />
        </span>
        <p className="mt-5 text-[23px] font-medium tracking-[-0.025em]">Got it, {v.name.trim().split(' ')[0]}.</p>
        <p className="mt-1.5 text-[16.5px] leading-[1.55]">A founder will write to {v.email.trim()} within one business day.</p>
        {onDone && (
          <button type="button" onClick={onDone} className="mt-5 min-h-[48px] cursor-pointer rounded-control bg-[#1b1147] px-6 text-[16px] font-semibold text-white">
            Close
          </button>
        )}
      </div>
    );

  const label = 'mb-1.5 block text-[15.5px] font-medium';
  return (
    <form action={FORMBOLD_ENDPOINT} method="POST" onSubmit={submit} noValidate className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-n`} className={label}>Your name</label>
          <input id={`${id}-n`} name="name" autoComplete="name" value={v.name} onChange={set('name')} className="field" />
        </div>
        <div>
          <label htmlFor={`${id}-e`} className={label}>Work email</label>
          <input id={`${id}-e`} name="email" type="email" autoComplete="email" value={v.email} onChange={set('email')} className="field" />
        </div>
      </div>
      <div>
        <label htmlFor={`${id}-c`} className={label}>Website <span className="font-normal text-[#525b80]">(optional)</span></label>
        <input id={`${id}-c`} name="company" autoComplete="url" value={v.company} onChange={set('company')} placeholder="yourcompany.com" className="field" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-f`} className={label}>How did you find us?</label>
          <select id={`${id}-f`} name="howFound" value={v.howFound} onChange={set('howFound')} className="field">
            <option value="">Select an option</option>
            {HOW_FOUND_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor={`${id}-b`} className={label}>Monthly budget</label>
          <select id={`${id}-b`} name="monthlyBudget" value={v.monthlyBudget} onChange={set('monthlyBudget')} className="field">
            <option value="">Select a range</option>
            {BUDGET_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
        </div>
      </div>
      <div>
        <label htmlFor={`${id}-m`} className={label}>Your message</label>
        <textarea id={`${id}-m`} name="message" value={v.message} onChange={set('message')} placeholder={messageHint} className="field" />
      </div>
      <input type="hidden" name="plan" value={topic} />
      <p role="alert" className="text-[15.5px] font-medium text-[#b3123a] empty:hidden">{error}</p>
      <button type="submit" disabled={state === 'sending'} className="min-h-[56px] w-full cursor-pointer rounded-control bg-[#2a14b8] px-6 text-[17px] font-semibold text-white transition-colors hover:bg-[#1b0b8c] disabled:cursor-wait disabled:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6d4aff]">
        {state === 'sending' ? 'Sending…' : 'Send message'}
      </button>
      <p className="text-[14.5px] leading-[1.5] text-[#525b80]">
        We use your details only to answer you. See our <a href="/privacy" className="underline underline-offset-2">privacy policy</a>.
      </p>
    </form>
  );
};
