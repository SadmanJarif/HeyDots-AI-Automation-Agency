import React, { useMemo, useState } from 'react';
import { ArrowUpRight, CalendarDays, Check, Mail } from 'lucide-react';
import { GlobeWireframe } from '@/components/ui/contact-with-globe';
import sadman from '../assets/sadman-small.jpg';
import hasin from '../assets/hasin-small.jpg';
import { validateContactForm } from '../utils/clavionLogic';
import { INTRO_CALL_URL } from '../lib/introCall';
import { submitToFormBold } from '../lib/formbold';
import { usePageMeta } from '../lib/usePageMeta';
import { PageHero } from './PageHero';
import { ArrowTile, CONTAINER, FILL, FaqList, GLOW, PANEL, Reveal, SectionHead, TINT, breadcrumbSchema, type Navigate } from './services/shared';

const TOPICS = ['AI visibility', 'SEO and content', 'Google Business Profile', 'AI agents', 'Paid ads', 'Something else'];

const AFTER = [
  { title: 'We read it', body: 'A founder reads every message, not a bot.' },
  { title: 'We reply within one business day', body: 'With an answer, or with the few questions we need to ask.' },
  { title: 'We talk, if it makes sense', body: 'If we are not the right fit, we will say so.' },
];

const FAQS = [
  { question: 'Do I need to prepare anything for the call?', answer: 'No. It helps to know who your best customers are and which competitors come up most, but we can work that out together.' },
  { question: 'Will you sign an NDA?', answer: 'Yes. Tell us in your message and we will send one, or sign yours, before you share details.' },
  { question: 'Do you work with companies in other countries?', answer: 'Yes. We work remotely and agree call times that suit your time zone.' },
];

const INPUT =
  'w-full rounded-[14px] border border-[#a9aec0] bg-white px-4 text-[17px] text-[#14172b] placeholder:text-[#6b7285] focus:outline-2 focus:outline-[#5b3df5]';

const Label: React.FC<{ htmlFor: string; children: React.ReactNode }> = ({ htmlFor, children }) => (
  <label htmlFor={htmlFor} className="mb-2 block text-[15.5px] font-medium">
    {children}
  </label>
);

