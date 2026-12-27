import React, { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { AI_ENGINES } from '../data/servicesData';
import { submitToFormBold } from '../lib/formbold';
import { parseDomain } from '../lib/parseDomain';
import { validateEmail } from '../utils/clavionLogic';
import { ArrowTile, CONTAINER, FILL, PANEL, Reveal, TINT } from './services/shared';

const INCLUDED = [
  ['Real buyer questions', 'asked in five AI engines'],
  ['Competitor check', 'who gets named before you'],
  ['The actual answers', 'see what your buyers see'],
  ['Wrong facts', 'outdated details AI repeats about you'],
  ['A short list of fixes', 'in the order we would do them'],
];

const GENERIC_ERROR = 'We could not send that. Please try again, or email info@heydots.com.';

const Field: React.FC<{
  id: string;
  label: string;
  error?: string;
  inputProps: React.InputHTMLAttributes<HTMLInputElement>;
}> = ({ id, label, error, inputProps }) => (
  <div>
    <label htmlFor={id} className="mb-2 block text-[15px] text-[#14172b]">
      {label}
    </label>
    <input
      id={id}
      aria-invalid={Boolean(error)}
      aria-describedby={error ? `${id}-error` : undefined}
      className={`min-h-[54px] w-full rounded-[13px] border bg-white px-4 text-[16.5px] text-[#14172b] placeholder:text-[#6b7285] focus:outline-2 focus:outline-[#6d4aff] ${
        error ? 'border-[#be123c]' : 'border-[#a9aec0]'
      }`}
      {...inputProps}
    />
    {error && (
      <p id={`${id}-error`} className="mt-1.5 text-[14px] text-[#be123c]">
        {error}
      </p>
    )}
  </div>
);

export const VisibilityCheckForm: React.FC<{ source: string; initialDomain?: string }> = ({
  source,
  initialDomain,
}) => {
  const [domain, setDomain] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState<{ domain?: string; name?: string; email?: string }>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [sendError, setSendError] = useState<string | null>(null);

  // Filled in when the visitor starts from the short website form higher up the page.
  useEffect(() => {
    if (!initialDomain) return;
    setDomain(initialDomain);
    setErrors({});
    document.getElementById('visibility-check')?.scrollIntoView();
    document.getElementById('vc-name')?.focus({ preventScroll: true });
  }, [initialDomain]);

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const host = parseDomain(domain);
    const next = {
      domain: host ? undefined : 'Enter a website like yourcompany.com.',
      name: name.trim().length > 1 ? undefined : 'Enter your name.',
      email: validateEmail(email.trim()).valid ? undefined : 'Enter a valid work email.',
    };
    setErrors(next);
    setSendError(null);
    if (!host || next.name || next.email) {
      const firstBad = next.domain ? 'vc-domain' : next.name ? 'vc-name' : 'vc-email';
      document.getElementById(firstBad)?.focus();
      return;
    }
    setStatus('sending');
    try {
      const result = await submitToFormBold({
        name: name.trim(),
        email: email.trim(),
        company: host,
        plan: 'Free AI visibility check',
        source,
        message: `Free AI visibility check request for ${host}`,
      });
      if (!result.ok) throw new Error(result.error);
      setStatus('sent');
    } catch (err) {
      setStatus('idle');
      setSendError(err instanceof Error && err.message ? err.message : GENERIC_ERROR);
    }
  };

  return (
    <section
      id="visibility-check"
      aria-labelledby="visibility-check-heading"
      className={`${CONTAINER} scroll-mt-10 py-16 sm:py-20`}
    >
      <Reveal>
        <div
          className={`${PANEL} grid items-center gap-10 p-5 pt-8 sm:p-10 lg:grid-cols-2 lg:gap-16 lg:p-14`}
          style={{ background: TINT.violet }}
        >
        <div>
          <p className="mb-3 text-[15px] text-[#d5cdf5]">Free AI visibility check</p>
          <h2
            id="visibility-check-heading"
            className="text-clavion-gradient pb-1 font-medium leading-[1.12] tracking-[-0.03em]"
            style={{ fontSize: 'clamp(1.85rem, 3.6vw, 2.8rem)', textWrap: 'balance' }}
          >
            Will AI recommend you, or your competitors?
          </h2>
          <p className="mt-3 text-[16.5px] leading-[1.65] text-[#d0cbe4]">
            Send us your website. We ask {AI_ENGINES.slice(0, -1).join(', ')} and {AI_ENGINES[AI_ENGINES.length - 1]} the
            questions your buyers ask, then walk you through the answers on a call.
          </p>
          <ul className="mt-8 space-y-4">
            {INCLUDED.map(([title, note]) => (
              <li key={title} className="flex gap-4 text-[16.5px] leading-[1.5] text-[#d0cbe4]">
                <span aria-hidden="true" className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full" style={FILL.violet}>
                  <Check size={14} strokeWidth={3} />
                </span>
                <span>
                  <strong className="font-semibold text-white">{title}:</strong> {note}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {status === 'sent' ? (
          <div role="status" className="self-center rounded-[16px] border border-[#34d399]/40 bg-[#34d399]/10 p-7">
            <p className="text-[20px] font-medium text-white">Thanks, {name.trim()}. We have your request.</p>
            <p className="mt-2 text-[15px] leading-[1.6] text-[#d5dce6]">
              We will run the check by hand and write to {email.trim()} to arrange a time to go through it.
            </p>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="flex flex-col gap-5 rounded-[26px] bg-[#f7f7fb] p-5 sm:p-9">
            <Field
              id="vc-domain"
              label="Website"
              error={errors.domain}
              inputProps={{
                name: 'domain',
                value: domain,
                onChange: (e) => setDomain(e.target.value),
                placeholder: 'yourcompany.com',
                autoComplete: 'url',
                inputMode: 'url',
                required: true,
              }}
            />
            <Field
              id="vc-name"
              label="Your name"
              error={errors.name}
              inputProps={{
                name: 'name',
                value: name,
                onChange: (e) => setName(e.target.value),
                autoComplete: 'name',
                required: true,
              }}
            />
            <Field
              id="vc-email"
              label="Work email"
              error={errors.email}
              inputProps={{
                name: 'email',
                type: 'email',
                value: email,
                onChange: (e) => setEmail(e.target.value),
                placeholder: 'you@yourcompany.com',
                autoComplete: 'email',
                required: true,
              }}
            />
            {sendError && (
              <p role="alert" className="text-[14.5px] text-[#be123c]">
                {sendError}
              </p>
            )}
            <button type="submit" disabled={status === 'sending'} className="flex min-h-[56px] w-full cursor-pointer items-center justify-between rounded-[13px] bg-[#1b1147] pl-6 pr-6 text-[16.5px] font-semibold text-white transition-colors hover:bg-[#2b1d66] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6d4aff] disabled:opacity-60">
              {status === 'sending' ? 'Sending…' : 'Get my free check'}
              <ArrowTile />
            </button>
            <p className="text-[14px] text-[#4c5268]">Checked by a person. No automatic score, no ranking promises.</p>
          </form>
        )}
        </div>
      </Reveal>
    </section>
  );
};
