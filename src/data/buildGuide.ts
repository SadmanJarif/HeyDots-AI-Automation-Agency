import type { BlogCategory, BlogPost, BlogSection } from './blogTypes';

/** The facts each topic guide is written from. */
export interface GuideSpec {
  id: string;
  slug: string;
  category: BlogCategory;
  date: string;
  isoDate: string;
  title: string;
  targetKeyword: string;
  secondaryKeywords: string[];
  excerpt: string;
  image: string;
  accent: BlogPost['accent'];
  authorName: string;
  authorRole: string;
  problemStatement: string;
  coreFrameworkName: string;
  frameworkSteps: string[];
  architectureSummary: string;
  tableTitle: string;
  tableHeaders: string[];
  tableRows: string[][];
  usAngle: string;
  faqPairs: { q: string; a: string }[];
}

type S = Omit<BlogSection, 'id'>;

/** Removes hype and self-ranking from older copy, and keeps the facts. */
export const plain = (t: string) =>
  t
    .replace(/\s*[—–]\s*(?=[A-Za-z])/g, ', ')
    .replace(/\b(?:the )?best AI (?:automation )?agency in 2027\b/gi, (m) => (/^the/i.test(m) ? 'a specialist AI agency' : 'specialist AI agency'))
    .replace(/\ba a specialist/g, 'a specialist')
    .replace(/like HeyDots, HeyDots/g, 'HeyDots')
    .replace(/\bdata-backed\b/gi, 'practical')
    .replace(/\s{2,}/g, ' ')
    .trim();

const sentences = (t: string, n: number) => plain(t).split(/(?<=[.!?])\s+/).slice(0, n).join(' ');

