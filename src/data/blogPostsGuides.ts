import type { BlogCategory, BlogPost, BlogSection } from './blogTypes';

interface Guide {
  slug: string;
  category?: BlogCategory;
  /** First publication. Older guides that were rewritten keep it and get `updated`. */
  published?: string;
  updated?: string;
  title: string;
  cover: string;
  description: string;
  keyword: string;
  related: string[];
  author?: string;
  takeaways: string[];
  sections: Omit<BlogSection, 'id'>[];
  table: { title: string; headers: string[]; rows: string[][] };
  faqs: { question: string; answer: string }[];
  sources?: { label: string; url: string }[];
  next: string[];
  service?: { label: string; to: string };
}

const CHECKED = '29 December 2026';
const OURS = 'HeyDots is our company, so we are not neutral. Every fact about another agency comes from its own public website, read on 29 December 2026. Prices and terms change, so check them before you decide.';
const AEO = { label: 'See our AEO/GEO service', to: '/services/aeo-geo' };

const SRC = {
  bb: { label: 'Breaking B2B: pricing', url: 'https://www.breakingb2b.com/pricing' },
  sc: { label: 'StartupCookie: pricing', url: 'https://startupcookie.com/pricing/' },
  ar: { label: 'Arobis AI: pricing', url: 'https://arobis.ai/pricing' },
  rz: { label: 'RevenueZen: pricing', url: 'https://revenuezen.com/pricing/' },
  study: { label: 'StartupCookie: who AI recommends as an AEO agency (278 answers)', url: 'https://startupcookie.com/guides/who-ai-recommends-aeo-agencies/' },
  google: { label: 'Google: AI features and your website', url: 'https://developers.google.com/search/docs/appearance/ai-features' },
  data: { label: 'Our data: 100 B2B SaaS sites (CSV)', url: 'https://www.heydots.com/data/b2b-saas-ai-readability-2026-12.csv' },
};

