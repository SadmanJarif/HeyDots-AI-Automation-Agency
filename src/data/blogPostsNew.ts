import type { BlogCategory, BlogPost, BlogSection } from './blogTypes';

interface Guide {
  slug: string;
  category: BlogCategory;
  title: string;
  cover: string;
  description: string;
  keyword: string;
  related: string[];
  takeaways: string[];
  figure: { title: string; steps: { title: string; body: string }[] };
  sections: Omit<BlogSection, 'id'>[];
  table?: { title: string; headers: string[]; rows: string[][] };
  faqs: { question: string; answer: string }[];
  next: string[];
  service: { label: string; to: string };
}

const GUIDES: Guide[] = [
  {
    slug: 'how-much-does-aeo-cost',
    category: 'AI Search & GEO',
    title: 'How much does AEO cost? Prices, plans and what you should get',
    cover: 'What does AEO cost?',
    description: 'What drives the price of answer engine optimization, what each budget buys, and the questions that expose a weak offer. With our own prices.',
    keyword: 'how much does AEO cost',
    related: ['AEO pricing', 'GEO agency cost', 'answer engine optimization price'],
    takeaways: ['You are paying for finished pages, facts and mentions, not for a dashboard.', 'Tracking alone is cheap. Changing the answers is where the work is.', 'Ask what is published each month, in numbers.', 'Our own plans run from $5,000 to $9,500 a month, listed on our pricing page.'],
    figure: { title: 'Where the money goes', steps: [{ title: 'Checking', body: 'Asking the questions and tracing the sources' }, { title: 'Writing', body: 'Pages that answer clearly, checked by an expert' }, { title: 'Technical', body: 'Access, structure and schema' }, { title: 'Mentions', body: 'Being described well on other sites' }] },
    sections: [
      { heading: 'The short answer', paragraphs: ['AEO is priced in three ways: a one-time audit, a monthly plan or a software subscription. They solve different problems, so comparing them by price alone does not help.', 'An audit tells you where you stand. Software keeps watching. A monthly plan does the work that changes the answer. Many companies buy the second and expect the third.'] },
      { heading: 'What moves the price', paragraphs: ['Five things make one project cost more than another.'], bullets: ['How many buyer questions you want to cover', 'How many pages need writing, and how expert the topic is', 'How crowded your category is', 'Whether anyone else already describes you well', 'How quickly your team can approve work'] },
      { heading: 'What we charge, as a reference', paragraphs: ['We publish our prices, so here they are. AEO/GEO Growth is $5,000 a month for 6 finished pages and 25 tracked questions. Scale is $7,500 for 9 pages and 45 questions, with digital PR and AI agent builds. Dominate is $9,500 for 12 pages and 75 questions, with weekly strategy calls.', 'Each has a 90-day first term, then runs month to month. That is not the cheapest way to start. If you have someone who writes well and can edit your website, begin with our free guides and tools instead.'], callout: { label: 'When not to pay anyone', text: 'If people do not buy yet when they do find you, fix the offer first. AI visibility sends you more of the same conversations.' } },
      { heading: 'Five questions that expose a weak offer', paragraphs: ['Ask these before you sign with anyone, including us.'], bullets: ['How many pages will be live after 90 days?', 'Who writes them, and who checks the facts?', 'Can I see the exact questions and answers you track?', 'What happens to the work if I leave?', 'Which results will you not promise?'] },
      { heading: 'Doing it on a small budget', paragraphs: ['Spend your time on three pages: your home page, your main service page and one honest comparison. Make sure AI crawlers can read them. Then correct your facts on every profile you control.', 'Check ten questions once a month. That routine costs a few hours and covers the part most companies skip.'] },
    ],
    table: { title: 'Three ways to buy it', headers: ['Option', 'You get', 'Good when'], rows: [['One-time audit', 'A starting point and a fix list', 'You have people who can do the work'], ['Tracking software', 'Regular checks and alerts', 'You already publish and want to measure'], ['Monthly plan', 'Pages, fixes and mentions, done for you', 'Nobody inside can own it each week']] },
    faqs: [{ question: 'Is AEO more expensive than SEO?', answer: 'Not by itself. They share most of the work, such as clear pages and technical health. We include both in every monthly plan.' }, { question: 'Can I pay per result?', answer: 'Be careful with offers like that. Answers change by day and by person, so a “result” is easy to stage and hard to verify.' }, { question: 'How long should I budget for?', answer: 'Plan for at least 90 days. That is enough time to publish, be read by crawlers and compare the answers with your starting point.' }],
    next: ['how-to-choose-an-aeo-agency', 'how-long-does-aeo-take', 'first-90-days-of-aeo'],
    service: { label: 'See our plans and prices', to: '/pricing' },
  },
  {
    slug: 'how-long-does-aeo-take',
    category: 'AI Search & GEO',
    title: 'How long does AEO take to work?',
    cover: 'How long does AEO take?',
    description: 'What can change in days, what takes months, and which early signs show you are on the right track with answer engine optimization.',
    keyword: 'how long does AEO take',
    related: ['AEO timeline', 'when does GEO work', 'AI visibility results'],
    takeaways: ['Engines that search the web can notice a new page within days.', 'Being trusted enough to be recommended takes longer, because it depends on other sites.', 'Judge the first month by access and accuracy, not by leads.', 'Compare the same questions every month, or you cannot see progress.'],
    figure: { title: 'What usually moves first', steps: [{ title: 'Access', body: 'Crawlers can reach and read the page' }, { title: 'Accuracy', body: 'Answers about you become correct' }, { title: 'Citations', body: 'Your pages appear as a source' }, { title: 'Mentions', body: 'You are named for buyer questions' }] },
    sections: [
      { heading: 'Two clocks run at once', paragraphs: ['Some AI answers come from a live search. Others come from what the model learned earlier. The first can change quickly. The second changes only when a new model is released, and nobody outside those companies controls when.', 'Most buyer questions about products, prices and providers trigger a search. That is good news, because it means your work can show up long before the next model does.'] },
      { heading: 'The first two weeks', paragraphs: ['This is the time for anything that blocks you: crawlers turned away, text that only appears with JavaScript, or a “noindex” tag left from a redesign. These fixes are quick, and they decide whether the rest can work.', 'Correct wrong facts on your own site and profiles too. Accuracy is often the first visible change.'] },
      { heading: 'Weeks three to eight', paragraphs: ['Now the new pages go live. Watch whether engines cite them when you ask the matching question. A citation without a recommendation is still progress. It means the page was found, read and judged useful.'], bullets: ['Publish the pages closest to a decision first', 'Link to them from your strongest pages', 'Ask partners and directories to update what they say about you'] },
      { heading: 'Month three and after', paragraphs: ['Mentions in crowded categories depend on what others say about you: reviews, lists, forums and press. That part moves at human speed.', 'At 90 days, compare your questions with day one. If nothing moved at all, the plan was wrong, and more of it will not help. Look at who is named instead and which sources put them there.'], callout: { label: 'Do not wait in the dark', text: 'Ask for a written update every week. You should always know what was published, even before you can see what it changed.' } },
      { heading: 'What slows it down', paragraphs: ['Slow approvals are the most common reason. A page that waits three weeks for a yes is three weeks late. Agree on one person who can approve, and give them a two-day limit.'] },
    ],
    faqs: [{ question: 'Can I speed it up?', answer: 'Yes. Fix access first, approve work quickly and start with questions that few competitors answer well.' }, { question: 'Will results stay if I stop?', answer: 'Good pages keep working for a while. Prices, competitors and answers change, so plan to review your key pages each quarter.' }, { question: 'Is it faster than SEO?', answer: 'Sometimes. A clear page can be cited before it ranks well, because engines look for the best passage rather than the biggest site.' }],
    next: ['first-90-days-of-aeo', 'how-much-does-aeo-cost', 'how-to-track-traffic-from-ai-assistants'],
    service: { label: 'See our AEO/GEO service', to: '/services/aeo-geo' },
  },
  {
    slug: 'ai-search-for-local-businesses',
    category: 'AI Search & GEO',
    title: 'AI search for local businesses: how to be the name it gives',
    cover: 'AI search, for local',
    description: 'When someone asks AI for a dentist, plumber or café nearby, where does the answer come from? What local businesses can do about it this week.',
    keyword: 'AI search for local businesses',
    related: ['local AEO', 'local business ChatGPT', 'Google Business Profile AI'],
    takeaways: ['Local answers lean on profiles, reviews and matching facts more than on long articles.', 'Finish your Google Business Profile before you write anything.', 'Reviews that mention the job help more than five silent stars.', 'One good page per real location beats twenty copied city pages.'],
    figure: { title: 'What a local answer is made of', steps: [{ title: 'Your profile', body: 'Category, hours, area and photos' }, { title: 'Reviews', body: 'What customers say you did for them' }, { title: 'Your website', body: 'Services, prices and places in plain text' }, { title: 'Other sites', body: 'Directories and local press that agree with you' }] },
    sections: [
      { heading: 'People ask differently', paragraphs: ['In a search box, people type “dentist open saturday”. In a chat, they write: “My son chipped a tooth and it is Saturday. Who can see him near the station?”', 'That question holds a problem, a time and a place. The business that states all three clearly is easier to recommend than the one with the prettier website.'] },
      { heading: 'Start with your Google profile', paragraphs: ['It is free, it feeds Maps and Google’s own AI answers, and other services copy from it. Choose the most exact category, list every service and keep your holiday hours right.', 'Our free scorecard shows which gaps to close first.'], bullets: ['Exact main category', 'Services with short descriptions', 'Correct hours, holidays included', 'Ten real photos', 'A working booking or call button'] },
      { heading: 'Help customers write useful reviews', paragraphs: ['“Great service!” is kind, but it says little. “They repaired our boiler on a Sunday and explained the price first” tells people, and engines, exactly what you do.', 'Ask everyone, on the day, with one open question: “What did we help you with?” Never offer a reward, and never ask only the happy ones. Google does not allow either.'] },
      { heading: 'Put local facts on your website', paragraphs: ['Many local sites hide the basics in an image or a PDF. Write them as text: the areas you serve, typical prices, how fast you can come and whether you handle emergencies.', 'If you have several locations, give each its own page with its own team, parking and photos. If you do not have a location somewhere, do not pretend to.'], callout: { label: 'A quick test', text: 'Read your home page out loud. Could a stranger say what you do, where and what it costs? If not, neither can AI.' } },
      { heading: 'Then answer when they call', paragraphs: ['Local buyers often contact two or three businesses. The first useful answer usually wins the job. If you miss calls while you work, set up a simple reply that says when you will ring back, or let an agent take the booking.'] },
    ],
    faqs: [{ question: 'Does ChatGPT use Google reviews?', answer: 'It does not say exactly which sources it uses for each answer. It can search the web, where reviews and profiles are visible. Being consistent everywhere is the safest approach.' }, { question: 'Do I need a blog?', answer: 'Not at first. Clear service pages, a finished profile and steady reviews matter more for a local business.' }, { question: 'I have no shop. Can I still have a profile?', answer: 'Yes, if you visit customers. List your service area and hide your address.' }],
    next: ['get-more-google-reviews', 'how-to-check-if-chatgpt-recommends-your-brand', 'how-fast-should-you-reply-to-leads'],
    service: { label: 'See Google Business Profile management', to: '/services/seo/google-business-profile' },
  },
  {
    slug: 'get-more-google-reviews',
    category: 'Industry Playbooks',
    title: 'How to get more Google reviews without breaking the rules',
    cover: 'More Google reviews, fairly',
    description: 'When to ask, what to say, what Google forbids and how to answer a bad review. With messages you can copy and send today.',
    keyword: 'how to get more Google reviews',
    related: ['ask for Google reviews', 'Google review rules', 'reply to bad reviews'],
    takeaways: ['Ask every customer, soon after the job, with a direct link.', 'Do not offer rewards, and do not ask only happy customers.', 'Reply to every review in two or three sentences.', 'A steady trickle looks better than fifty in one weekend.'],
    figure: { title: 'A review routine that lasts', steps: [{ title: 'Finish the job', body: 'Check the customer is satisfied' }, { title: 'Ask the same day', body: 'One message with one link' }, { title: 'Remind once', body: 'After three days, then stop' }, { title: 'Reply', body: 'Within two days, by name' }] },
    sections: [
      { heading: 'Ask at the right moment', paragraphs: ['The best time is right after the customer gets what they wanted: the car starts, the tooth stops hurting, the order arrives. A week later, the feeling is gone.', 'Make asking part of the job, not a campaign. If the last step on every checklist is “send the review link”, you will never need a campaign.'] },
      { heading: 'Copy these messages', paragraphs: ['Short and personal works best. Change the words so they sound like you.'], bullets: ['Text: “Hi Anna, thanks for having us today. If you have a minute, a few words here would help us a lot: [link]. Karim”', 'Email: “Did everything work out? If so, would you tell others what we did for you? [link] If not, reply to this email and I will put it right.”', 'In person: “A lot of our work comes from reviews. May I send you the link?”'] },
      { heading: 'What Google does not allow', paragraphs: ['Breaking these rules can remove your reviews or suspend the profile.'], bullets: ['Paying for reviews, or giving discounts and gifts for them', 'Asking only customers you think are happy', 'Writing reviews for yourself, or asking staff to', 'Setting up a tablet in the shop and pressing people to use it'], callout: { label: 'Notice the email above', text: 'It gives unhappy customers a way to reach you, but everyone still gets the same link. That is the difference between good service and review gating.' } },
      { heading: 'How to answer a bad one', paragraphs: ['Wait an hour, then write three sentences: thank them, say what you will do, and offer a direct contact. Do not argue about details in public. The next customer is reading to see how you behave.', 'Example: “Thank you for telling us, Mark. You waited far too long, and that is on us. Please call me at the number on our profile so I can make it right. Karim”'] },
      { heading: 'Can a review be removed?', paragraphs: ['Only if it breaks Google’s policies, for example because it is spam, contains hate or is about another business. You can report it from your profile. An unfair but honest opinion will normally stay, so the reply matters more than the report.'] },
    ],
    faqs: [{ question: 'How many reviews do I need?', answer: 'Look at the three businesses that show up above you, and aim to be in the same range. Recent reviews matter as much as the total.' }, { question: 'Can I share my review link as a QR code?', answer: 'Yes. Put it on receipts, invoices or a card at the counter.' }, { question: 'Should I reply to good reviews as well?', answer: 'Yes, briefly. Use the name and mention the job.' }],
    next: ['ai-search-for-local-businesses', 'how-fast-should-you-reply-to-leads', 'what-to-do-when-ai-sends-you-a-lead'],
    service: { label: 'See Google profile and review management', to: '/services/seo/google-business-profile' },
  },
  {
    slug: 'how-fast-should-you-reply-to-leads',
    category: 'Workflow Automation',
    title: 'How fast should you reply to a new lead?',
    cover: 'How fast is fast enough?',
    description: 'Why the first useful answer often wins, how to measure your own reply time in a week, and four fixes from free to fully automatic.',
    keyword: 'how fast should you reply to leads',
    related: ['speed to lead', 'lead response time', 'automatic lead reply'],
    takeaways: ['Reply while the person is still thinking about it. For most services, that means minutes.', 'A useful first answer beats an instant empty one.', 'Measure one week before you buy any software.', 'Start with a clear promise, then automate the common questions.'],
    figure: { title: 'Four levels of reply', steps: [{ title: 'A promise', body: '“We will call you before 10 tomorrow”' }, { title: 'A template', body: 'Ready answers your team can send' }, { title: 'An alert', body: 'The right person hears at once' }, { title: 'An agent', body: 'Answers, checks fit and books' }] },
    sections: [
      { heading: 'Why minutes matter', paragraphs: ['Someone who fills in your form has a problem right now, a phone in hand and two other tabs open. An hour later, they are in a meeting. Tomorrow, they have an answer from someone else.', 'You will find many statistics about this online, often copied from very old studies. You do not need them. Look at your own last twenty lost leads and check how long each one waited.'] },
      { heading: 'Measure your real reply time', paragraphs: ['Do this for seven days, on paper if you like.'], bullets: ['Write down when each enquiry arrived, and where', 'Write down when a person gave a useful answer', 'Mark the ones that came in after hours', 'Note which became a conversation'] },
      { heading: 'Useful beats instant', paragraphs: ['“Thank you, we have received your message” is fast and worth nothing. A good first reply does three things: it answers one question, asks one question and says what happens next.', 'Example: “Yes, we work with clinics of your size. Setup takes about a week. How many people need an account? You can also pick a time here if you prefer to talk.”'], callout: { label: 'Say when, not “soon”', text: 'People wait patiently for “Tuesday at ten”. They do not wait for “soon”.' } },
      { heading: 'Automate in the right order', paragraphs: ['Begin with a promise and a template. They cost nothing. Next, send an alert to one named person rather than to everyone. If enquiries still wait at night or during busy hours, an AI agent can answer common questions, check whether you are a fit and book the call.', 'Give it clear limits. Prices outside your list, complaints and anything unusual should go to a person, with the notes attached.'] },
      { heading: 'Is it worth paying for?', paragraphs: ['Put your numbers into our slow reply calculator. If the result is small, stay with templates. If it is larger than the price of a build, you have your answer.'] },
    ],
    faqs: [{ question: 'Should I reply at midnight?', answer: 'You should not. A system can. If you have none, set an automatic message that says when you will answer.' }, { question: 'How often should I follow up?', answer: 'Two or three helpful messages over ten days is enough for most services. Stop as soon as they reply or ask you to.' }, { question: 'Do customers mind talking to an AI agent?', answer: 'Most mind being fooled or stuck. Say it is an assistant, let it solve something real and make it easy to reach a person.' }],
    next: ['what-to-do-when-ai-sends-you-a-lead', 'what-is-an-ai-agent', 'human-in-the-loop-ai-agents-approval-gates'],
    service: { label: 'See lead follow-up agents', to: '/services/ai-agents-automation/lead-qualification-follow-up' },
  },
  {
    slug: 'what-is-an-ai-agent',
    category: 'AI Agents',
    title: 'What is an AI agent? A plain explanation with examples',
    cover: 'What is an AI agent?',
    description: 'How an AI agent differs from a chatbot and from simple automation, what it can do in a normal company, and when you should not use one.',
    keyword: 'what is an AI agent',
    related: ['AI agent vs chatbot', 'AI agent examples', 'AI agents for small business'],
    takeaways: ['An agent reads a situation, decides within your rules and takes an action.', 'A chatbot talks. A script follows one path. An agent can use your tools.', 'Good first jobs are frequent, rule-based and easy to check.', 'Every agent needs limits, a log and a way to reach a person.'],
    figure: { title: 'What an agent does with one email', steps: [{ title: 'Reads', body: 'A customer wants to move a booking' }, { title: 'Checks', body: 'Your calendar and your rules' }, { title: 'Acts', body: 'Moves the booking and confirms it' }, { title: 'Asks', body: 'A person, if the rules do not cover it' }] },
    sections: [
      { heading: 'The one-sentence version', paragraphs: ['An AI agent is software that understands a request, chooses what to do within the limits you set, and does it using your tools.', 'The important word is “does”. It does not only suggest an answer. It moves the booking, updates the record or sends the draft to you for approval.'] },
      { heading: 'Agent, chatbot or automation?', paragraphs: ['A chatbot answers with text. It can tell you how to change a booking, but you still have to do it. An automation follows a fixed path: when a form arrives, add a row. It is reliable until something unexpected happens.', 'An agent sits between the two. It can handle a message written in a hundred different ways, and still work within firm rules.'] },
      { heading: 'Three examples from ordinary companies', paragraphs: ['None of these need a research team.'], bullets: ['A clinic: answers calls after six, books visits and passes medical questions to staff', 'An online shop: finds the order, changes the address and flags refunds above a limit', 'A consultancy: reads new enquiries, checks fit, books a call and writes the briefing note'] },
      { heading: 'When not to use one', paragraphs: ['If a simple form or a fixed automation does the job, use that. It is cheaper and easier to check.', 'Avoid agents where a mistake is expensive and nobody reviews the result. Let them prepare the work, and let a person decide.'], callout: { label: 'A simple rule', text: 'If you cannot explain to a new colleague how to do the job on one page, an agent is not ready for it either.' } },
      { heading: 'What it needs from you', paragraphs: ['You need clear rules, real examples and access to the right tools with the smallest permission that works. Plan for someone to read its log for ten minutes a week. That is where you will notice small mistakes before customers do.'] },
    ],
    table: { title: 'The difference at a glance', headers: ['', 'Chatbot', 'Automation', 'Agent'], rows: [['Understands free text', 'Yes', 'No', 'Yes'], ['Uses your tools', 'Rarely', 'Yes', 'Yes'], ['Handles exceptions', 'No', 'No', 'Within limits, then asks'], ['Best for', 'Simple questions', 'Fixed steps', 'Varied requests with clear rules']] },
    faqs: [{ question: 'Will an agent replace my team?', answer: 'It replaces tasks, usually the ones nobody enjoys. People stay responsible for judgement, exceptions and relationships.' }, { question: 'How long does it take to build?', answer: 'A focused agent usually takes two to four weeks with us, depending on scope and the tools it connects to.' }, { question: 'What does it cost?', answer: 'Our builds start at $3,000 one time. Running costs depend on how much it is used, and we estimate them before we start.' }],
    next: ['how-fast-should-you-reply-to-leads', 'human-in-the-loop-ai-agents-approval-gates', 'audit-manual-bottlenecks-90-day-ai-automation-roadmap'],
    service: { label: 'See our AI agents service', to: '/services/ai-agents-automation' },
  },
];