export const ContactPage: React.FC<{ onNavigate: Navigate }> = ({ onNavigate }) => {
  const [topic, setTopic] = useState(TOPICS[0]);
  const [values, setValues] = useState({ name: '', email: '', company: '', message: '' });
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');
  const set = (k: keyof typeof values) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setValues((v) => ({ ...v, [k]: e.target.value }));

  const jsonLd = useMemo(
    () => [breadcrumbSchema([{ label: 'Home', path: '/' }, { label: 'Contact', path: '/contact' }])],
    []
  );
  usePageMeta({
    title: 'Contact HeyDots: Talk to the Founders',
    description: 'Ask about AI visibility, SEO, content, ads or AI agents. Write to HeyDots or book a 30-minute call. We reply within one business day.',
    canonicalPath: '/contact',
    jsonLd,
  });

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const payload = {
      name: values.name.trim(),
      email: values.email.trim(),
      company: values.company.trim(),
      message: values.message.trim(),
    };
    const check = validateContactForm(payload);
    if (!check.valid) {
      setError(check.error || 'Please check your details and try again.');
      return;
    }
    setError(null);
    setStatus('sending');
    try {
      const result = await submitToFormBold({ ...payload, plan: topic, source: 'Contact Page' });
      if (!result.ok) {
        setError(result.error || 'We could not send that. Please try again, or email info@heydots.com.');
        setStatus('idle');
        return;
      }
      setStatus('sent');
    } catch {
      setError('We could not send that. Please try again, or email info@heydots.com.');
      setStatus('idle');
    }
  };

  const form =
    status === 'sent' ? (
      <div role="status" className="flex h-full flex-col justify-center">
        <span aria-hidden="true" className="grid h-16 w-16 place-items-center rounded-full" style={FILL.violet}>
          <Check size={30} strokeWidth={2.6} />
        </span>
        <h2 className="mt-7 text-[32px] font-medium leading-[1.12] tracking-[-0.035em] sm:text-[42px]">Thanks, {values.name.trim()}.</h2>
        <p className="mt-3 max-w-[440px] text-[17px] leading-[1.6] text-[#3f4560]">
          We have your message and will write to {values.email.trim()} within one business day.
        </p>
        <button
          type="button"
          onClick={() => {
            setValues((v) => ({ ...v, message: '' }));
            setStatus('idle');
          }}
          className="mt-8 min-h-[50px] w-fit cursor-pointer rounded-[13px] border border-[#1b1147] px-6 text-[16px] font-medium"
        >
          Send another message
        </button>
      </div>
    ) : (
      <form onSubmit={submit} noValidate>
        <h2 className="text-[28px] font-medium leading-[1.12] tracking-[-0.035em] sm:text-[36px]">Write to us</h2>
        <fieldset className="mt-7">
          <legend className="mb-3 text-[15.5px] font-medium">What is it about?</legend>
          <div className="flex flex-wrap gap-2">
            {TOPICS.map((t) => (
              <label
                key={t}
                className={`inline-flex min-h-[44px] cursor-pointer items-center rounded-full border px-4 text-[15.5px] transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[#5b3df5] ${
                  topic === t ? 'border-[#1b1147] bg-[#1b1147] text-white' : 'border-[#a9aec0] bg-white hover:border-[#1b1147]'
                }`}
              >
                <input type="radio" name="topic" value={t} checked={topic === t} onChange={() => setTopic(t)} className="sr-only" />
                {t}
              </label>
            ))}
          </div>
        </fieldset>
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <div>
            <Label htmlFor="c-name">Your name</Label>
            <input id="c-name" name="name" required autoComplete="name" value={values.name} onChange={set('name')} className={`${INPUT} min-h-[54px]`} />
          </div>
          <div>
            <Label htmlFor="c-email">Work email</Label>
            <input id="c-email" name="email" type="email" required autoComplete="email" value={values.email} onChange={set('email')} className={`${INPUT} min-h-[54px]`} />
          </div>
          <div className="sm:col-span-2">
            <Label htmlFor="c-company">Company or website (optional)</Label>
            <input id="c-company" name="company" autoComplete="organization" value={values.company} onChange={set('company')} className={`${INPUT} min-h-[54px]`} />
          </div>
          <div className="sm:col-span-2">
            <Label htmlFor="c-message">How can we help?</Label>
            <textarea
              id="c-message"
              name="message"
              required
              rows={5}
              value={values.message}
              onChange={set('message')}
              placeholder="What you sell, who buys it, and what is not working"
              className={`${INPUT} resize-y py-3.5 leading-[1.5]`}
            />
          </div>
        </div>
        {error && (
          <p role="alert" className="mt-5 rounded-[13px] bg-[#ffe4e9] px-4 py-3 text-[15.5px] text-[#9f1239]">
            {error}
          </p>
        )}
        <button
          type="submit"
          disabled={status === 'sending'}
          className="mt-6 flex min-h-[58px] w-full cursor-pointer items-center justify-between rounded-[15px] bg-[#1b1147] px-6 text-[17px] font-semibold text-white transition-colors hover:bg-[#2b1d66] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5b3df5] disabled:opacity-60"
        >
          {status === 'sending' ? 'Sending…' : 'Send message'} <ArrowTile />
        </button>
      </form>
    );

  return (
    <>
      <PageHero
        onNavigate={onNavigate}
        trail={[{ label: 'Home', to: '/' }, { label: 'Contact' }]}
        lines={['Tell us what', 'you are stuck on.']}
        body="Write a few lines or book a call. You will talk to a founder, and hear back within one business day."
        seed={60221}
        visual={
          <div className="grid gap-4 sm:gap-5 lg:grid-cols-[1.45fr_1fr]">
            <div className={`${PANEL} bg-[#f7f7fd] p-6 text-[#14172b] sm:p-12`}>{form}</div>
            <div className="grid gap-4 sm:gap-5">
              <a
                href={INTRO_CALL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={`${PANEL} group flex flex-col border border-[#a78bfa]/60 p-7 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:p-9`}
                style={{ background: GLOW.violet }}
              >
                <span className="flex items-start justify-between">
                  <span className="flex">
                    <img src={sadman} alt="Sadman Jarif" className="h-[74px] w-[74px] rounded-full border-[3px] border-[#f7f7fd] object-cover object-top" />
                    <img src={hasin} alt="Hasin Chowdhury" className="-ml-4 h-[74px] w-[74px] rounded-full border-[3px] border-[#f7f7fd] object-cover object-center" />
                  </span>
                  <ArrowUpRight size={26} aria-hidden="true" className="text-white transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                </span>
                <span className="mt-8 text-[28px] font-medium leading-[1.12] tracking-[-0.035em] text-white">Book 30 minutes</span>
                <span className="mt-2 text-[16.5px] leading-[1.55] text-white">The fastest way to an answer. Pick a time that suits you.</span>
                <span className="mt-7 flex items-center gap-2.5 text-[16px] font-medium text-white">
                  <CalendarDays size={19} aria-hidden="true" /> See open times
                </span>
              </a>
              <a
                href="mailto:info@heydots.com"
                className={`${PANEL} relative flex min-h-[260px] flex-col justify-end overflow-hidden border border-white/12 p-7 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:p-9`}
                style={{ background: TINT.slate }}
              >
                <span aria-hidden="true" className="absolute -right-20 -top-24 h-[320px] w-[320px] opacity-80">
                  <GlobeWireframe
                    className="h-full w-full text-violet-300"
                    variant="wireframe"
                    autoRotate
                    autoRotateSpeed={0.45}
                    strokeWidth={0.8}
                    strokeColor="#a9bdff"
                    graticuleColor="#8b7bff"
                    graticuleOpacity={0.28}
                    sphereOutlineColor="#a9bdff"
                    sphereOutlineWidth={1.25}
                    showGraticule
                  />
                </span>
                <span className="relative flex items-center gap-2.5 text-[16px] text-[#bac2d0]">
                  <Mail size={18} aria-hidden="true" /> Or send an email
                </span>
                <span className="relative mt-1.5 text-[23px] font-medium tracking-[-0.03em] text-white sm:text-[26px]">info@heydots.com</span>
              </a>
            </div>
          </div>
        }
      />

      <section className={`${CONTAINER} py-16 sm:py-24`}>
        <SectionHead title="What happens after you write" />
        <ol className="mt-10 grid gap-x-10 md:grid-cols-3">
          {AFTER.map((a, i) => (
            <li key={a.title} className="border-t border-white/20 py-7">
              <span aria-hidden="true" className="text-[54px] font-medium leading-none tracking-[-0.06em] text-[#c4b5fd]">
                {i + 1}
              </span>
              <h3 className="mt-6 text-[22px] font-medium leading-[1.2] tracking-[-0.03em] text-white">{a.title}</h3>
              <p className="mt-2 text-[16.5px] leading-[1.6] text-[#bac2d0]">{a.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={`${CONTAINER} grid gap-10 pb-10 lg:grid-cols-[1fr_1.7fr] lg:gap-16`}>
        <SectionHead title="Before you ask" />
        <Reveal>
          <FaqList items={FAQS} />
        </Reveal>
      </section>
    </>
  );
};
