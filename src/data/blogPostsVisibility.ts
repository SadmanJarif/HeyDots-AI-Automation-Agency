import { BLOG_DEPTH } from './blogDepth';
import { BLOG_DEPTH_MORE } from './blogDepthMore';
import type { BlogPost, BlogSection } from './blogTypes';

type Section = Omit<BlogSection, 'id'>;

interface Article {
  slug: string;
  title: string;
  cover: string;
  description: string;
  keyword: string;
  related: string[];
  takeaways: string[];
  sections: Section[];
  table?: { title: string; headers: string[]; rows: string[][] };
  faqs: { question: string; answer: string }[];
  sources?: { label: string; url: string }[];
  service: { label: string; to: string };
}

const ARTICLES: Article[] = [
  {
    slug: 'how-to-check-if-chatgpt-recommends-your-brand',
    title: 'How to check if ChatGPT recommends your brand',
    cover: 'Does ChatGPT recommend you?',
    description: 'A simple check you can do in an hour: which questions to ask, how to run them fairly, and how to read what comes back.',
    keyword: 'check if ChatGPT recommends my brand',
    related: ['AI visibility test', 'brand mentions in ChatGPT', 'AI search audit'],
    takeaways: [
      'Ask the questions a buyer would ask, not questions with your brand name in them.',
      'Run each question more than once. Answers change from one try to the next.',
      'Write down who is named, in what order, and which pages are cited.',
      'Look for wrong facts as well as missing mentions. Both cost you deals.',
    ],
    sections: [
      {
        heading: 'Start with ten buyer questions',
        paragraphs: [
          'The most common mistake is asking ChatGPT about yourself. If you type your company name, it will talk about your company. That tells you nothing about the buyer who has never heard of you.',
          'Write ten questions that a real customer would ask before they know your name. Your sales calls and support inbox are the best place to find them.',
        ],
        bullets: [
          'Category: “What is the best booking software for a small clinic?”',
          'Problem: “How do I stop patients missing appointments?”',
          'Comparison: “Vendor A or Vendor B for a team of 30?”',
          'Alternative: “What can I use instead of Vendor A?”',
          'Price: “How much does clinic software cost per month?”',
        ],
      },
      {
        heading: 'Run them in a fair way',
        paragraphs: [
          'Use a fresh chat each time, and turn off memory or use a temporary chat. Otherwise the answer may lean on things you typed before.',
          'Ask each question at least three times. AI answers are not fixed, so one result is an anecdote. If you are named in two answers out of three, that is a useful number. If you are named once, it may be luck.',
          'Then repeat the same set in Gemini, Claude, Perplexity and Google AI Overviews. Each one reads different sources, and it is normal to do well in one and badly in another.',
        ],
      },
      {
        heading: 'Record four things for every answer',
        paragraphs: ['A plain spreadsheet is enough. One row for each answer, with these columns.'],
        bullets: [
          'Were you named? If so, in what position?',
          'Which competitors were named?',
          'Which pages were cited or linked?',
          'Was anything said about you wrong or out of date?',
        ],
        callout: {
          label: 'Do not skip the last column',
          text: 'A wrong price or an old product name can do more damage than no mention, because the buyer believes it and never asks you.',
        },
      },
      {
        heading: 'Read the pattern, not the single answer',
        paragraphs: [
          'If you are missing everywhere, engines probably do not understand what you sell. Start with your home page and main service pages.',
          'If you are named but rarely first, compare your page with the one that is cited. It often answers the question more directly, shows prices, or has more reviews behind it.',
          'If you only appear when your brand is in the question, you have a category problem. The engine knows you exist but does not connect you to the need.',
        ],
      },
      {
        heading: 'What to do next',
        paragraphs: [
          'Pick the three questions that matter most to your revenue and work on those first. Fix the page that should answer each one, then run the same questions again a few weeks later.',
          'Keep the wording of the questions identical every time. If you change them, you cannot compare the results.',
        ],
      },
    ],
    table: {
      title: 'What your result usually means',
      headers: ['What you see', 'Likely reason', 'First fix'],
      rows: [
        ['Never named', 'Engines are unsure what you sell', 'Rewrite the home page and main service page'],
        ['Named with wrong facts', 'Old or mixed information online', 'Correct your site, profiles and directories'],
        ['Named last', 'Others have clearer pages or more proof', 'Improve the page that answers the question'],
        ['Named only with your brand in the question', 'No link between you and the category', 'Publish comparison and use-case pages'],
      ],
    },
    faqs: [
      { question: 'How often should I repeat the check?', answer: 'Once a month is enough for most companies. Check again two to four weeks after you publish or change an important page.' },
      { question: 'Can I trust one answer?', answer: 'No. The same question can give different names a minute later. Look at how often you appear across several tries.' },
      { question: 'Do I need a paid tool?', answer: 'Not to begin. A spreadsheet and an hour will show you the main gaps. Tools help when you follow many questions every week.' },
    ],
    service: { label: 'See how we run this check', to: '/services/aeo-geo/ai-visibility-audit-tracking' },
  },
  {
    slug: 'which-ai-crawlers-to-allow',
    title: 'GPTBot, OAI-SearchBot, ClaudeBot: which AI crawlers should you allow?',
    cover: 'Which AI bots should you let in?',
    description: 'Blocking the wrong bot can remove you from AI answers. Here is what each crawler does and a robots.txt you can copy.',
    keyword: 'AI crawlers robots.txt',
    related: ['GPTBot', 'OAI-SearchBot', 'ClaudeBot', 'PerplexityBot'],
    takeaways: [
      'Training bots and search bots are different. You can allow one and block the other.',
      'OAI-SearchBot decides whether you can appear in ChatGPT search. GPTBot does not.',
      'Google-Extended does not control AI Overviews. Normal Googlebot access does.',
      'Check your firewall too. Many sites block AI bots there without knowing it.',
    ],
    sections: [
      {
        heading: 'There are three kinds of AI bot',
        paragraphs: ['Most confusion comes from treating all AI bots as one. They do three separate jobs.'],
        bullets: [
          'Training bots collect pages that may be used to train future models. GPTBot and ClaudeBot are examples.',
          'Search bots index pages so an assistant can find and cite them. OAI-SearchBot, Claude-SearchBot and PerplexityBot do this.',
          'User bots open a page because a person asked for it just now. ChatGPT-User, Claude-User and Perplexity-User do this.',
        ],
      },
      {
        heading: 'What happens when you block each one',
        paragraphs: [
          'OpenAI treats GPTBot and OAI-SearchBot as separate settings. Sites that opt out of OAI-SearchBot are not shown in ChatGPT search answers, although they can still appear as plain links. Blocking only GPTBot keeps you out of training, and leaves search alone.',
          'Anthropic works in a similar way. ClaudeBot is for training, Claude-SearchBot is for search, and Claude-User fetches pages for a person.',
          'User bots are less predictable. OpenAI and Perplexity both say robots.txt may not apply to fetches a person asked for. If you must keep a page private, put it behind a login.',
        ],
      },
      {
        heading: 'The Google exception',
        paragraphs: [
          'Google-Extended is a setting for how Google may use your content in some of its AI products. It does not control Google Search. AI Overviews use the normal search index, so what matters there is that Googlebot can reach your page and that you have not blocked snippets.',
        ],
      },
      {
        heading: 'A robots.txt you can start from',
        paragraphs: [
          'If you want to be found and recommended, allow the search and user bots. Whether to allow training bots is a business choice. Publishers often say no. Companies that want to be known usually say yes.',
        ],
        code: `# Can appear in AI search answers
User-agent: OAI-SearchBot
User-agent: ChatGPT-User
User-agent: Claude-SearchBot
User-agent: Claude-User
User-agent: PerplexityBot
Allow: /

# May be used for training. Change to Disallow if you prefer.
User-agent: GPTBot
User-agent: ClaudeBot
User-agent: Google-Extended
Allow: /

Sitemap: https://www.yoursite.com/sitemap.xml`,
      },
      {
        heading: 'Check the places robots.txt cannot see',
        paragraphs: ['A friendly robots.txt does not help if something else shuts the door. These three are worth ten minutes.'],
        bullets: [
          'Your firewall or CDN. Some have a “block AI bots” switch that may be on.',
          'Pages that need JavaScript. Many AI crawlers read only the first HTML, so important text should be in it.',
          'Your server logs. Search them for the bot names and look for 403 or 429 responses.',
        ],
      },
    ],
    table: {
      title: 'The main AI crawlers',
      headers: ['Bot', 'Company', 'Job', 'Block it and…'],
      rows: [
        ['OAI-SearchBot', 'OpenAI', 'Search', 'you drop out of ChatGPT search answers'],
        ['GPTBot', 'OpenAI', 'Training', 'your pages are not collected for training'],
        ['Claude-SearchBot', 'Anthropic', 'Search', 'you may be less visible in Claude'],
        ['ClaudeBot', 'Anthropic', 'Training', 'your pages are not collected for training'],
        ['PerplexityBot', 'Perplexity', 'Search', 'you may not be indexed or linked'],
        ['Google-Extended', 'Google', 'AI use setting', 'Google Search and AI Overviews do not change'],
      ],
    },
    faqs: [
      { question: 'Will blocking GPTBot remove me from ChatGPT?', answer: 'Not from ChatGPT search. That depends on OAI-SearchBot. Blocking GPTBot only tells OpenAI not to collect your pages for training.' },
      { question: 'How long does a robots.txt change take?', answer: 'OpenAI says its search systems can take about 24 hours to adjust. Others do not all publish a time, so allow a few days.' },
      { question: 'Are anthropic-ai and Claude-Web still used?', answer: 'They are older names that are no longer in Anthropic’s current list. Use ClaudeBot, Claude-SearchBot and Claude-User.' },
    ],
    sources: [
      { label: 'OpenAI: overview of OpenAI crawlers', url: 'https://developers.openai.com/api/docs/bots' },
      { label: 'Anthropic: web crawling and how to block it', url: 'https://support.claude.com/en/articles/8896518' },
      { label: 'Google: AI features and your website', url: 'https://developers.google.com/search/docs/appearance/ai-features' },
    ],
    service: { label: 'See our technical SEO service', to: '/services/seo/technical-seo' },
  },
  {
    slug: 'seo-vs-aeo-vs-geo',
    title: 'SEO, AEO and GEO: what is different, and what is just a new name',
    cover: 'SEO, AEO, GEO: what changes?',
    description: 'Three acronyms, one website. What each term means, where the work overlaps, and where to spend your time first.',
    keyword: 'SEO vs AEO vs GEO',
    related: ['answer engine optimization', 'generative engine optimization', 'AI SEO'],
    takeaways: [
      'SEO gets a page into results. AEO gets it used as the answer. GEO gets your brand named.',
      'Most of the groundwork is the same: clear pages, correct facts, trusted sources.',
      'The biggest change is what you measure.',
      'If your pages cannot be crawled, fix that before anything else.',
    ],
    sections: [
      {
        heading: 'Three short definitions',
        paragraphs: ['People use these terms loosely, so agree on the meaning before you buy a service.'],
        bullets: [
          'SEO (search engine optimization) helps your pages rank in search results so people click them.',
          'AEO (answer engine optimization) helps a page be picked as the direct answer to a question.',
          'GEO (generative engine optimization) helps tools like ChatGPT and Gemini describe your brand correctly and include it in a recommendation.',
        ],
      },
      {
        heading: 'What stays the same',
        paragraphs: [
          'Google’s own guidance says there is no special markup or file you need for its AI features. Pages that can be crawled, are useful and are easy to understand are still the base.',
          'So be careful with anyone who tells you to forget SEO. An engine cannot recommend a page it cannot read.',
        ],
      },
      {
        heading: 'What really changes',
        paragraphs: ['Four things are different enough to affect your plan.'],
        bullets: [
          'The question is longer. People give details such as budget, team size and tools they already use.',
          'The answer is a short list. Being eleventh was always poor. Now being fourth can mean you are not mentioned.',
          'Other websites matter more. Reviews, directories and forums shape how you are described.',
          'Clicks tell you less. A person can choose you without visiting your site first.',
        ],
      },
      {
        heading: 'Where to spend your time first',
        paragraphs: [
          'If important pages are not indexed or load badly, begin with technical SEO. If you rank well but are missing from AI answers, work on answer-first pages and on facts across other sites. If you are new and unknown, build a few strong comparison and use-case pages, then earn mentions.',
          'In most companies one small team can do all of this. Splitting it between three agencies usually means three people editing the same page.',
        ],
        callout: { label: 'A useful test', text: 'Ask what will be different on your website after the first month. If the answer is only a report, keep looking.' },
      },
    ],
    table: {
      title: 'Side by side',
      headers: ['', 'SEO', 'AEO', 'GEO'],
      rows: [
        ['Goal', 'Rank and get the click', 'Be the direct answer', 'Be named and described well'],
        ['Main work', 'Crawling, structure, links', 'Clear questions and answers', 'Facts, comparisons, outside sources'],
        ['What you track', 'Positions, clicks, leads', 'Answers won', 'Mentions, citations, share of answers'],
      ],
    },
    faqs: [
      { question: 'Is GEO replacing SEO?', answer: 'No. AI search still depends on pages that can be crawled and trusted. GEO adds new work and new ways to measure it.' },
      { question: 'Do I need a separate budget for each?', answer: 'Usually not. Plan the work by page and by buyer question. Most improvements help all three.' },
      { question: 'Does structured data help?', answer: 'Google says it is not required for its AI features, but it still recommends it for search results that support it. Make sure it matches what people see on the page.' },
    ],
    sources: [{ label: 'Google: optimizing for generative AI features on Search', url: 'https://developers.google.com/search/docs/fundamentals/ai-optimization-guide' }],
    service: { label: 'See our AEO/GEO service', to: '/services/aeo-geo' },
  },
  {
    slug: 'do-you-need-llms-txt',
    title: 'Do you need an llms.txt file? An honest answer',
    cover: 'Do you need llms.txt?',
    description: 'What llms.txt is, what it does not do, and how to write one in twenty minutes if you still want it.',
    keyword: 'llms.txt',
    related: ['llms.txt example', 'how to create llms.txt', 'AI readable website'],
    takeaways: [
      'llms.txt is a proposal, not a standard that all engines follow.',
      'Google says you do not need it for its AI search features.',
      'It is cheap to make, so it can be worth having. Just do it after the real work.',
      'Never treat it as a replacement for clear pages.',
    ],
    sections: [
      {
        heading: 'What it is',
        paragraphs: [
          'llms.txt is a plain text file at the root of your website. It is written in Markdown and gives a short description of your company with links to your most important pages. The idea is that a language model can read one clean file instead of guessing from menus and scripts.',
        ],
      },
      {
        heading: 'What it does not do',
        paragraphs: [
          'It does not give you a place in an AI answer. Google says site owners do not need to create AI text files to appear in its generative AI features. Other companies have not published a clear promise to use it in search either.',
          'It also does not control access. That is the job of robots.txt.',
        ],
        callout: { label: 'If someone sells it as a ranking trick', text: 'Ask which engine has confirmed that. We make these files too, but we tell clients they are a small extra.' },
      },
      {
        heading: 'When it is worth making',
        paragraphs: ['It takes little time and does no harm. It makes the most sense in these cases.'],
        bullets: [
          'You have documentation or an API that developers feed to coding assistants.',
          'Your site is large, and the pages that matter are hard to pick out.',
          'You want one place with correct facts: name, services, prices and contact.',
        ],
      },
      {
        heading: 'How to write one',
        paragraphs: ['Start with your name, add one sentence that a stranger would understand, then list your key pages with a short note for each. Keep it under a few screens.'],
        code: `# Your Company

> One sentence: what you sell and who it is for.

## Services
- [Service name](https://www.yoursite.com/service): what it does

## Pricing
- [Pricing](https://www.yoursite.com/pricing): plans from $99 a month

## Contact
- hello@yoursite.com`,
      },
      {
        heading: 'Do these first',
        paragraphs: ['If you have one free afternoon, spend it here instead.'],
        bullets: [
          'Make sure your main text is in the HTML and does not wait for JavaScript.',
          'Say what you sell, who it is for and what it costs on the page itself.',
          'Check that robots.txt and your firewall let AI search bots in.',
        ],
      },
    ],
    faqs: [
      { question: 'Where does the file go?', answer: 'At the root of your domain, so it opens at yoursite.com/llms.txt.' },
      { question: 'Is llms.txt the same as robots.txt?', answer: 'No. robots.txt tells bots what they may open. llms.txt is a reading guide with links and notes.' },
      { question: 'How often should I update it?', answer: 'Whenever prices, services or key pages change. A file with old facts is worse than no file.' },
    ],
    sources: [{ label: 'Google: optimizing for generative AI features on Search', url: 'https://developers.google.com/search/docs/fundamentals/ai-optimization-guide' }],
    service: { label: 'See our technical SEO service', to: '/services/seo/technical-seo' },
  },
  {
    slug: 'why-ai-recommends-your-competitors',
    title: 'Why AI recommends your competitors, and how to change it',
    cover: 'Why them and not you?',
    description: 'Six common reasons an AI answer names someone else, with a way to test each one and the fix that usually helps.',
    keyword: 'why AI recommends competitors',
    related: ['AI share of voice', 'AI search competitors', 'get recommended by AI'],
    takeaways: [
      'The best product does not always win. The clearest one often does.',
      'Look at the pages the answer cites. They show you what you are up against.',
      'Your own website is only half of the story. Other sites describe you too.',
      'Work on one question at a time.',
    ],
    sections: [
      {
        heading: '1. Your page does not say what you do',
        paragraphs: [
          'Read your home page as if you had never heard of the company. If the first lines talk about “transforming possibilities”, a machine has the same problem as a person: it cannot tell what you sell.',
          'Fix it with one plain sentence near the top. Say what it is, who it is for and what it replaces.',
        ],
      },
      {
        heading: '2. A competitor answers the question and you do not',
        paragraphs: ['People ask about price, setup time and who a tool is best for. If a competitor has a page for each and you have “contact us”, the answer will use theirs. Publish the page, even if the honest answer is “it depends”, and explain what it depends on.'],
      },
      {
        heading: '3. The internet disagrees about you',
        paragraphs: ['Your site may say one thing, an old directory another, and a review site a third. Search for your company and list every place that shows your name, price, location or category. Correct the ones you can.'],
      },
      {
        heading: '4. Nobody else talks about you',
        paragraphs: ['Engines look for agreement between sources. A few real reviews, a mention in an industry list or a useful post on a forum can matter more than another article on your own blog. Never pay for fake reviews. They are against the rules and easy to spot.'],
      },
      {
        heading: '5. The bots cannot read your site',
        paragraphs: ['Some sites block AI search crawlers in the firewall. Others load all their text with JavaScript, so a simple crawler sees an empty page. Turn off JavaScript in your browser and open your main page. If the text is gone, that is your first job.'],
      },
      {
        heading: '6. You are being compared in the wrong group',
        paragraphs: ['If you sell to small clinics but the engine files you under hospital software, you will lose every time. Add pages for the exact customer you want, and use the words they use.'],
        callout: { label: 'Start here', text: 'Take the one question you most want to win. Open every page the answer cites. Write down what those pages say that yours does not.' },
      },
    ],
    table: {
      title: 'Find your reason',
      headers: ['Test', 'If yes'],
      rows: [
        ['A friend cannot explain what you sell after ten seconds on your site', 'Reason 1'],
        ['The cited pages show prices or comparisons and yours does not', 'Reason 2'],
        ['Two websites show different facts about you', 'Reason 3'],
        ['You have few reviews or outside mentions', 'Reason 4'],
        ['Your page is blank without JavaScript', 'Reason 5'],
        ['You are named for customers you do not want', 'Reason 6'],
      ],
    },
    faqs: [
      { question: 'Can I ask ChatGPT to correct its answer?', answer: 'You can correct it in your own chat, but that does not change what other people see. Change the sources it reads.' },
      { question: 'How long does it take to see a change?', answer: 'It varies by engine and by question. We plan in 90-day terms, and nobody can promise a date or a position.' },
      { question: 'Should I write a page that compares me with competitors?', answer: 'Yes, if you are fair. Say where they are the better choice. Readers trust it more, and it gives engines a clear reason to name you for the right cases.' },
    ],
    service: { label: 'See how we build citations', to: '/services/aeo-geo/ai-citations-entity-building' },
  },
  {
    slug: 'how-to-track-traffic-from-ai-assistants',
    title: 'How to track visitors and leads from AI assistants',
    cover: 'Track visitors from AI',
    description: 'Your analytics shows only part of it. Set up a simple report for AI visits, then ask one question that catches the rest.',
    keyword: 'track traffic from ChatGPT',
    related: ['GA4 AI traffic', 'AI referral traffic', 'AI attribution'],
    takeaways: [
      'Analytics can only see visits that arrive with a referrer or a tag.',
      'Many people read an AI answer and later type your name. That shows as direct or brand search.',
      'One open question on your form fills most of the gap.',
      'Report the two numbers side by side. Do not add them together.',
    ],
    sections: [
      {
        heading: 'What analytics can see',
        paragraphs: [
          'When a person clicks a link in ChatGPT, Perplexity, Gemini or Copilot, the visit may carry the name of the site it came from. ChatGPT often adds a utm_source tag as well. Those visits can be counted.',
          'When a person reads the answer, closes the tab and searches for you a day later, nothing connects the two.',
        ],
      },
      {
        heading: 'Set up a channel in GA4',
        paragraphs: ['In GA4, open Admin, then Channel groups, and create a new group. Add a channel called “AI assistants” where the source matches this pattern, and place it above Referral.'],
        code: `chatgpt\\.com|openai\\.com|perplexity\\.ai|gemini\\.google\\.com|claude\\.ai|copilot\\.microsoft\\.com`,
      },
      {
        heading: 'Ask people how they found you',
        paragraphs: [
          'Add one field to your demo or contact form: “How did you hear about us?” Make it a text box, not a list. A list pushes people to the first option that looks right.',
          'Read the answers once a month and group them by hand. You will see “ChatGPT suggested you” from visitors your analytics filed under Direct.',
        ],
        callout: { label: 'Keep it optional', text: 'A required extra field can cost you leads. Most people who came from somewhere interesting are happy to say so.' },
      },
      {
        heading: 'Watch two supporting signals',
        paragraphs: ['Neither proves anything alone, but both help you read the trend.'],
        bullets: [
          'Brand searches in Google Search Console. A rise with no campaign behind it often means people heard of you somewhere else.',
          'Visits that land deep in the site, on a comparison or pricing page, with no other source.',
        ],
      },
      {
        heading: 'Put it in one small report',
        paragraphs: ['You need four lines a month: visits from AI assistants, leads from those visits, leads who said an AI tool sent them, and how often you were named in your set of test questions. If the last one goes up first and the others follow, the work is paying off.'],
      },
    ],
    table: {
      title: 'What each method catches',
      headers: ['Method', 'Catches', 'Misses'],
      rows: [
        ['Analytics channel', 'People who click a link in the answer', 'People who come back later'],
        ['Form question', 'People who remember and tell you', 'People who skip the field'],
        ['Brand search', 'Growing interest in your name', 'The reason behind it'],
        ['Test questions', 'Whether you are recommended', 'Whether anyone acted on it'],
      ],
    },
    faqs: [
      { question: 'Why is my AI traffic so low?', answer: 'Many answers give the reader enough to decide without a click. Low visits do not mean low influence, which is why the form question matters.' },
      { question: 'Can I see AI Overviews clicks in Search Console?', answer: 'Google includes them in the overall Web results in the Performance report. They count, but they are mixed in with normal search.' },
      { question: 'Should I add the form answers to analytics numbers?', answer: 'No. The same person can be in both. Show the two numbers next to each other.' },
    ],
    service: { label: 'See how we track AI visibility', to: '/services/aeo-geo/ai-visibility-audit-tracking' },
  },
  {
    slug: 'write-pages-ai-can-quote',
    title: 'How to write a page that AI can quote',
    cover: 'Write pages AI can quote',
    description: 'A page structure that works for people and for AI answers, with a before and after you can copy.',
    keyword: 'write content for AI search',
    related: ['content for AI answers', 'answer first writing', 'AI citations'],
    takeaways: [
      'Answer the question in the first two sentences, then explain.',
      'Give each section one job and a heading that says it.',
      'Use exact facts: numbers, limits, names and dates.',
      'Add something only you know. That is what gets quoted.',
    ],
    sections: [
      {
        heading: 'Put the answer first',
        paragraphs: [
          'Many pages warm up for three paragraphs before they say anything. A busy reader leaves, and a machine has to guess which sentence is the answer.',
          'Before: “In today’s fast-moving world, scheduling has become more important than ever.”',
          'After: “Clinic scheduling software costs between $9 and $40 per user each month. Small clinics rarely need the higher plans.”',
        ],
      },
      {
        heading: 'Make each section stand alone',
        paragraphs: ['An AI answer may use one paragraph from the middle of your page. If that paragraph says “as mentioned above, this makes it ideal”, it is useless on its own. Use the product name instead of “it” when you start a section, and keep one idea in each.'],
      },
      {
        heading: 'Swap adjectives for facts',
        paragraphs: ['“Fast setup” could mean anything. “Most clinics are live within a week” can be checked, compared and repeated.'],
        bullets: ['Who it is for, and who it is not for', 'What it costs, or what the price depends on', 'How long it takes', 'What it works with', 'Where it stops being a good choice'],
      },
      {
        heading: 'Add what only you know',
        paragraphs: [
          'If your page repeats ten others, there is no reason to cite yours. Use what you see at work: the question customers always ask, the step people get wrong, a number from your own projects.',
          'Interview the person in your company who talks to customers most. Thirty minutes gives you more than a week of reading competitors.',
        ],
        callout: { label: 'Be honest about numbers', text: 'Only publish figures you can explain. Say where they come from and how many cases are behind them.' },
      },
      {
        heading: 'Finish with a table and real questions',
        paragraphs: ['A small comparison table is easy to scan and easy to quote. Then add the three or four questions people really ask, and answer each in two or three sentences. Skip questions you invented to fit in a keyword.'],
      },
    ],
    table: {
      title: 'A quick check before you publish',
      headers: ['Ask yourself', 'Good sign'],
      rows: [
        ['Can I find the answer in five seconds?', 'It is in the first two sentences'],
        ['Does each heading say something?', 'You understand the page from headings alone'],
        ['Is there a fact nobody else has?', 'At least one, with its source'],
        ['Would a customer repeat this sentence?', 'It is short and has no jargon'],
      ],
    },
    faqs: [
      { question: 'Should I write differently for AI than for people?', answer: 'No. Google also says there is no need to rewrite content in a special way for AI. Clear writing works for both.' },
      { question: 'How long should the page be?', answer: 'As long as it takes to answer the question well. A short page with a clear answer beats a long one that hides it.' },
      { question: 'Can I use AI to write it?', answer: 'It can help with a first draft. Someone who knows the subject should add the facts, check every claim and cut the filler.' },
    ],
    service: { label: 'See our content service', to: '/services/content-authority' },
  },
  {
    slug: 'first-90-days-of-aeo',
    title: 'What the first 90 days of AEO should look like',
    cover: 'Your first 90 days of AEO',
    description: 'A week-by-week plan you can run yourself or use to check whether an agency is doing real work.',
    keyword: 'AEO plan first 90 days',
    related: ['AEO roadmap', 'AEO checklist', 'GEO strategy'],
    takeaways: [
      'Weeks 1 and 2 are for measuring. Do not change anything before you have a starting point.',
      'Fix access and facts before you write new pages.',
      'Improve three important pages well instead of thirty badly.',
      'Judge the work by what went live, then by what changed.',
    ],
    sections: [
      {
        heading: 'Weeks 1 and 2: get your starting point',
        paragraphs: ['Agree on 20 to 40 questions that buyers ask. Run them in the main engines and save every answer. This is the number you will compare against later, so do it before you touch the site.'],
        bullets: ['A list of buyer questions, sorted by value', 'Saved answers from each engine', 'A list of wrong facts', 'The pages that are cited instead of yours'],
      },
      {
        heading: 'Weeks 2 to 4: remove what blocks you',
        paragraphs: ['Check that search bots and AI search bots can open your pages. Make sure the text is in the HTML. Correct your name, prices and descriptions on your own site and on the profiles you control.'],
      },
      {
        heading: 'Weeks 4 to 8: fix the pages that matter',
        paragraphs: ['Choose the three to five pages closest to a sale. Put the answer first, add prices or what the price depends on, and include a fair comparison. Then create the one or two pages that are missing.'],
        callout: { label: 'A common mistake', text: 'Publishing twenty blog posts while the pricing page still says “contact us”. Start where the buyer decides.' },
      },
      {
        heading: 'Weeks 8 to 12: earn proof elsewhere',
        paragraphs: ['Ask happy customers for honest reviews. Update your directory listings. Offer a useful quote or some data to a trade publication. Answer questions in communities where your buyers spend time, and say who you are.'],
      },
      {
        heading: 'Week 12: ask the same questions again',
        paragraphs: ['Use the same wording and the same engines. Compare how often you are named, which pages are cited and which wrong facts are gone. Some questions will improve and others will not. Use that to choose the next three months.'],
      },
    ],
    table: {
      title: 'What should exist at each point',
      headers: ['By', 'You should have'],
      rows: [
        ['Day 14', 'Question list, saved answers, list of errors'],
        ['Day 30', 'Access problems fixed, facts corrected'],
        ['Day 60', 'Three to five key pages rewritten and live'],
        ['Day 90', 'New outside mentions and a second set of answers'],
      ],
    },
    faqs: [
      { question: 'Will I see results in 90 days?', answer: 'You should see finished work, and often some early movement. How fast an engine picks it up is not in anyone’s control.' },
      { question: 'Can I do this without an agency?', answer: 'Yes, if someone can give it a day or two each week. The hard part is finishing, not knowing what to do.' },
      { question: 'What does it cost with HeyDots?', answer: 'AEO/GEO Growth is $5,000 a month with a 90-day first term, then month to month. Larger plans are $7,500 and $9,500 a month.' },
    ],
    service: { label: 'See pricing', to: '/pricing' },
  },
  {
    slug: 'how-to-choose-an-aeo-agency',
    title: 'How to choose an AEO or GEO agency: 9 questions to ask',
    cover: '9 questions for your AEO agency',
    description: 'We are an agency, so read this with that in mind. These questions work on us as well.',
    keyword: 'how to choose an AEO agency',
    related: ['GEO agency', 'AI search agency', 'AEO services'],
    takeaways: [
      'Ask what will be live on your site after the first month.',
      'Walk away from anyone who guarantees a place in an AI answer.',
      'Check who does the work and who owns it.',
      'A good agency will tell you when you do not need one.',
    ],
    sections: [
      {
        heading: 'About the work',
        paragraphs: ['These three show you whether you are buying changes or reports.'],
        bullets: [
          '1. What will be different on our website after 30 days?',
          '2. Do you make the changes, or do you send us a list?',
          '3. Can we see an example of a page you improved, before and after?',
        ],
      },
      {
        heading: 'About measuring',
        paragraphs: ['AI answers vary, so a single screenshot proves nothing. A serious team can explain how it handles that.'],
        bullets: [
          '4. Which questions will you track, and who chooses them?',
          '5. How many times do you run each question?',
          '6. How will you connect this to leads, not only mentions?',
        ],
      },
      {
        heading: 'About trust',
        paragraphs: ['Get these in writing before you sign.'],
        bullets: [
          '7. What can you not promise?',
          '8. Who owns the content, code and accounts if we stop?',
          '9. Who will we speak to each week, and are they doing the work?',
        ],
        callout: { label: 'The answer that matters most', text: 'Question 7. Nobody controls what ChatGPT or Google says. If the answer is “nothing, we guarantee it”, end the call.' },
      },
      {
        heading: 'Warning signs',
        paragraphs: ['One of these is a reason to ask more. Two are a reason to leave.'],
        bullets: [
          'Guaranteed mentions or positions',
          'A plan built around one file or one kind of markup',
          'No questions about your customers on the first call',
          'Results shown without dates, sample size or client permission',
          'You cannot take your content with you',
        ],
      },
      {
        heading: 'When you do not need an agency',
        paragraphs: ['If you have a good writer, a developer who can help for a few days and someone to own the plan, try it yourself for a quarter. Bring in help if the work keeps getting pushed back, or if you have done the basics and cannot see why others are still named first.'],
      },
    ],
    faqs: [
      { question: 'How would HeyDots answer question 7?', answer: 'We cannot promise a mention, a position or a date. We commit to the work, the schedule, honest reports and your ownership of everything we make.' },
      { question: 'Should I hire a separate SEO agency too?', answer: 'Usually one partner is better. SEO, AEO and GEO change the same pages, and splitting them leads to conflicts.' },
      { question: 'How long should the first contract be?', answer: 'Long enough to publish and check again. About 90 days is reasonable. Be careful with a 12-month commitment before you have seen any work.' },
    ],
    service: { label: 'Ask us these questions', to: '/contact' },
  },
  {
    slug: 'what-to-do-when-ai-sends-you-a-lead',
    title: 'What to do when AI sends you a lead',
    cover: 'AI sent you a lead. Now what?',
    description: 'People who come from an AI answer have already compared you. Here is how to reply so the interest is not wasted.',
    keyword: 'leads from AI search',
    related: ['lead response', 'AI lead qualification', 'AI agents for sales'],
    takeaways: [
      'These visitors arrive with a shortlist and a specific question.',
      'Reply fast, and reply to what they asked.',
      'Let an AI agent handle the first answer, with clear limits.',
      'Always make it easy to reach a person.',
    ],
    sections: [
      {
        heading: 'They already know the basics',
        paragraphs: [
          'Someone who asked an assistant for “booking software for a 30-person clinic with SMS reminders” has told it their size, their need and often their budget. By the time they reach you, they want to confirm one or two things.',
          'A generic “Thanks for your interest, when can we schedule a discovery call?” sends them back to the other two names on the list.',
        ],
      },
      {
        heading: 'Answer the question first',
        paragraphs: ['Reply with the answer, then offer the next step. If they ask whether you support SMS in Germany, say yes or no in the first line. It sounds obvious, and it is rare.'],
      },
      {
        heading: 'Cover the hours you are closed',
        paragraphs: ['Many enquiries come in the evening or at the weekend. This is a good job for an AI agent, if you set it up with care.'],
        bullets: [
          'It answers only from documents you approved.',
          'It says so when it does not know.',
          'It asks two or three useful questions, not ten.',
          'It books a time in a real calendar.',
          'It passes the full conversation to your team.',
        ],
      },
      {
        heading: 'Decide what needs a person',
        paragraphs: ['Write the limits down before you switch anything on. Discounts, contracts, complaints and anything legal should go to a human. So should any message where the person asks for one.'],
        callout: { label: 'Tell people they are talking to an AI', text: 'Most do not mind if they get a good answer. They do mind finding out later.' },
      },
      {
        heading: 'Learn from what they ask',
        paragraphs: ['Every question is a clue about what your website does not say. If five people ask about data storage in a month, add it to the page. The next buyer gets the answer from the AI before they even arrive.'],
      },
    ],
    table: {
      title: 'Who should handle it?',
      headers: ['Message', 'AI agent', 'Person'],
      rows: [
        ['Opening hours, features, listed prices', 'Yes', 'Only if asked'],
        ['Booking or moving a call', 'Yes', 'Only if asked'],
        ['Discount or custom terms', 'Collects details', 'Decides'],
        ['Complaint', 'Says sorry and passes it on', 'Solves it'],
      ],
    },
    faqs: [
      { question: 'How fast should I reply?', answer: 'While the person is still looking, which often means minutes. If you cannot do that at night, let an agent answer and book the call.' },
      { question: 'Will an AI agent give wrong answers?', answer: 'It can, if it is free to guess. Limit it to approved documents, let it say “I do not know”, and read its conversations each week.' },
      { question: 'What does an agent like this cost?', answer: 'At HeyDots, a custom AI agent build starts at $3,000 one time. It is scoped and priced before we start.' },
    ],
    service: { label: 'See our AI agents service', to: '/services/ai-agents-automation/lead-qualification-follow-up' },
  },
];