const toId = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const count = (g: Guide) => [g.description, ...g.takeaways, ...g.sections.flatMap((x) => [...x.paragraphs, ...(x.bullets ?? []), x.callout?.text ?? '']), ...g.faqs.map((f) => f.answer)].join(' ').split(/\s+/).length;

export const NEW_BLOG_POSTS: BlogPost[] = GUIDES.map((g) => ({
  id: `guide-${g.slug}`,
  slug: g.slug,
  category: g.category,
  date: 'Dec 28, 2026',
  isoDate: '2026-12-28',
  title: g.title,
  metaTitle: `${g.title.length > 50 ? g.cover : g.title} | HeyDots`,
  metaDescription: g.description,
  targetKeyword: g.keyword,
  secondaryKeywords: g.related,
  author: { name: 'HeyDots', role: 'AI search and automation' },
  image: `/assets/social/${g.slug}.jpg`,
  coverTitle: g.cover,
  accent: 'violet',
  heroStat: '',
  excerpt: g.description,
  readTime: `${Math.max(3, Math.round(count(g) / 210))} min read`,
  keyTakeaways: g.takeaways,
  figure: g.figure,
  next: g.next,
  sections: g.sections.map((x) => ({ ...x, id: toId(x.heading) })),
  comparisonTable: g.table ? { ...g.table, subtitle: '' } : undefined,
  faqs: g.faqs,
  service: g.service,
  body: g.sections.flatMap((x) => x.paragraphs),
}));