const GUIDES: Guide[] = [
  /* ------------------------------------------------------- Choosing an agency */
  {
    slug: 'ai-agencies-compared',
    category: 'Choosing an agency',
    title: 'AI search agencies compared: prices, terms and who each one fits',
    cover: 'AI search agencies compared',
    description: 'Five AI search agencies that publish their prices, side by side: entry price, contract, what a month includes and who each one suits.',
    keyword: 'AI search agencies compared',
    related: ['AEO agency pricing', 'GEO agency comparison', 'how to choose an AI agency'],
    takeaways: [
      'Published entry prices here run from $2,500 to $5,000 a month.',
      'The minimum term matters as much as the price. It ranges from none to twelve months.',
      'Compare what is delivered each month: pages, links and buyer questions tracked.',
      'We are one of the five, so use the questions at the end on us as well.',
    ],
    sections: [
      { heading: 'How we made this comparison', paragraphs: [OURS, 'We only included agencies whose pricing page shows a real number. That leaves out many good ones. The list runs from the lowest entry price to the highest, and it is not a ranking.'] },
      { heading: 'Arobis AI: the lowest entry price here', paragraphs: ['Arobis AI works with B2B SaaS companies. Its Foundation plan is $2,500 a month with a three-month minimum, and includes an audit of 40 buyer prompts, fixes to your site and monthly placements on other sites. Its Growth plan is $5,000 a month.', 'It suits a SaaS team that wants to begin in one product category at a lower cost. It also runs paid campaigns, including ChatGPT and Reddit ads, as a separate service.'] },
      { heading: 'RevenueZen: clear quantities, no commitment', paragraphs: ['RevenueZen starts at $3,000 a month and runs month to month. That plan lists four new pages, three refreshed pages, one backlink and 50 prompts tracked. Higher plans go up to $10,000 a month, with larger programmes quoted separately.', 'It suits a buyer who wants the exact monthly quantities in writing and the freedom to leave.'] },
      { heading: 'Breaking B2B: SEO first, with links included', paragraphs: ['Breaking B2B serves B2B and SaaS companies only. Its light plan is $4,600 a month on a twelve-month term. The main plans start with Silver at $6,500 a month for six months, or $6,000 a month for twelve, with seven content pieces and four link credits a month.', 'It suits a company ready to commit for six months or more that wants content and link building from one team. It also publishes a long list of customer results.'] },
      { heading: 'StartupCookie: one senior person, month to month', paragraphs: ['StartupCookie is a one-person agency run by Barbara Jovanovic. Programmes start at $5,000 a month, run month to month and are limited to eight clients. The work covers AEO, founder LinkedIn, product marketing and video.', 'It suits an early-stage B2B startup that wants to work directly with one experienced marketer.'] },
      { heading: 'HeyDots: AI search and AI agents together', paragraphs: ['We start at $5,000 a month with a 90-day first term, then month to month. That covers six finished pages, 25 buyer questions checked in five AI engines and weekly technical updates. AI agents that answer and qualify leads are included from the $7,500 plan, or built separately from $3,000.', 'We suit a company that wants to be found by AI and also needs help answering the people who arrive. We are a young company, founded in 2024, and we publish fewer client results than the others here. If a long record is your first requirement, choose one of them.'] },
      { heading: 'If you need automation, not visibility', paragraphs: ['Some buyers search for an “AI agency” because they want a process automated. That is a different purchase. Describe the job in one sentence, then ask each agency how it would build that one thing.', 'The agency rarely needs to be in your city. Overlapping work hours, one named contact and ownership of the code matter more, unless you need people on site.'], bullets: ['Which part of this would you not automate?', 'Who owns the code, the prompts and the accounts?', 'What will it cost to run each month at our volume?', 'What happens when it does not know the answer?'] },
      { heading: 'Six questions for any agency', paragraphs: ['Ask everyone the same questions and put the answers next to each other.'], bullets: ['Can I see one real monthly report?', 'Which buyer questions would you track for us, and why those?', 'How many times do you ask each question before you report a number?', 'What exactly is published or changed each month?', 'What do we keep if we leave?', 'What would make you tell us not to hire you?'], callout: { label: 'Walk away from guarantees', text: 'Nobody outside the AI companies controls who gets named in an answer. An agency that promises a place in one is guessing with your money.' } },
    ],
    table: {
      title: 'The five side by side',
      headers: ['Agency', 'Entry price', 'Minimum term', 'What the entry plan lists'],
      rows: [
        ['Arobis AI', '$2,500 a month', '3 months', '40-prompt audit, site fixes, monthly placements'],
        ['RevenueZen', '$3,000 a month', 'None', '4 new pages, 3 refreshed, 1 backlink, 50 prompts'],
        ['Breaking B2B', '$4,600 a month', '12 months on this plan', '4 content pieces, 2 link credits, 10 to 15 keywords and prompts'],
        ['StartupCookie', '$5,000 a month', 'None', 'Scope agreed on a call, eight clients at most'],
        ['HeyDots', '$5,000 a month', '90 days', '6 pages, 25 buyer questions, weekly technical updates'],
      ],
    },
    faqs: [
      { question: 'How much does an AI search agency cost?', answer: 'Among the five agencies here, entry plans run from $2,500 to $5,000 a month, checked on 29 December 2026. Larger plans go above $10,000. The number of pages, links and tracked questions explains most of the difference.' },
      { question: 'Is a “best AEO agency” list reliable?', answer: 'Treat it as a starting point. Many are written by agencies that put themselves first. Look for a clear disclosure, a date and links to sources, then check the facts on each agency’s own site.' },
      { question: 'Should I pick an agency in my own city?', answer: 'Usually it makes no difference, because the work and the meetings happen online. Choose local if you need people on site or your contracts require it.' },
    ],
    sources: [SRC.ar, SRC.rz, SRC.bb, SRC.sc],
    next: ['how-to-choose-an-aeo-agency', 'how-much-does-aeo-cost', 'heydots-vs-arobis-ai'],
    service: { label: 'See our prices and plans', to: '/pricing' },
  },
  {
    slug: 'heydots-vs-breaking-b2b',
    category: 'Choosing an agency',
    title: 'HeyDots vs Breaking B2B: which one fits your company?',
    cover: 'HeyDots vs Breaking B2B',
    description: 'HeyDots and Breaking B2B compared on price, contract, monthly work and proof, including when Breaking B2B is the better choice.',
    keyword: 'HeyDots vs Breaking B2B',
    related: ['Breaking B2B alternative', 'Breaking B2B pricing', 'B2B AEO agency'],
    takeaways: [
      'Breaking B2B is the safer pick if you want a long record and link building in the plan.',
      'HeyDots is the shorter commitment: 90 days, against six or twelve months.',
      'HeyDots adds AI agents that answer leads. Breaking B2B stays with search and content.',
    ],
    sections: [
      { heading: 'The short answer', paragraphs: ['Choose Breaking B2B if organic search is your main channel, you can commit for six months or more and you want link building included. Choose HeyDots if you want to test AI search for 90 days, or if leads already arrive and nobody answers them quickly enough.', OURS] },
      { heading: 'When Breaking B2B is the better choice', paragraphs: ['Breaking B2B works only with B2B and SaaS companies, and its site lists results for more than a dozen named customers. We cannot match that yet.', 'Every main plan also includes link credits, from four a month on Silver. In our plans, outreach to publications begins with Scale.'], bullets: ['You want named B2B customer results before you sign', 'Link building is a priority from the first month', 'You also want YouTube or Reddit work from the same team'] },
      { heading: 'When HeyDots is the better choice', paragraphs: ['Our first term is 90 days, then month to month. We track 25 to 75 buyer questions across five AI engines, depending on the plan, and send a written update every week.', 'We also build the AI agents that reply to, qualify and book the people who contact you. That helps when the problem is not only traffic.'], bullets: ['You want a shorter first commitment', 'You need lead follow-up as well as visibility', 'You want to deal with the founders directly'] },
      { heading: 'What the prices include', paragraphs: ['Breaking B2B’s Silver plan is $6,500 a month on a six-month term, or $6,000 on twelve months. It lists seven content pieces and 20 to 30 keywords and prompts. A lighter plan costs $4,600 a month on a twelve-month term.', 'HeyDots Growth is $5,000 a month with six finished pages and 25 buyer questions. Over the minimum term that is $15,000 with us and $39,000 with Silver on six months. You also get twice as many months of work for that money, so compare the monthly output too.'] },
    ],
    table: {
      title: 'HeyDots and Breaking B2B side by side',
      headers: ['', 'HeyDots', 'Breaking B2B'],
      rows: [
        ['Main entry plan', '$5,000 a month', '$6,500 a month, or $6,000 on 12 months'],
        ['Lighter plan', 'None', '$4,600 a month on 12 months'],
        ['Minimum term', '90 days', '6 or 12 months'],
        ['Content each month', '6 pages', '7 pieces'],
        ['Questions or keywords', '25', '20 to 30'],
        ['Link building', 'Outreach from the $7,500 plan', '4 credits a month'],
        ['AI agents for leads', 'From the $7,500 plan, or from $3,000 once', 'Not listed'],
      ],
    },
    faqs: [
      { question: 'Is HeyDots cheaper than Breaking B2B?', answer: 'Per month, HeyDots Growth costs $5,000 and Breaking B2B Silver costs $6,000 to $6,500. Breaking B2B also has a light plan at $4,600 on a twelve-month term. Prices were checked on 29 December 2026.' },
      { question: 'Does Breaking B2B do AEO?', answer: 'Yes. It lists answer engine optimization, generative engine optimization and LLM SEO as services next to traditional SEO.' },
    ],
    sources: [SRC.bb, { label: 'Breaking B2B: home page', url: 'https://www.breakingb2b.com/' }],
    next: ['ai-agencies-compared', 'heydots-vs-startupcookie', 'heydots-vs-arobis-ai'],
    service: { label: 'See our prices and plans', to: '/pricing' },
  },
  {
    slug: 'heydots-vs-startupcookie',
    category: 'Choosing an agency',
    title: 'HeyDots vs StartupCookie: which one fits your startup?',
    cover: 'HeyDots vs StartupCookie',
    description: 'Both start at $5,000 a month. See how HeyDots and StartupCookie differ in team, contract and focus, and when to choose StartupCookie.',
    keyword: 'HeyDots vs StartupCookie',
    related: ['StartupCookie alternative', 'StartupCookie pricing', 'AEO agency for startups'],
    takeaways: [
      'The entry price is the same: $5,000 a month.',
      'StartupCookie has no minimum term. HeyDots has a 90-day first term.',
      'StartupCookie is stronger on founder content and video, HeyDots on lead-handling agents.',
    ],
    sections: [
      { heading: 'The short answer', paragraphs: ['Choose StartupCookie if you want one senior marketer to run founder LinkedIn, webinars, video and AEO together. Choose HeyDots if you want AI search, technical SEO and agents that answer your leads.', OURS] },
      { heading: 'When StartupCookie is the better choice', paragraphs: ['StartupCookie is one person, Barbara Jovanovic, who does the work on every account and takes eight clients at most. Programmes run month to month from the first day.', 'It publishes case studies with numbers. For its client Tofu, it reports AI search visibility rising from 7.00% to 67.38% within six months.'], bullets: ['Your founder’s LinkedIn is the main channel', 'You have webinars or videos to reuse', 'You do not want any minimum term'] },
      { heading: 'When HeyDots is the better choice', paragraphs: ['Our Growth plan fixes the monthly quantities in public: six finished pages, 25 buyer questions in five engines and weekly technical work. StartupCookie agrees its scope on a call.', 'We also cover local search through Google Business Profile, and we build agents that qualify leads and book calls.'], bullets: ['You want the monthly deliverables listed before a call', 'Your site has technical SEO problems', 'You serve customers in person as well as online'] },
      { heading: 'A fair warning about both', paragraphs: ['Both are small teams. Ask each of us what happens when the person doing your work is ill or away, and who holds the logins. A good answer is specific.'] },
    ],
    table: {
      title: 'HeyDots and StartupCookie side by side',
      headers: ['', 'HeyDots', 'StartupCookie'],
      rows: [
        ['Entry price', '$5,000 a month', '$5,000 a month'],
        ['Minimum term', '90 days', 'None'],
        ['Who you work with', 'Two founders', 'One founder'],
        ['Scope', 'Listed on the pricing page', 'Agreed on a call'],
        ['Founder LinkedIn and video', 'Founder content, no video plan', 'Core services'],
        ['AI agents', 'Lead reply, qualification and booking', 'Content and GTM agents'],
        ['Client limit', 'Not published', 'Eight at a time'],
      ],
    },
    faqs: [
      { question: 'Do HeyDots and StartupCookie cost the same?', answer: 'Both publish a starting price of $5,000 a month, checked on 29 December 2026. HeyDots has a 90-day first term and StartupCookie runs month to month.' },
      { question: 'Which is better for a seed-stage startup?', answer: 'If you mainly need founder content and positioning, StartupCookie is built for that. If you need search pages, technical fixes and lead follow-up, HeyDots is closer.' },
    ],
    sources: [SRC.sc, { label: 'StartupCookie: home page', url: 'https://startupcookie.com/' }],
    next: ['ai-agencies-compared', 'heydots-vs-breaking-b2b', 'heydots-vs-arobis-ai'],
    service: { label: 'See our prices and plans', to: '/pricing' },
  },
  {
    slug: 'heydots-vs-arobis-ai',
    category: 'Choosing an agency',
    title: 'HeyDots vs Arobis AI: which one fits your company?',
    cover: 'HeyDots vs Arobis AI',
    description: 'HeyDots and Arobis AI compared on price, term, prompts tracked and services, including when Arobis AI is the better choice.',
    keyword: 'HeyDots vs Arobis AI',
    related: ['Arobis AI alternative', 'Arobis AI pricing', 'GEO agency for SaaS'],
    takeaways: [
      'Arobis AI has the lower entry price: $2,500 a month against $5,000.',
      'Both ask for about three months at the start.',
      'Arobis AI is for B2B SaaS. HeyDots also works with service businesses.',
    ],
    sections: [
      { heading: 'The short answer', paragraphs: ['Choose Arobis AI if you run a B2B SaaS company and want to start below $5,000 a month, or if you want paid ads in ChatGPT and Reddit from the same agency. Choose HeyDots if you want new pages every month from the first plan, or agents that handle the leads.', OURS] },
      { heading: 'When Arobis AI is the better choice', paragraphs: ['Its Foundation plan costs $2,500 a month. It includes an audit of 40 buyer prompts in four engines, site fixes, page rewrites and placements on other sites each month. Our first plan costs twice as much.', 'It also offers a free AI visibility checker and a sample report on its site, so you can judge the work before you talk to anyone.'], bullets: ['You are a SaaS company with a smaller budget', 'You want a client portal with dashboards', 'You plan to run ads inside AI tools'] },
      { heading: 'When HeyDots is the better choice', paragraphs: ['Our Growth plan includes six finished pages a month. On Arobis AI’s site, new comparison and answer pages are listed from its $5,000 plan, without a monthly number.', 'We also work with companies outside SaaS, manage Google Business Profiles and build agents that reply to leads.'], bullets: ['You want a fixed number of pages each month', 'You are a service business or serve customers locally', 'You need lead follow-up built as well'] },
      { heading: 'Compare them on the same test', paragraphs: ['Give both agencies the same five buyer questions. Ask who is named today, which pages are cited and what they would change first. You will learn more from those two answers than from either website.'] },
    ],
    table: {
      title: 'HeyDots and Arobis AI side by side',
      headers: ['', 'HeyDots', 'Arobis AI'],
      rows: [
        ['Entry price', '$5,000 a month', '$2,500 a month'],
        ['Minimum term', '90 days', '3 months'],
        ['Questions in the entry plan', '25, every month', '40, in the audit'],
        ['New pages in the entry plan', '6 a month', 'Rewrites of existing pages'],
        ['Who it serves', 'B2B, SaaS and service businesses', 'B2B SaaS'],
        ['Paid ads', 'Not offered', 'Separate flat fee'],
        ['AI agents for leads', 'From the $7,500 plan, or from $3,000 once', 'Not listed'],
      ],
    },
    faqs: [
      { question: 'Is Arobis AI cheaper than HeyDots?', answer: 'Yes, at the entry level. Arobis AI starts at $2,500 a month and HeyDots at $5,000, checked on 29 December 2026. The plans include different work, so compare the monthly output as well.' },
      { question: 'Does Arobis AI work with companies outside SaaS?', answer: 'Its website describes the service as built for B2B SaaS. Ask them directly if you are in another field.' },
    ],
    sources: [SRC.ar, { label: 'Arobis AI: home page', url: 'https://arobis.ai/' }],
    next: ['ai-agencies-compared', 'heydots-vs-breaking-b2b', 'heydots-vs-startupcookie'],
    service: { label: 'See our prices and plans', to: '/pricing' },
  },

  /* ------------------------------------------------------------ Original data */
  {
    slug: 'b2b-saas-ai-readability-study',
    title: 'We checked 100 B2B SaaS websites for AI readability. Here is what we found',
    cover: '100 SaaS sites, checked for AI',
    description: 'Can AI crawlers read the best-known B2B SaaS sites? We checked robots.txt, plain HTML, prices, structured data and llms.txt on 100 of them.',
    keyword: 'AI readability study B2B SaaS',
    related: ['llms.txt adoption', 'AI crawler blocking statistics', 'GPTBot robots.txt study'],
    takeaways: [
      'Only 4 of 97 sites block one or more of the five AI crawlers we looked for.',
      '76 of 97 sites have an llms.txt file.',
      'On 22 of 94 pricing pages, we found no currency amount in the plain HTML.',
      '55 of 93 sites passed all four basic checks.',
    ],
    sections: [
      { heading: 'What we checked', paragraphs: [`On ${CHECKED} we requested four public addresses on each of 100 well-known B2B SaaS sites: the home page, /pricing, robots.txt and llms.txt. We read the HTML as it arrived, without running any JavaScript, because many AI crawlers do not run it.`, 'We chose the companies ourselves, across sales, support, finance, HR, developer and marketing software. They are large and well funded, so expect smaller sites to do worse. Totals differ between checks because some sites refused our request, and we left those out of that check.'] },
      { heading: 'Blocking AI crawlers is rare', paragraphs: ['Four of the 97 sites with a readable robots.txt disallow the whole site for at least one of GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot or Google-Extended. GPTBot is blocked most often, by all four.', 'Only one site, Figma, blocks OAI-SearchBot, the crawler OpenAI uses for search results. Even there, the rules for GPTBot and ClaudeBot make an exception for the pricing page.'], callout: { label: 'Check your firewall too', text: 'Four home pages answered our script with “403 forbidden”. A security service can stop a crawler that your robots.txt welcomes.' } },
      { heading: 'Prices are the most common gap', paragraphs: ['Of 94 pricing pages we could open, 72 showed a currency amount in the plain HTML and 22 did not. Some of those companies choose not to publish prices. Others may load them with JavaScript, which we could not tell apart.', 'It matters because buyers ask AI about cost. In a separate study of 278 AI answers about agencies, StartupCookie found that more than 90% of the ChatGPT and live-search Claude answers quoted a dollar amount. If your price is not readable, the number may come from somebody else’s page.'] },
      { heading: 'llms.txt is common, which does not prove it works', paragraphs: ['We found an llms.txt file on 76 of 97 sites. That is a high share for a young, voluntary format.', 'It is not evidence that the file improves visibility. Our data shows who has one, not what it does. We think it is cheap to add and low on the list.'] },
      { heading: 'Structured data and plain text are in good shape', paragraphs: ['82 of 96 home pages include JSON-LD structured data, and 92 have a main heading in the HTML. The median home page carried about 1,580 words without JavaScript.', 'Only one home page came back nearly empty. For this group, unreadable pages are the exception.'] },
      { heading: 'How many passed everything', paragraphs: ['We counted sites that allow all five crawlers, show a currency amount on the pricing page, use structured data on the home page and have an llms.txt file. Of the 93 sites where we could check all four, 55 passed. That is 59%.', 'Passing means a machine can read the basics. It does not mean AI will recommend the company.'] },
      { heading: 'Limits, and how to use this data', paragraphs: ['This is one day, one list and one visitor. Our script identified itself as a study, not as a real AI crawler, so a site may treat the real ones differently. A currency amount on a pricing page is a good sign of a price, not proof.', 'You can download the full results below and reuse them. Please link to this page so readers can see the method.'], bullets: ['The file has one row for each site', 'Empty cells mean we could not measure that point', 'Write to info@heydots.com if you find a mistake and we will correct it'] },
    ],
    table: {
      title: 'The results in one table',
      headers: ['Check', 'Sites measured', 'Result'],
      rows: [
        ['Blocks at least one AI crawler', '97', '4 (4%)'],
        ['Blocks GPTBot', '97', '4 (4%)'],
        ['Blocks OAI-SearchBot', '97', '1 (1%)'],
        ['Has an llms.txt file', '97', '76 (78%)'],
        ['Shows a currency amount on /pricing', '94', '72 (77%)'],
        ['Structured data on the home page', '96', '82 (85%)'],
        ['Main heading in the HTML', '96', '92 (96%)'],
        ['Passed all four basics', '93', '55 (59%)'],
      ],
    },
    faqs: [
      { question: 'How many SaaS companies block GPTBot?', answer: 'In our check of 100 well-known B2B SaaS sites on 29 December 2026, 4 of the 97 with a readable robots.txt blocked GPTBot for the whole site.' },
      { question: 'How many SaaS sites have an llms.txt file?', answer: '76 of the 97 sites we could measure, or 78%. These are large, well-known companies, so the share across all SaaS sites is probably lower.' },
      { question: 'Can I reuse this data?', answer: 'Yes. Download the CSV, use it as you like and link to this page as the source.' },
    ],
    sources: [SRC.data, SRC.study],
    next: ['technical-seo-geo-checklist-saas-agency-websites-2027', 'which-ai-crawlers-to-allow', 'do-you-need-llms-txt'],
    service: AEO,
  },

  /* ------------------------------------------- Older guides, rewritten in full */
  {
    slug: 'measuring-ai-search-visibility-gpt-claude-gemini-perplexity',
    published: '2026-10-17',
    author: 'Hasin',
    title: 'How we measure AI search visibility: our method and its limits',
    cover: 'How we measure AI visibility',
    description: 'The method HeyDots uses to check whether AI names a brand: how we pick questions, how often we ask, what we count and what we cannot know.',
    keyword: 'how to measure AI search visibility',
    related: ['AI visibility methodology', 'AI share of voice', 'track brand mentions in ChatGPT'],
    takeaways: [
      'Fix the list of questions first, and do not change it when the results look bad.',
      'Report a rate over several runs, never one lucky screenshot.',
      'Count being named and being cited separately. They are different things.',
      'Say what you cannot measure. Personal results differ for every user.',
    ],
    sections: [
      { heading: 'We start with questions, not keywords', paragraphs: ['A keyword is two or three words. A question to an AI includes the company size, the budget and the worry behind it. We collect questions from sales calls, support messages and reviews, then agree a list with the client.', 'None of them contain the client’s name, except in a small separate set that checks facts. Asking about yourself only shows that the engine can find you.'], bullets: ['Category: which options exist for this need', 'Comparison: one named option against another', 'Problem: how to solve something', 'Price: what it should cost', 'Brand facts, kept in a separate score'] },
      { heading: 'We ask in five engines, in clean sessions', paragraphs: ['We use ChatGPT, Gemini, Claude, Perplexity and Google AI Overviews. Each question goes into a new chat with memory off, so an earlier answer does not affect the next.', 'We write down the date, the country and whether the engine searched the web. An answer from live search and one from training alone can name different companies.'] },
      { heading: 'We repeat before we report', paragraphs: ['Ask the same question twice and you can get two lists. That is why one answer is an example and not a measurement. We ask at least three times and report how often a brand appears.', 'With three runs, only large changes mean anything. Moving from one mention in three to two in three can be chance. We wait for the pattern to hold for a second month before we call it progress.'], callout: { label: 'A simple test for any report', text: 'Ask how many runs are behind each number. If the answer is one, the number is a screenshot.' } },
      { heading: 'What we count', paragraphs: ['We keep these figures apart, because each one needs a different fix.'], bullets: ['Named: the brand appears in the answer text', 'Cited: one of your pages is linked as a source', 'Position: where you come in a list, when there is one', 'Accuracy: whether price, product and audience are right', 'Company you keep: which competitors appear with you'] },
      { heading: 'What we cannot know', paragraphs: ['No outside tool can see what every person was told. Answers depend on location, account history, the model version and the exact words used. AI companies do not publish the numbers either.', 'So the score is a sample, taken the same way each time. It is useful for direction, and wrong if someone presents it as market share.'] },
      { heading: 'We connect it to leads', paragraphs: ['Visits from chatgpt.com, perplexity.ai and similar addresses appear in normal analytics. Many people read an answer, then type your name into Google, and those visits are not labelled.', 'One form question catches some of them: “How did you find us?” Our own contact form has it. Compare that answer with the visibility trend every quarter.'] },
    ],
    table: {
      title: 'What each measure tells you',
      headers: ['Measure', 'If it is low', 'What to work on'],
      rows: [
        ['Named', 'Engines do not connect you with the category', 'Mentions on other sites, clear positioning'],
        ['Cited', 'Your pages are not used as a source', 'Pages that answer the question directly'],
        ['Position', 'You are an afterthought', 'Proof, reviews and specific use cases'],
        ['Accuracy', 'Buyers hear wrong facts', 'Your own facts first, then old profiles'],
      ],
    },
    faqs: [
      { question: 'How many questions should I track?', answer: 'Start with ten that a buyer would really ask, and run them three times each. Add more once you have a routine. Our own plans track 25 to 75.' },
      { question: 'How often should I check?', answer: 'Once a month is enough for most companies. Weekly numbers move for no reason and tempt people to react to noise.' },
      { question: 'Can a tool do this for me?', answer: 'Yes. Several products run the questions on a schedule. You still have to choose good questions and read the answers yourself.' },
    ],
    next: ['how-to-check-if-chatgpt-recommends-your-brand', 'how-to-track-traffic-from-ai-assistants', 'b2b-saas-ai-readability-study'],
    service: { label: 'See AI visibility audit and tracking', to: '/services/aeo-geo/ai-visibility-audit-tracking' },
  },
  {
    slug: 'generative-engine-optimization-geo-2027-rank-chatgpt-perplexity',
    published: '2026-10-22',
    author: 'Sadman Jarif',
    title: 'Generative engine optimization in 2027: where to put your first 20 hours',
    cover: 'GEO: your first 20 hours',
    description: 'A practical GEO plan for a small B2B team: which jobs to do first, how long each takes and which popular tactics can wait.',
    keyword: 'generative engine optimization 2027',
    related: ['GEO strategy', 'GEO plan for B2B', 'get mentioned by ChatGPT'],
    takeaways: [
      'Spend the first two hours finding out which pages AI already cites.',
      'Fix your own facts before you publish anything new.',
      'Half of the time should go to other people’s websites, not yours.',
      'Leave llms.txt and extra schema until the end.',
    ],
    sections: [
      { heading: 'Why a time limit helps', paragraphs: ['Most GEO advice is a list of forty things with no order. A team of two cannot do forty things. This plan assumes you have twenty hours over a month and puts them where they are most likely to matter.', 'It is our working order, based on how these engines gather sources. It is not a formula, and nobody can promise you a place in an answer.'] },
      { heading: 'Hours 1 and 2: find the pages that already win', paragraphs: ['Ask ChatGPT, Perplexity and Google your five most valuable buyer questions. Copy every link they cite into a sheet, and mark each one as a list, a competitor, a forum, a news site or your own.', 'This sheet decides the rest of the plan. If most links are lists, you need to be on lists. If they are competitors’ own pages, you need better pages.'] },
      { heading: 'Hours 3 to 6: repair your own facts', paragraphs: ['Write one paragraph with what you sell, who it is for, the price and where you work. Put it on the home page, the about page and the pricing page in the same words.', 'Then make your main profiles agree with it. When LinkedIn, a directory and your website say three different things, an engine has to guess.'] },
      { heading: 'Hours 7 to 12: write two pages, not ten', paragraphs: ['Choose the two questions where you have something real to say. One is usually a comparison, the other a price or “how to choose” page. Answer in the first two sentences, then give details, limits and a date.', 'Include one thing nobody else has: your own numbers, a real example, or an honest list of who should not buy from you.'] },
      { heading: 'Hours 13 to 18: get named elsewhere', paragraphs: ['Go back to the sheet and take the lists that name your competitors and not you. Write to each author with a correct, short entry they can paste and a reason you belong there.', 'Sources outside your site carry a lot of weight. In StartupCookie’s study of 278 AI answers about agencies, 71.6% of cited sources were lists or directories.'], callout: { label: 'Do not buy your way in', text: 'Paid placements that hide the payment can break search rules and advertising law. Ask for a fair listing, or skip the site.' } },
      { heading: 'Hours 19 and 20: check, then stop', paragraphs: ['Make sure crawlers are allowed and your pages can be read without JavaScript. Save your five questions and the answers you got. Ask again in a month.', 'Only then look at llms.txt or more schema. Google says no special markup is needed to appear in its AI features.'] },
    ],
    table: {
      title: 'The 20 hours at a glance',
      headers: ['Job', 'Hours', 'You are done when'],
      rows: [
        ['Find cited pages', '2', 'Every link is in one sheet, with its type'],
        ['Repair your facts', '4', 'Site and profiles say the same thing'],
        ['Write two pages', '6', 'Each answers one question in two sentences'],
        ['Ask to be listed', '6', 'Ten honest requests are sent'],
        ['Check and save', '2', 'You have a baseline to compare with'],
      ],
    },
    faqs: [
      { question: 'What is generative engine optimization?', answer: 'It is the work of helping AI tools such as ChatGPT, Gemini and Perplexity understand, mention and recommend your company correctly. It builds on SEO and adds more work on facts and outside mentions.' },
      { question: 'Does GEO replace SEO?', answer: 'No. AI tools often search the web before they answer, so pages that are easy to find in search have an advantage.' },
      { question: 'How soon will I see a change?', answer: 'Wrong facts can be corrected within days or weeks once an engine reads the new page. Being recommended more often usually takes months.' },
    ],
    sources: [SRC.study, SRC.google],
    next: ['seo-vs-aeo-vs-geo', 'first-90-days-of-aeo', 'how-llms-recommend-agencies-entity-authority-llms-txt'],
    service: { label: 'See generative engine optimization', to: '/services/aeo-geo/generative-engine-optimization' },
  },
  {
    slug: 'answer-engine-optimization-aeo-blueprint-google-ai-overviews',
    published: '2026-10-21',
    author: 'Sadman Jarif',
    title: 'Google AI Overviews: how to earn a link, and when not to try',
    cover: 'Earn a link in AI Overviews',
    description: 'How Google AI Overviews pick their links, which searches are worth your time and how to edit a page that ranks but is never linked.',
    keyword: 'how to appear in Google AI Overviews',
    related: ['AI Overviews SEO', 'answer engine optimization', 'zero-click search'],
    takeaways: [
      'Google lists no special requirement for AI Overviews. A page must be indexed and allowed to show a snippet.',
      'Start with pages that already rank on the first page of results.',
      'Skip questions the overview answers completely. Few people click.',
      'A “nosnippet” tag keeps a page out of the overview.',
    ],
    sections: [
      { heading: 'What Google says', paragraphs: ['Google’s own guide is short. There are no additional requirements to appear in AI Overviews or AI Mode, and no special schema to add. Your page has to be indexed and allowed to appear in search with a snippet.', 'So be careful with anyone selling “AI Overview markup”. Structured data is still useful for normal search results, but it is not a key to this door.'] },
      { heading: 'Pick searches where a click still makes sense', paragraphs: ['If somebody asks how many days are in a leap year, the overview ends the search. No page will win a visit there.', 'If somebody asks which payroll tool suits a company with staff in three countries, they need detail, proof and a price. Those are the searches to work on.'], bullets: ['Good: comparisons, prices, “for my situation” questions', 'Good: steps that need a picture, a template or a tool', 'Poor: definitions and single facts', 'Poor: questions about another company’s product'] },
      { heading: 'Begin with pages that nearly win', paragraphs: ['Open Search Console and list the questions where you rank between positions one and ten. Search each one and note whether an overview appears and which pages it links.', 'A page that ranks fourth and is not linked is your best candidate. Google already trusts it enough to show it, so the problem may be how the answer is written.'] },
      { heading: 'Edit the page in this order', paragraphs: ['Change one page at a time, so you know what helped.'], bullets: ['Put the full answer in the first two sentences below the heading', 'Name the thing you are describing, so the passage makes sense alone', 'Add the condition: for whom, at what size, in which country', 'Replace “fast” and “affordable” with a time and a price', 'Add the date you last checked the facts'], callout: { label: 'Before and after', text: '“Our onboarding is quick and simple” gives nobody an answer. “Onboarding takes five working days for a team of up to 20” does.' } },
      { heading: 'Look for the smaller question inside', paragraphs: ['A long search is often answered in parts: price, set-up, alternatives, risks. A page that covers one part very well can be linked even if a bigger site ranks above it for the main question.', 'Write the part you know best. You do not need to publish the longest guide on the internet.'] },
      { heading: 'Measure it honestly', paragraphs: ['Search Console mixes AI feature traffic into its normal web figures, so you cannot see it alone there. Check your chosen searches by hand once a month and save a picture of each.', 'Then watch enquiries from that page. A link in an overview that brings no suitable visitor is a nice picture and nothing more.'] },
    ],
    table: {
      title: 'Which pages to work on first',
      headers: ['Situation', 'What it suggests', 'Do this'],
      rows: [
        ['You rank 1 to 10 and are linked', 'It works', 'Keep the facts current'],
        ['You rank 1 to 10 and are not linked', 'The answer is hard to lift out', 'Rewrite the opening and add conditions'],
        ['You rank below 20', 'Normal SEO comes first', 'Improve depth, links and speed'],
        ['No overview appears', 'Nothing to win yet', 'Leave it and check again in a quarter'],
      ],
    },
    faqs: [
      { question: 'Do I need FAQ schema to appear in AI Overviews?', answer: 'No. Google says there is no special schema for its AI features. Clear answers that people can see on the page matter more.' },
      { question: 'Can I keep my page out of AI Overviews?', answer: 'Yes. The nosnippet, data-nosnippet and max-snippet controls limit what Google can show, and they also affect your normal search result. Blocking Google-Extended does not remove you from AI Overviews.' },
      { question: 'What is the difference between AEO and GEO?', answer: 'AEO aims to make your page the direct answer. GEO aims to have AI tools describe and recommend your brand. The work overlaps a great deal.' },
    ],
    sources: [SRC.google],
    next: ['write-pages-ai-can-quote', 'seo-vs-aeo-vs-geo', 'structuring-b2b-content-google-and-ai-assistants-cite'],
    service: { label: 'See answer engine optimization', to: '/services/aeo-geo/answer-engine-optimization' },
  },
  {
    slug: 'how-llms-recommend-agencies-entity-authority-llms-txt',
    published: '2026-10-20',
    author: 'Hasin',
    title: 'How AI decides which agency or vendor to recommend',
    cover: 'How AI picks a vendor',
    description: 'What happens between “which agency should I hire?” and the answer: which sources AI reads, why engines disagree and what you can influence.',
    keyword: 'how AI recommends companies',
    related: ['how ChatGPT recommends vendors', 'entity SEO', 'AI brand recommendations'],
    takeaways: [
      'For “which one should I choose” questions, engines lean on lists written by other people.',
      'Each engine has its own habits, so winning in one proves little about the rest.',
      'Your own website is still used to confirm facts and prices.',
      'Consistent facts are the part you control completely.',
    ],
    sections: [
      { heading: 'Two ways to know a company', paragraphs: ['An AI model can name a company because it met the name often in its training text. It can also search the web at the moment you ask, read a few pages and summarise them.', 'The first changes slowly, when a new model is released. The second can change this week. Most practical work targets the second.'] },
      { heading: 'What the engines read', paragraphs: ['StartupCookie, an agency we compete with, tracked 278 answers to questions about hiring an AEO agency in November 2026. It published its data, which is rare and useful.', 'Of the 2,912 sources cited, 71.6% were lists or directories and 50.1% were “best agency” lists written by agencies. It is one category in one month, so take the direction from it and not the exact figure.'] },
      { heading: 'Why the engines disagree', paragraphs: ['In the same study, Google AI Overviews cited Reddit in 45 of 68 answers and YouTube in 40. ChatGPT and Claude with live search cited neither. Claude warned in every answer that the rankings were written by agencies.', 'So a plan built only on Reddit, or only on lists, will miss some of your buyers. Find out which engine your customers use before you choose.'] },
      { heading: 'What makes a company easy to recommend', paragraphs: ['An answer needs a reason. “They are a leading provider” is not one. “They work with clinics of up to 50 staff and start at $300 a month” is.'], bullets: ['One category, named the way buyers name it', 'A clear customer: size, industry or place', 'A price, a range or a starting point', 'Proof that another site can confirm', 'The same company name everywhere'] },
      { heading: 'What has little effect', paragraphs: ['An llms.txt file does no harm, but we know of no solid evidence that it changes recommendations. Extra schema helps machines read facts you already show, and it cannot create a reputation.', 'Calling yourself the best on your own site is weak evidence too. Some engines say so to the user.'] },
      { heading: 'What to do this month', paragraphs: ['Ask three engines which company they would hire in your category. List the sources they show. Then compare that list with places where you already appear.'], bullets: ['Correct profiles that describe you wrongly', 'Request a place on lists where you honestly belong', 'Publish the facts that competitors leave out', 'Ask two happy clients for a public review'], callout: { label: 'Honest entries last longer', text: 'Send a list author facts they can check in one minute, including your limits. It is easier to accept and harder to remove.' } },
    ],
    table: {
      title: 'What you can and cannot influence',
      headers: ['Factor', 'Your influence', 'How'],
      rows: [
        ['Facts on your site', 'Full', 'Prices, audience and services in plain text'],
        ['Profiles and directories', 'High', 'Claim them and keep them equal'],
        ['Lists by other people', 'Some', 'Ask, with accurate information'],
        ['Community opinion', 'Little', 'Do good work and take part openly'],
        ['Training data', 'Almost none', 'Be mentioned over time'],
      ],
    },
    faqs: [
      { question: 'Can I pay ChatGPT to recommend my company?', answer: 'You cannot buy a place in the answer itself. OpenAI sells ads in some versions of ChatGPT, and those are labelled and separate from the answer.' },
      { question: 'Does an llms.txt file help AI recommend me?', answer: 'We have seen no solid evidence that it does. It is quick to add and harmless, so treat it as an extra.' },
      { question: 'Why does AI recommend my competitor and not me?', answer: 'Usually because more independent pages connect them with the category, or because their price and audience are easier to read. Check the cited sources to see which one it is.' },
    ],
    sources: [SRC.study],
    next: ['why-ai-recommends-your-competitors', 'ai-agencies-compared', 'do-you-need-llms-txt'],
    service: { label: 'See AI citations and entity building', to: '/services/aeo-geo/ai-citations-entity-building' },
  },
  {
    slug: 'technical-seo-geo-checklist-saas-agency-websites-2027',
    published: '2026-10-19',
    author: 'Hasin',
    title: 'Technical SEO checklist for AI search: 9 checks you can do in an hour',
    cover: 'Technical checks for AI search',
    description: 'Nine technical checks for Google and AI crawlers, with the exact way to test each one and the result you want to see. No paid tools.',
    keyword: 'technical SEO checklist for AI search',
    related: ['technical SEO for SaaS', 'AI crawler checklist', 'JavaScript SEO'],
    takeaways: [
      'Read your page without JavaScript first. Everything else depends on it.',
      'Check the firewall as well as robots.txt.',
      'Give every page its own title, canonical address and status code.',
      'Fix pages that earn money before you fix the rest.',
    ],
    sections: [
      { heading: 'Checks 1 to 3: can a crawler get in?', paragraphs: ['Start here. If a crawler is turned away, nothing later in the list matters.'], bullets: ['Open yoursite.com/robots.txt and look for “Disallow: /” under GPTBot, OAI-SearchBot, ClaudeBot or PerplexityBot', 'Ask your host or firewall provider for blocked bot requests in the last week', 'Request a page from the command line, as below. You want a 200, not a 403'], code: 'curl -I -A "Mozilla/5.0 (compatible; GPTBot/1.2)" https://yoursite.com/pricing' },
      { heading: 'What we saw on 100 SaaS sites', paragraphs: [`We ran similar checks on 100 well-known B2B SaaS sites on ${CHECKED}. Only 4 of 97 blocked an AI crawler in robots.txt, but four home pages refused our script outright.`, 'The bigger gap was prices. On 22 of 94 pricing pages there was no currency amount in the plain HTML.'] },
      { heading: 'Checks 4 to 6: can it read the page?', paragraphs: ['Many AI crawlers read the first HTML they receive and do not run your scripts. A page that looks finished in your browser may be empty to them.'], bullets: ['Choose “View page source” and search for a sentence from the middle of the page', 'Search the source of your pricing page for the price itself', 'Look for one h1 and for headings that say what follows'], callout: { label: 'If the text is missing', text: 'Your site is probably drawn in the browser. Ask your developer for server rendering or pre-rendering, and begin with your pricing and service pages.' } },
      { heading: 'Checks 7 to 9: does it know which page is which?', paragraphs: ['Sites built as a single app often repeat one set of details on every page. Search engines may then treat different pages as copies.'], bullets: ['Compare the title and canonical address of three pages. Each should point to itself', 'Open a made-up address on your site. It should return a 404, not your home page', 'Check that sitemap.xml lists your newest page, with a date that is true'] },
      { heading: 'What to fix first', paragraphs: ['Sort by money, not by the number of warnings. A blocked pricing page is urgent. A missing image description on a post from 2022 can wait.', 'Repair one template and you may fix two hundred pages at once, so look for the shared cause.'] },
      { heading: 'What we would leave for later', paragraphs: ['Perfect speed scores, more schema types and an llms.txt file are fine projects once the nine checks pass. None of them will rescue a page that crawlers cannot read.'] },
    ],
    table: {
      title: 'The nine checks',
      headers: ['Check', 'Good result', 'Common cause of failure'],
      rows: [
        ['1. robots.txt', 'Search crawlers allowed', 'A rule copied from a template'],
        ['2. Firewall', 'No blocked AI crawlers', 'A default bot setting'],
        ['3. Status code', '200 on real pages', 'Bot protection'],
        ['4. Text in source', 'Your sentence is there', 'Page drawn in the browser'],
        ['5. Price in source', 'The number is there', 'Price loaded by a script'],
        ['6. Headings', 'One h1, clear h2s', 'Headings used for style'],
        ['7. Title and canonical', 'Unique, points to itself', 'One shared template'],
        ['8. Missing pages', '404', 'Everything returns the home page'],
        ['9. Sitemap', 'New pages, true dates', 'File written by hand'],
      ],
    },
    faqs: [
      { question: 'Do AI crawlers run JavaScript?', answer: 'Google does. Many AI crawlers have been seen to read only the first HTML response, so put important text there.' },
      { question: 'How often should I repeat these checks?', answer: 'After every redesign or change of host, and otherwise once a quarter.' },
      { question: 'Does a React website rank badly?', answer: 'Not because of React. The problem is sending an empty page and filling it in later. Pre-rendering or server rendering solves that.' },
    ],
    sources: [SRC.data],
    next: ['b2b-saas-ai-readability-study', 'which-ai-crawlers-to-allow', 'write-pages-ai-can-quote'],
    service: { label: 'See technical SEO', to: '/services/seo/technical-seo' },
  },
  {
    slug: 'structuring-b2b-content-google-and-ai-assistants-cite',
    published: '2026-10-18',
    author: 'Sadman Jarif',
    title: 'Five B2B pages worth writing before another blog post',
    cover: 'Five pages before a blog post',
    description: 'The five page types buyers and AI assistants look for when they compare vendors, what to put on each one and how to know it is finished.',
    keyword: 'B2B content for AI search',
    related: ['comparison pages', 'B2B pricing page content', 'content AI assistants cite'],
    takeaways: [
      'Write pricing, comparison, “who it is for”, method and proof pages first.',
      'Each page should help somebody decide, not only learn.',
      'Say who should not buy. It makes everything else believable.',
      'Give each page an owner and a date for its next check.',
    ],
    sections: [
      { heading: 'Why these pages come first', paragraphs: ['General articles compete with thousands of others, and an AI can answer most of them without you. A question about your price, your limits or your method is different. Only you hold the facts.', 'These pages also help on a sales call, so the time is not lost if search is slow.'] },
      { heading: '1. A pricing page with numbers', paragraphs: ['Give the price, the minimum term and what is included. If every project is quoted, publish a starting price and two examples with their cost.', 'Without a number, a buyer or an AI will use one from somewhere else.'] },
      { heading: '2. A fair comparison', paragraphs: ['Compare yourself with the option people really consider, which may be a spreadsheet or a new hire. Use facts from the other company’s own site, link to them and add the date.', 'Include a section on when the other choice is better. If you cannot write one, you do not know the alternative well enough yet.'] },
      { heading: '3. Who it is for, and who it is not for', paragraphs: ['Describe one customer: size, industry, tools and the moment they start looking. Then list three situations where you would say no.', 'An assistant that has to match a buyer’s details with a vendor needs exactly this page.'] },
      { heading: '4. How you work', paragraphs: ['Explain the steps, the people, the time and what you need from the client. Add the limits of your method.', 'Competitors can copy a slogan in a minute. It takes longer to copy a method you have described in detail.'] },
      { heading: '5. Proof with a before and an after', paragraphs: ['State the starting point, what changed, the result and the period. Add the client’s name, with permission. If you have no numbers yet, show the work itself and say so plainly.'], callout: { label: 'Never fill the gap', text: 'Do not invent a figure or a quote because the page looks empty. One false claim makes a buyer doubt the true ones.' } },
      { heading: 'Then plan the articles', paragraphs: ['Once the five exist, write articles that lead to them. Each article should answer one question from a real sales call and link to the page that helps the reader decide.'] },
    ],
    table: {
      title: 'The five pages and when each is finished',
      headers: ['Page', 'The question it answers', 'Finished when it has'],
      rows: [
        ['Pricing', 'What will this cost me?', 'A number, a term and what is included'],
        ['Comparison', 'Why you and not them?', 'Sources, a date and a case for the other side'],
        ['Who it is for', 'Is this for a company like mine?', 'One clear customer and three exclusions'],
        ['Method', 'What will you really do?', 'Steps, people, time and limits'],
        ['Proof', 'Has it worked before?', 'A start, an end and a period'],
      ],
    },
    faqs: [
      { question: 'How long should these pages be?', answer: 'Long enough to answer the question and no longer. A pricing page may need 300 words and a comparison 900.' },
      { question: 'Is it risky to name competitors?', answer: 'Keep to facts from their own public pages, link to them, add the date and correct mistakes quickly. Avoid opinions about their quality. If you are unsure about the law in your country, ask a lawyer.' },
      { question: 'Should AI write them?', answer: 'It can help with structure and editing. The facts, prices and opinions have to come from you, because they are the reason to read the page.' },
    ],
    next: ['write-pages-ai-can-quote', 'how-much-does-aeo-cost', 'ai-agencies-compared'],
    service: { label: 'See content strategy', to: '/services/content-authority/content-strategy' },
  },
];