/** Base article plus its longer sections, placed before the closing one. */
const fullSections = (a: Article): Section[] => {
  const last = a.sections.length - 1;
  return [...a.sections.slice(0, last), ...BLOG_DEPTH[a.slug].sections, ...BLOG_DEPTH_MORE[a.slug], a.sections[last]];
};

const words = (a: Article) =>
  [a.description, ...a.takeaways, ...fullSections(a).flatMap((s) => [s.heading, ...s.paragraphs, ...(s.bullets ?? []), s.callout?.text ?? '']), ...a.faqs.flatMap((f) => [f.question, f.answer])]
    .join(' ')
    .split(/\s+/).length;

const toId = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const VISIBILITY_BLOG_POSTS: BlogPost[] = ARTICLES.map((a) => ({
  id: `visibility-${a.slug}`,
  slug: a.slug,
  category: 'AI Search & GEO',
  date: 'Dec 28, 2026',
  isoDate: '2026-12-28',
  title: a.title,
  metaTitle: `${a.title.length > 50 ? a.cover : a.title} | HeyDots`,
  metaDescription: a.description,
  targetKeyword: a.keyword,
  secondaryKeywords: a.related,
  author: { name: 'HeyDots', role: 'AI search and automation' },
  image: `/assets/social/${a.slug}.jpg`,
  coverTitle: a.cover,
  accent: 'violet',
  heroStat: '',
  excerpt: a.description,
  readTime: `${Math.max(2, Math.round(words(a) / 210))} min read`,
  keyTakeaways: a.takeaways,
  figure: BLOG_DEPTH[a.slug].figure,
  next: BLOG_DEPTH[a.slug].next,
  sections: fullSections(a).map((s) => ({ ...s, id: toId(s.heading) })),
  comparisonTable: a.table ? { ...a.table, subtitle: '' } : undefined,
  faqs: a.faqs,
  sources: a.sources,
  service: a.service,
  body: fullSections(a).flatMap((s) => s.paragraphs),
}));