const PRACTICE: Record<string, S[]> = {
  'AI Agents': [
    { heading: 'Test it before customers do', paragraphs: ['Collect fifty real cases, including the awkward ones. Write down what a good answer looks like for each, then run the agent against them every time you change something. If you skip this step, your customers will do the testing for you.'], bullets: ['Ten ordinary requests', 'Ten that are missing a detail', 'Ten it should refuse or pass on', 'Ten written badly or in a hurry', 'Ten from your most difficult customers'] },
    { heading: 'Decide what it may never do', paragraphs: ['Limits work best when they are built into the system, not written as a polite request in a prompt. If an agent must not give refunds above a certain amount, the refund tool should refuse, whatever the model says.', 'Write the limits on one page and have the person who owns the process sign it.'] },
    { heading: 'Plan the handover to a person', paragraphs: ['Good handovers include the whole conversation, what the agent already tried and why it stopped. Without that, the customer has to start again, and the time you saved is lost.'], callout: { label: 'A useful habit', text: 'Read ten conversations every Friday. You will find the next improvement faster than any dashboard can show you.' } },
    { heading: 'What it costs to run', paragraphs: ['Running costs depend on how often it is used, how long the conversations are and which model you choose. Ask for an estimate at your real volume, and set a monthly limit in the provider’s settings before launch.'] },
  ],
  'Workflow Automation': [
    { heading: 'Clean the data first', paragraphs: ['Automation makes bad data travel faster. Before you connect anything, agree what each field means, merge duplicates and decide which system is right when two disagree.'], bullets: ['Pick one source of truth for each field', 'Agree the names of your stages', 'Remove fields nobody uses', 'Fix the form that creates the mess'] },
    { heading: 'Expect every connection to fail', paragraphs: ['Services go down, passwords expire and formats change. A good workflow tries again, does not create duplicates when it does, and tells a named person if it still cannot finish.', 'Ask one question about every step: what happens if this fails at two in the morning?'] },
    { heading: 'Keep a person where it counts', paragraphs: ['Let the system prepare payments, contracts and messages to unhappy customers. Let a person press the button. Remove that approval only after months of it never being needed.'], callout: { label: 'Start small', text: 'Automate one handoff from start to finish. Half-automated processes are harder to run than manual ones.' } },
    { heading: 'Write it down', paragraphs: ['For every workflow, note what starts it, what it changes, who owns it and how to switch it off. One page is enough. The person who built it will not always be there.'] },
  ],
  'AI Search & GEO': [
    { heading: 'Check your own pages today', paragraphs: ['Open your most important page and read only the first two sentences. Do they say what you offer and for whom? If a stranger could not tell, an engine will struggle as well.'], bullets: ['Turn JavaScript off and see what is left', 'Look for prices, sizes and dates', 'Compare your wording with your profiles', 'Check that crawlers are allowed'] },
    { heading: 'Measure the same thing every month', paragraphs: ['Keep a fixed list of buyer questions. Ask them in the same engines, note who is named and save the sources. The trend matters more than any single answer, because answers vary by day and by person.'] },
    { heading: 'What not to spend time on', paragraphs: ['Skip hidden text, mass-produced articles and paid “AI mentions”. They do not make your business easier to understand, and some of them can harm your standing in search.'], callout: { label: 'No promises', text: 'Nobody outside these companies controls what an AI engine says. Be careful with anyone who guarantees a place in an answer.' } },
    { heading: 'Earn agreement from others', paragraphs: ['Engines compare what you say with what others say about you. Correct old listings, keep your profiles current and ask partners to describe you accurately. It is slow work, and it is also hard for a competitor to copy.'] },
  ],
  'Industry Playbooks': [
    { heading: 'Choose the first job carefully', paragraphs: ['The best place to start is a task that happens every day, follows clear rules and annoys your team. It should also be easy to check, so you can see within a week whether it works.'], bullets: ['Answering the same five questions', 'Collecting missing documents', 'Booking and moving appointments', 'Writing the first draft of a routine message'] },
    { heading: 'Respect the rules of your field', paragraphs: ['Health, legal, financial and property work all come with duties about privacy and advice. Involve the person responsible for compliance before you build, not after. Keep sensitive details out of any tool that does not need them.', 'This guide is general information. Check the rules that apply where you work.'] },
    { heading: 'Tell customers what they are talking to', paragraphs: ['Say clearly when an assistant answers, and make it easy to reach a person. People accept help from software when it is honest and useful. They lose trust when they feel tricked.'], callout: { label: 'Ask the front desk', text: 'The people who answer the phone know which questions repeat. Interview them before you interview a vendor.' } },
    { heading: 'Measure what your customers feel', paragraphs: ['Track how long people wait, how often they have to repeat themselves and how many give up. Those three numbers show the value sooner than a yearly cost calculation.'] },
  ],
  'ROI & Strategy': [
    { heading: 'Use your own numbers', paragraphs: ['Averages from reports rarely fit your company. Measure one task for one week: how often it happens, how long it takes and what a mistake costs. That is enough for an honest first estimate.'], bullets: ['Hours a week × hourly cost', 'Mistakes a month × cost of each', 'Leads lost to waiting × their value', 'Minus the build, the running cost and your team’s time'] },
    { heading: 'Count the costs people forget', paragraphs: ['Include the time your own team spends on questions, testing and approval. Include maintenance too, because tools and rules change. A project that only pays off without those costs does not pay off.'] },
    { heading: 'Decide in advance when to stop', paragraphs: ['Set a date and a result before you begin. If you have not reached it, change the approach or end the project. Agreeing this early keeps a weak idea from turning into a long one.'], callout: { label: 'Small first', text: 'One finished automation teaches you more than a strategy document for ten.' } },
    { heading: 'Keep what you build', paragraphs: ['Make sure the code, the prompts, the accounts and the documentation belong to you. Ask for this in writing before you start, with any partner.'] },
  ],
  'SaaS Development': [
    { heading: 'Build the smallest version that someone pays for', paragraphs: ['Choose one kind of user and one job they need done every week. Leave settings, roles and extra integrations for later. You will learn more from ten people who pay than from a hundred who signed up out of curiosity.'], bullets: ['One user, one painful job', 'One way to pay', 'One place to ask for help', 'A clear way to export data'] },
    { heading: 'Separate customers from day one', paragraphs: ['It is much easier to design data separation at the start than to add it later. Every query should know which customer it belongs to, and your tests should try to break that rule.'] },
    { heading: 'Watch the cost of every AI call', paragraphs: ['Record the cost of each AI request next to the customer who made it. Without that, one heavy user can quietly turn a good price into a loss. Set limits and tell users when they are close.'], callout: { label: 'Before you add AI', text: 'Ask whether a plain rule would do the job. It will be faster, cheaper and easier to explain.' } },
    { heading: 'Own your repository', paragraphs: ['Work in your own code repository and your own cloud accounts, even if someone else does the building. It keeps you free to change partners.'] },
  ],
};

