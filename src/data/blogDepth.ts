import type { BlogSection } from './blogTypes';

interface Depth {
  /** Visual step guide shown after the first section. */
  figure: { title: string; steps: { title: string; body: string }[] };
  /** Longer sections added before the closing section. */
  sections: Omit<BlogSection, 'id'>[];
  /** Related guides, by slug. */
  next: string[];
}

export const BLOG_DEPTH: Record<string, Depth> = {
  'how-to-check-if-chatgpt-recommends-your-brand': {
    figure: {
      title: 'The check in five steps',
      steps: [
        { title: 'Collect', body: 'Ten questions from real sales calls' },
        { title: 'Ask', body: 'Three times each, in a fresh chat' },
        { title: 'Record', body: 'Names, order, sources and errors' },
        { title: 'Compare', body: 'Repeat in the other engines' },
        { title: 'Fix', body: 'Three questions first' },
      ],
    },
    sections: [
      {
        heading: 'A worked example',
        paragraphs: [
          'Imagine you sell booking software to physiotherapy clinics. You ask “What is the best booking software for a physio clinic with five staff?” three times in ChatGPT.',
          'In the first answer you are not mentioned. In the second you are fourth. In the third you are missing again. Two competitors appear in all three. Your score for this question is one out of three, with an average position of four.',
          'Now look at the links. If both competitors have a page written for physio clinics and you have one general page for “health businesses”, you already know what to write first.',
        ],
      },
      {
        heading: 'Score it so you can compare months',
        paragraphs: ['A simple score makes the next check useful. For each question, count how many tries named you and divide by the number of tries. Then average the result across all questions in one engine.'],
        bullets: [
          'Mention rate: how often you are named at all.',
          'First-place rate: how often you are the first name.',
          'Citation rate: how often one of your own pages is linked.',
          'Error count: how many answers contain something false about you.',
        ],
        callout: { label: 'Keep the raw answers', text: 'Save the full text of each answer with its date. When a number moves, you will want to read what changed.' },
      },
      {
        heading: 'Mistakes that spoil the result',
        paragraphs: ['Most bad checks fail for one of these reasons.'],
        bullets: [
          'Using a signed-in account that already knows where you work.',
          'Asking leading questions, such as “Why is Brand X the best?”',
          'Changing the wording between months.',
          'Checking one engine and assuming the others agree.',
          'Testing from one country when your buyers are in another.',
        ],
      },
    ],
    next: ['why-ai-recommends-your-competitors', 'first-90-days-of-aeo'],
  },
  'which-ai-crawlers-to-allow': {
    figure: {
      title: 'How to decide, bot by bot',
      steps: [
        { title: 'Is it a search bot?', body: 'Allow it if you want to be cited' },
        { title: 'Is it a user bot?', body: 'Allow it, a real person asked' },
        { title: 'Is it a training bot?', body: 'Your choice, it does not affect search' },
        { title: 'Is the page private?', body: 'Use a login, not robots.txt' },
      ],
    },
    sections: [
      {
        heading: 'How to test that a bot can get in',
        paragraphs: [
          'Reading your robots.txt is not enough. You need to see what the server sends back. From a terminal, request your page with the bot name as the user agent and look at the first line of the reply. A 200 is good. A 403 or a challenge page means something is blocking it.',
          'This test shows you simple rules based on the name. Some firewalls also check the IP address, so a pass here is a good sign but not proof. Your server logs are the final word.',
        ],
        code: `curl -I -A "OAI-SearchBot" https://www.yoursite.com/pricing
curl -I -A "PerplexityBot" https://www.yoursite.com/pricing`,
      },
      {
        heading: 'How rules are read, and a common trap',
        paragraphs: [
          'A crawler follows the group that names it. It ignores the general group once it finds its own. So if your general group blocks /admin/ and you then add a group for GPTBot that only says “Allow: /”, you have just opened /admin/ to GPTBot.',
          'Repeat your private paths in every named group. It looks untidy and it is correct.',
        ],
        callout: { label: 'robots.txt is public', text: 'Never list a secret address in it. Anyone can read the file, and it does not lock anything.' },
      },
      {
        heading: 'What about blocking everything?',
        paragraphs: [
          'Some publishers block all AI bots because their content is the product. That is a fair decision when people pay to read. For a company that sells a product or a service, being absent usually costs more than being read.',
          'A middle path works for many sites: allow search and user bots everywhere, and keep training bots out of the few pages that hold original research.',
        ],
      },
    ],
    next: ['do-you-need-llms-txt', 'write-pages-ai-can-quote'],
  },
  'seo-vs-aeo-vs-geo': {
    figure: {
      title: 'One question, three jobs',
      steps: [
        { title: 'SEO', body: 'Your page is found for “clinic booking software”' },
        { title: 'AEO', body: 'Your page answers “How much does it cost?”' },
        { title: 'GEO', body: 'Your brand is named for “Which one suits five staff?”' },
      ],
    },
    sections: [
      {
        heading: 'The same page, improved three ways',
        paragraphs: ['Take a pricing page that only says “Contact us for a quote”. Here is what each kind of work changes.'],
        bullets: [
          'SEO gives it a clear title, a fast load and links from the pages that mention price.',
          'AEO adds a direct answer near the top: what plans cost, and what makes the price go up.',
          'GEO makes the price match what review sites and directories say, and explains who each plan is for.',
        ],
      },
      {
        heading: 'What to measure for each',
        paragraphs: [
          'Do not judge all three by traffic. SEO can be read in Search Console and analytics. AEO shows up as answers where your page is the source. GEO needs a set of test questions that you repeat over time.',
          'Bring them together at the end. The number that matters to the business is the same for all: good enquiries, and where those people say they found you.',
        ],
      },
      {
        heading: 'Common myths',
        paragraphs: ['A few ideas come up in almost every first call.'],
        bullets: [
          '“AI only reads the top result.” It often uses several sources, including pages that do not rank first.',
          '“You need special AI markup.” Google says you do not for its AI features.',
          '“More pages means more mentions.” Ten thin pages rarely beat one clear one.',
          '“It is a one-time project.” Answers change as competitors publish, so check regularly.',
        ],
      },
    ],
    next: ['how-to-choose-an-aeo-agency', 'write-pages-ai-can-quote'],
  },
  'do-you-need-llms-txt': {
    figure: {
      title: 'Three files, three different jobs',
      steps: [
        { title: 'robots.txt', body: 'Says which bots may open which pages' },
        { title: 'sitemap.xml', body: 'Lists every page you want found' },
        { title: 'llms.txt', body: 'Explains your company and key pages in plain text' },
      ],
    },
    sections: [
      {
        heading: 'What a good one looks like',
        paragraphs: [
          'The best files read like a note to a new colleague. They say what the company does in one sentence, then point to the pages that hold the facts. They do not try to persuade.',
          'Ours follows this pattern. You can open it at www.heydots.com/llms.txt and copy the structure.',
        ],
        bullets: ['Name and one-sentence summary', 'Main pages, each with a short note', 'Prices as they appear on the site', 'What you do not offer, or cannot promise', 'How to contact you'],
      },
      {
        heading: 'Mistakes we see often',
        paragraphs: ['A weak file can create the confusion it was meant to remove.'],
        bullets: [
          'Prices or services that no longer match the website.',
          'Hundreds of links with no notes, which is only a second sitemap.',
          'Marketing lines such as “the world’s leading platform”.',
          'Links that redirect or return an error.',
        ],
        callout: { label: 'Build it from your data', text: 'If your site has a list of services and prices in code, generate the file from it. Then the two cannot drift apart.' },
      },
      {
        heading: 'How to know if anyone reads it',
        paragraphs: ['Search your server logs for requests to /llms.txt and see which user agents ask for it. On many sites the answer is almost none. That is useful to know before you spend more time on it.'],
      },
    ],
    next: ['which-ai-crawlers-to-allow', 'write-pages-ai-can-quote'],
  },
  'why-ai-recommends-your-competitors': {
    figure: {
      title: 'How a short list is made',
      steps: [
        { title: 'Understand', body: 'What does the buyer need?' },
        { title: 'Search', body: 'Which pages cover it?' },
        { title: 'Compare', body: 'Do the sources agree?' },
        { title: 'Name', body: 'Which few fit best?' },
      ],
    },
    sections: [
      {
        heading: 'Do a source review in 30 minutes',
        paragraphs: ['Pick one valuable question and ask it in an engine that shows its sources. Open each link and fill in a small table: who published it, which brands it names, what facts it gives, and whether you could be on it.'],
        bullets: [
          'Pages you own: improve them this week.',
          'Directories and profiles: update them today.',
          'Lists and reviews: contact the author with accurate facts.',
          'Forum threads: join in honestly, and say who you work for.',
        ],
      },
      {
        heading: 'What to do when a list leaves you out',
        paragraphs: [
          'Many “best tools” articles are updated every few months. Write to the author, keep it short and be useful. Say who your product suits, who it does not suit, what it costs, and offer access so they can try it.',
          'Do not ask for first place. Ask to be considered. Most writers can tell the difference, and the honest note gets more replies.',
        ],
      },
      {
        heading: 'When the competitor deserves it',
        paragraphs: ['Sometimes the answer is right. The other product has more reviews, better documentation or a feature you lack. No page will hide that for long.', 'Choose a question where you are the better answer. A smaller group of buyers who fit you well is worth more than fourth place in a crowded one.'],
        callout: { label: 'A good question to ask', text: 'For which buyer are we honestly the best choice? Build your next page for that person.' },
      },
    ],
    next: ['how-to-check-if-chatgpt-recommends-your-brand', 'write-pages-ai-can-quote'],
  },
  'how-to-track-traffic-from-ai-assistants': {
    figure: {
      title: 'Two paths from one answer',
      steps: [
        { title: 'They click', body: 'Analytics sees the assistant' },
        { title: 'They remember', body: 'They search for you later' },
        { title: 'They arrive', body: 'Analytics says Direct or Search' },
        { title: 'You ask', body: 'The form tells you the truth' },
      ],
    },
    sections: [
      {
        heading: 'Compare quality, not only volume',
        paragraphs: [
          'Once the channel exists, do not stop at sessions. Compare how these visitors behave with visitors from normal search. Look at how many reach a pricing page, how many contact you, and how many become customers.',
          'The group will be small at first, so be patient. Ten visits cannot tell you anything about a conversion rate. Look at a full quarter before you draw a conclusion.',
        ],
      },
      {
        heading: 'Pass the answer into your CRM',
        paragraphs: ['A form answer that stays in an inbox is soon forgotten. Save it as its own field on the contact and keep the original words. When a deal closes, you can look back and see how it began.'],
        bullets: [
          'One field for the source your analytics recorded.',
          'One field for what the person wrote.',
          'One monthly look at both, for open and closed deals.',
        ],
      },
      {
        heading: 'What to tell your manager',
        paragraphs: [
          'Be open about the limits. You can say: “Analytics shows a small number of visits from AI assistants. More people tell us they found us that way. Our test questions show we are named more often than last quarter.”',
          'That is three separate signs pointing the same way. It is a stronger case than one large number nobody can explain.',
        ],
        callout: { label: 'Privacy', text: 'Tell people why you ask, and do not collect more than you need. Check the rules that apply where your visitors live.' },
      },
    ],
    next: ['how-to-check-if-chatgpt-recommends-your-brand', 'what-to-do-when-ai-sends-you-a-lead'],
  },
  'write-pages-ai-can-quote': {
    figure: {
      title: 'The shape of the page',
      steps: [
        { title: 'Answer', body: 'Two sentences at the top' },
        { title: 'Explain', body: 'One idea in each section' },
        { title: 'Prove', body: 'Facts, limits and examples' },
        { title: 'Compare', body: 'A short table' },
        { title: 'Finish', body: 'Real questions, short answers' },
      ],
    },
    sections: [
      {
        heading: 'A full before and after',
        paragraphs: [
          'Before: “Our innovative platform empowers clinics of all sizes to unlock efficiency and deliver outstanding patient experiences.”',
          'After: “Brightdesk is booking software for clinics with 5 to 50 staff. It handles appointments, reminders and rotas, and costs from $9 per user each month. It is not a good fit for hospitals.”',
          'The second version is no longer than the first. It names the product, the customer, the job, the price and the limit. Any of those facts can be lifted into an answer. (Brightdesk is an invented example.)',
        ],
      },
      {
        heading: 'Pages worth writing first',
        paragraphs: ['You do not need a hundred articles. For most companies these pages answer the questions that come just before a decision.'],
        bullets: [
          'Pricing, with what changes the price.',
          'You compared with your two most common alternatives.',
          'One page for each main type of customer.',
          'How setup works, step by step, with a realistic time.',
          'What you do not do.',
        ],
      },
      {
        heading: 'Keep it true over time',
        paragraphs: [
          'An old page with last year’s price will be quoted just as happily as a new one. Give every important page an owner and a review date. When a fact changes, change it everywhere on the same day.',
          'Show the date of the last real update. Do not change the date if nothing else changed.',
        ],
        callout: { label: 'Read it aloud', text: 'If you run out of breath, the sentence is too long. If you feel silly saying it, a customer will feel the same reading it.' },
      },
    ],
    next: ['seo-vs-aeo-vs-geo', 'why-ai-recommends-your-competitors'],
  },
  'first-90-days-of-aeo': {
    figure: {
      title: 'The plan at a glance',
      steps: [
        { title: 'Measure', body: 'Weeks 1–2' },
        { title: 'Unblock', body: 'Weeks 2–4' },
        { title: 'Improve', body: 'Weeks 4–8' },
        { title: 'Earn proof', body: 'Weeks 8–12' },
        { title: 'Check again', body: 'Week 12' },
      ],
    },
    sections: [
      {
        heading: 'Who needs to be involved',
        paragraphs: ['The work is small, but it touches several jobs. Name one person for each part before you begin.'],
        bullets: [
          'An owner who decides and keeps the dates.',
          'Someone who talks to customers and knows their questions.',
          'A writer who can be clear and check facts.',
          'A developer for a few days, mostly in the first month.',
          'One person who can approve changes quickly.',
        ],
        callout: { label: 'The usual delay', text: 'Approval. If a page waits three weeks for a yes, the plan slips by three weeks. Agree on a two-day limit.' },
      },
      {
        heading: 'How to choose the first three pages',
        paragraphs: [
          'Give each candidate page a score from one to three for three things: how close the reader is to buying, how weak the page is now, and how often the question comes up. Add the numbers and start at the top.',
          'It is a rough method, and that is fine. The goal is to stop debating and start with pages that matter.',
        ],
      },
      {
        heading: 'If the second check looks no better',
        paragraphs: ['It happens, and it does not always mean failure. Work through these in order.'],
        bullets: [
          'Is the new page live, indexed and readable without JavaScript?',
          'Did you ask exactly the same questions, enough times?',
          'Do outside sources still tell the old story?',
          'Did a competitor publish something stronger?',
          'Was the question ever a good fit for you?',
        ],
      },
    ],
    next: ['how-to-check-if-chatgpt-recommends-your-brand', 'how-to-choose-an-aeo-agency'],
  },
  'how-to-choose-an-aeo-agency': {
    figure: {
      title: 'A fair way to choose',
      steps: [
        { title: 'Shortlist', body: 'Three agencies at most' },
        { title: 'Ask', body: 'The same nine questions' },
        { title: 'Check', body: 'Speak to one past client' },
        { title: 'Start', body: 'One first term, then review' },
      ],
    },
    sections: [
      {
        heading: 'What good answers sound like',
        paragraphs: ['You are listening for detail. A strong answer names a page, a date or a limit.'],
        bullets: [
          'Weak: “We will boost your AI presence.” Strong: “In month one we rewrite your pricing page and two comparison pages.”',
          'Weak: “We use advanced tools.” Strong: “We run each question several times, because answers vary.”',
          'Weak: “Results are guaranteed.” Strong: “We cannot promise a mention. Here is what we do commit to.”',
        ],
      },
      {
        heading: 'What it costs, and why prices differ',
        paragraphs: [
          'Prices vary because the work does. A low monthly fee usually covers a tool and a report. A higher one should cover research, writing, technical changes and outreach.',
          'Our own monthly plans start at $5,000 with a 90-day first term. If that is more than you want to spend, doing the first steps yourself is better than paying a little for something that changes nothing.',
        ],
        callout: { label: 'Compare like with like', text: 'Ask each agency to list what will be finished each month. Then compare the lists, not only the prices.' },
      },
      {
        heading: 'What to put in the contract',
        paragraphs: ['Keep it short, and make sure it covers these points.'],
        bullets: [
          'What is delivered each month.',
          'You own the content, code and accounts.',
          'How either side can end the agreement after the first term.',
          'Who approves work, and how quickly.',
          'Permission before your name or numbers are used publicly.',
        ],
      },
    ],
    next: ['first-90-days-of-aeo', 'seo-vs-aeo-vs-geo'],
  },
  'what-to-do-when-ai-sends-you-a-lead': {
    figure: {
      title: 'From question to call',
      steps: [
        { title: 'Answer', body: 'The exact question, first line' },
        { title: 'Check fit', body: 'Two or three questions' },
        { title: 'Offer a time', body: 'A real slot, not a form' },
        { title: 'Hand over', body: 'With the full conversation' },
      ],
    },
    sections: [
      {
        heading: 'A reply you can copy',
        paragraphs: [
          '“Hi Sam, yes, we send SMS reminders in Germany. They are included in the $19 plan. With 30 staff you would need that plan. Setup usually takes about a week. Would Thursday at 10:00 or Friday at 14:00 suit you for a short call? If you would rather try it first, here is the link.”',
          'It answers the question, gives the price, says what to expect and offers two choices. It could come from a person or an agent, and it treats the reader as someone who has already done their homework.',
        ],
      },
      {
        heading: 'Set the limits for your agent',
        paragraphs: ['Write these rules in plain language before launch, then test the agent against each one.'],
        bullets: [
          'It may quote listed prices, and never invent a discount.',
          'It may book, move and cancel calls.',
          'It must hand over complaints, legal questions and anything about personal health.',
          'It must hand over when someone asks for a person, the first time they ask.',
          'It must say “I do not know” when the answer is not in its documents.',
        ],
        callout: { label: 'Test it like a difficult customer', text: 'Ask about a feature you do not have. Ask for 50 per cent off. Switch language halfway. Fix what goes wrong before a real buyer finds it.' },
      },
      {
        heading: 'What to measure in the first month',
        paragraphs: ['Four numbers are enough to see whether it is working.'],
        bullets: ['Time to first reply, day and night.', 'Share of conversations that needed a person.', 'Calls booked, and how many people turned up.', 'Wrong answers found when you read a sample each week.'],
      },
    ],
    next: ['how-to-track-traffic-from-ai-assistants', 'first-90-days-of-aeo'],
  },
};