const NEW_DATE = '2026-12-29';
const toId = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const label = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
const words = (g: Guide) =>
  [g.description, ...g.takeaways, ...g.sections.flatMap((s) => [s.heading, ...s.paragraphs, ...(s.bullets ?? []), s.callout?.text ?? '']), ...g.table.rows.flat(), ...g.faqs.flatMap((f) => [f.question, f.answer])]
    .join(' ')
    .split(/\s+/).length;

export const GUIDE_BLOG_POSTS: BlogPost[] = GUIDES.map((g) => {
  const isoDate = g.published ?? NEW_DATE;
  return {
    id: `guide-${g.slug}`,
    slug: g.slug,
    category: g.category ?? 'AI Search & GEO',
    date: label(isoDate),
    isoDate,
    updatedIso: g.published ? NEW_DATE : undefined,
    title: g.title,
    metaTitle: `${g.title.length > 50 ? g.cover : g.title} | HeyDots`,
    metaDescription: g.description,
    targetKeyword: g.keyword,
    secondaryKeywords: g.related,
    author: { name: g.author ?? 'Sadman Jarif', role: 'HeyDots' },
    image: `/assets/social/${g.slug}.jpg`,
    coverTitle: g.cover,
    accent: 'violet',
    heroStat: '',
    excerpt: g.description,
    readTime: `${Math.max(2, Math.round(words(g) / 210))} min read`,
    keyTakeaways: g.takeaways,
    next: g.next,
    sections: g.sections.map((s) => ({ ...s, id: toId(s.heading) })),
    comparisonTable: { ...g.table, subtitle: '' },
    faqs: g.faqs,
    sources: g.sources,
    service: g.service,
    body: g.sections.flatMap((s) => s.paragraphs),
  };
});