const TOOL_SERVICE: Record<string, { label: string; to: string }> = {
  'AI Agents': { label: 'See our AI agents service', to: '/services/ai-agents-automation' },
  'Workflow Automation': { label: 'See CRM and workflow automation', to: '/services/ai-agents-automation/crm-workflow-automation' },
  'AI Search & GEO': { label: 'See our AEO/GEO service', to: '/services/aeo-geo' },
  'Industry Playbooks': { label: 'See chat and voice agents', to: '/services/ai-agents-automation/ai-chat-voice-agents' },
  'ROI & Strategy': { label: 'See prices and plans', to: '/pricing' },
  'SaaS Development': { label: 'See our AI agents service', to: '/services/ai-agents-automation' },
};

const hash = (t: string) => [...t].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
const toId = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const minutes = (parts: string[]) => `${Math.max(3, Math.round(parts.join(' ').split(/\s+/).length / 210))} min read`;

export function buildGuide(spec: GuideSpec): BlogPost {
  const pool = PRACTICE[spec.category] ?? PRACTICE['ROI & Strategy'];
  const at = hash(spec.slug) % pool.length;
  // Three of the four practical sections, starting at a different one for each guide.
  const practice = [0, 1, 2].map((k) => pool[(at + k) % pool.length]);
  const steps = spec.frameworkSteps.map(plain);
  const topic = plain(spec.title.split(/[:?]/)[0]);
  const raw: S[] = [
    { heading: 'The problem', paragraphs: [plain(spec.problemStatement), sentences(spec.usAngle, 2)] },
    { heading: 'An approach that works', paragraphs: [plain(spec.architectureSummary), 'Take the steps in this order. Each one makes the next easier to check.'], bullets: steps },
    ...practice,
    { heading: 'What to do this week', paragraphs: ['You do not need a project to begin. Pick one of these and finish it by Friday.'], bullets: [`Write down where ${spec.targetKeyword.replace(/^(best|top) /i, '')} would help you most`, `Ask the person who does that work today what goes wrong`, `Try the first step above on one real case: ${steps[0].charAt(0).toLowerCase() + steps[0].slice(1)}`, 'Decide what result would make a bigger step worth it'] },
  ];
  const sections = raw.map((x) => ({ ...x, id: toId(x.heading) }));
  const faqs = spec.faqPairs.map((f) => ({ question: plain(f.q), answer: plain(f.a) }));

  return {
    id: spec.id,
    slug: spec.slug,
    category: spec.category,
    date: spec.date,
    isoDate: spec.isoDate,
    title: plain(spec.title),
    metaTitle: `${topic.length <= 55 ? topic : plain(spec.title)} | HeyDots`,
    metaDescription: plain(spec.excerpt),
    targetKeyword: spec.targetKeyword,
    secondaryKeywords: spec.secondaryKeywords.filter((k) => !/best ai agency/i.test(k)),
    author: { name: spec.authorName, role: spec.authorRole },
    image: `/assets/social/${spec.slug}.jpg`,
    accent: spec.accent,
    heroStat: '',
    excerpt: plain(spec.excerpt),
    readTime: minutes([...sections.flatMap((x) => [...x.paragraphs, ...(x.bullets ?? []), x.callout?.text ?? '']), ...faqs.map((f) => f.answer), ...spec.tableRows.flat()]),
    keyTakeaways: [sentences(spec.problemStatement, 1), ...steps.slice(0, 3)],
    sections,
    comparisonTable: { title: plain(spec.tableTitle), subtitle: '', headers: spec.tableHeaders.map(plain), rows: spec.tableRows.map((r) => r.map(plain)) },
    faqs,
    service: TOOL_SERVICE[spec.category],
    body: sections.flatMap((x) => x.paragraphs),
  };
}

export interface CitySpec {
  id: string;
  slug: string;
  city: string;
  state: string;
  date: string;
  isoDate: string;
  coreIndustries: string[];
  primaryPainPoint: string;
  flagshipUseCase: string;
  complianceFocus: string;
  stackHighlight: string;
  image: string;
  accent: BlogPost['accent'];
}

/** A buyer's guide for one city. It explains how to choose, and does not rank us or anyone else. */
export function buildCityGuide(spec: CitySpec): BlogPost {
  const national = spec.city === 'United States' || spec.city === 'US Mid-Market';
  const mid = spec.city === 'US Mid-Market';
  const place = mid ? 'for a mid-size US company' : national ? 'in the United States' : `in ${spec.city}`;
  const fields = spec.coreIndustries.join(', ').replace(/, ([^,]*)$/, ' and $1');
  const title = `How to choose an AI agency ${place}`;
  const raw: S[] = [
    { heading: 'Start with the job, not the agency', paragraphs: [`Companies ${place} often come to AI for the same reason: ${plain(spec.primaryPainPoint)}. Write that down as one sentence before you talk to anyone. An agency that asks about it first is a good sign. One that starts with a demo of its product is not.`, `The fields we hear about most here are ${fields}.`] },
    { heading: 'A sensible first project', paragraphs: [`One example that suits many teams ${place}: ${plain(spec.flagshipUseCase)}. It is specific, it happens often and the result is easy to check.`, 'Ask each agency how it would build that one project. Their answers are much easier to compare than their websites.'] },
    { heading: 'Does the agency need to be local?', paragraphs: ['For most software work, no. Meetings, testing and support all happen online. Location matters if you need people on site, if your contracts require it or if you simply work better face to face.', 'HeyDots works remotely. If you need someone in your office every week, choose a local team.'], callout: { label: 'What matters more', text: 'Overlapping work hours, one named person who answers, and code you own.' } },
    { heading: 'Ask about rules and data', paragraphs: [`Bring your compliance person to the second call. Topics to cover: ${plain(spec.complianceFocus)}. Ask where data is stored, who can see it and whether it is ever used to train a model.`] },
    { heading: 'Seven questions for the first call', paragraphs: ['Ask every agency the same questions and write the answers side by side.'], bullets: ['Which part of this would you not automate?', 'Can I speak with someone you built a similar system for?', 'Who owns the code, prompts and accounts?', 'What does it cost to run each month at our volume?', 'What happens when it does not know the answer?', 'Who fixes it, and how quickly?', 'What do you need from our team, in hours?'] },
    { heading: 'Signs to walk away', paragraphs: ['Some answers save you a second meeting.'], bullets: ['A guaranteed return before they have seen your numbers', 'No written scope or price', 'A system you cannot take with you', 'No plan for testing with real cases', 'A “best agency” award they gave themselves'] },
  ];
  const sections = raw.map((x) => ({ ...x, id: toId(x.heading) }));
  const excerpt = `How to compare AI agencies ${place}: a first project worth paying for, seven questions to ask and the signs to walk away.`;
  return {
    id: spec.id,
    slug: spec.slug,
    category: 'US AI Agencies 2027',
    date: spec.date,
    isoDate: spec.isoDate,
    title,
    metaTitle: `${title} | HeyDots`,
    metaDescription: excerpt,
    targetKeyword: `AI agency ${national ? 'United States' : spec.city}`,
    secondaryKeywords: [`AI automation agency ${national ? 'US' : spec.city}`, 'how to choose an AI agency'],
    author: { name: 'HeyDots', role: 'AI search and automation' },
    image: `/assets/social/${spec.slug}.jpg`,
    accent: spec.accent,
    heroStat: '',
    excerpt,
    readTime: minutes(sections.flatMap((x) => [...x.paragraphs, ...(x.bullets ?? [])])),
    keyTakeaways: ['Describe the job in one sentence before you talk to anyone.', 'Compare how each agency would build the same first project.', 'Own the code, the prompts and the accounts.', 'Be careful with guaranteed returns and self-made rankings.'],
    sections,
    comparisonTable: { title: 'Agency, freelancer or your own hire?', subtitle: '', headers: ['Option', 'Good when', 'Watch out for'], rows: [['Specialist agency', 'You need several skills and a date', 'Unclear ownership and long contracts'], ['Freelancer', 'The job is small and well defined', 'Nobody to cover when they are away'], ['Your own hire', 'You will build many systems for years', 'Months of hiring before the first result']] },
    faqs: [
      { question: `Is HeyDots based ${place}?`, answer: 'HeyDots is a remote company and works with clients in different countries. We agree call times that suit your time zone.' },
      { question: 'What does a first AI project cost?', answer: 'It depends on scope. Our own agent builds start at $3,000 one time, with the price agreed before we start.' },
      { question: 'How long does a first build take?', answer: 'A focused agent usually takes two to four weeks with us. Work that touches several systems takes longer.' },
    ],
    service: { label: 'See our AI agents service', to: '/services/ai-agents-automation' },
    body: sections.flatMap((x) => x.paragraphs),
  };
}
