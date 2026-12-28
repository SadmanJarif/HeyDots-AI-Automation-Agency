export interface ToolPageCopy {
  title: string;
  description: string;
  lines: [string, string];
  how: [string, string, string];
  aboutTitle: string;
  about: string[];
  tips: { title: string; body: string }[];
  faqs: { question: string; answer: string }[];
  guide: { label: string; to: string };
}

/** The words around each free tool. */
export const TOOL_PAGES: Record<string, ToolPageCopy> = {
  'ai-readiness-check': {
    title: 'Free AI Readiness Check: Can AI Read Your Site? | HeyDots',
    description: 'Enter your website and see if ChatGPT, Claude, Perplexity and Google can read it. Ten checks, a score and a clear fix list. Free, no sign-up.',
    lines: ['Can AI read', 'your website?'],
    how: ['Type your address and press the button.', 'We open your home page once, the way a crawler does.', 'You get a score and a list, with the biggest fix first.'],
    aboutTitle: 'What we look at, and why',
    about: [
      'An AI engine can only recommend what it can read. Before it writes an answer, it often searches the web and opens a few pages. If your page is blocked, empty without JavaScript or vague, it moves on to the next one.',
      'We check two files and one page: robots.txt, your sitemap and the HTML of your home page. Crawler access and readable text carry half of the score, because nothing else matters without them.',
      'A high score does not mean AI recommends you. It means nothing technical is in the way. After that, it comes down to clear pages, honest facts and what other sites say about you.',
    ],
    tips: [
      { title: 'Allow search crawlers', body: 'OAI-SearchBot, Claude-SearchBot and PerplexityBot fetch pages for answers. GPTBot and ClaudeBot collect training data. You can allow the first group and block the second.' },
      { title: 'Send text in the HTML', body: 'If your site is built in the browser, use server rendering or static pages. Turn JavaScript off and reload: what you see is what many crawlers see.' },
      { title: 'State the basics', body: 'Put what you sell, who it is for, where you work and what it costs in plain sentences near the top.' },
    ],
    faqs: [
      { question: 'Do you save my website address?', answer: 'No. The check runs once, returns the result to your browser and keeps nothing. We only count requests for a minute to stop abuse.' },
      { question: 'Why does it only check the home page?', answer: 'The home page shows most site-wide problems, such as blocked crawlers or missing text. For a full crawl of every page, book a call.' },
      { question: 'My score is high. Why does ChatGPT not mention me?', answer: 'Reading your site is the first step. Engines also need reasons to trust you: matching facts on other sites, reviews and pages that answer the exact question.' },
      { question: 'The check says my site blocks automated visits. Is that bad?', answer: 'Often, yes. Some firewalls block every unknown visitor, including AI crawlers. Ask your host to allow the crawlers listed in the report.' },
    ],
    guide: { label: 'Which AI crawlers to allow', to: '/blog/which-ai-crawlers-to-allow' },
  },
  'buyer-question-builder': {
    title: 'Buyer Question Builder: 16 Prompts to Test AI | HeyDots',
    description: 'Fill in four blanks and get 16 real buyer questions to ask ChatGPT, Gemini, Claude and Perplexity. See if AI names your brand. Free, no sign-up.',
    lines: ['Ask AI what', 'your buyers ask.'],
    how: ['Fill in what you sell, to whom and against whom.', 'Ask the questions in two or three AI engines.', 'Note who is named, in what order and from which sources.'],
    aboutTitle: 'How to read the answers',
    about: [
      'Buyers rarely type a brand name first. They describe a problem, ask for a shortlist, then compare. The four groups follow that order, so you can see where you drop out.',
      'Answers change from day to day and from person to person. One answer proves little. Ask the same question three times, on different days, and count how often you appear.',
      'Look at the sources as well as the names. If the engine cites a list or a directory, that page is shaping the answer, and it may be the fastest place to act.',
    ],
    tips: [
      { title: 'Use a clean chat', body: 'Turn off memory or use a private window. An engine that knows where you work may be polite rather than honest.' },
      { title: 'Write down the reason', body: 'When a competitor is named, copy the sentence that explains why. It tells you which fact the engine found for them and not for you.' },
      { title: 'Check what it says about you', body: 'Old prices, missing features and wrong locations are common. They are also the quickest to correct.' },
    ],
    faqs: [
      { question: 'How many questions should I track?', answer: 'Start with the ten that a serious buyer would ask in the week before choosing. Our monthly plans track 25, 45 or 75.' },
      { question: 'Which engine should I start with?', answer: 'Use the ones your customers use. ChatGPT and Google AI Overviews are a sensible start, then Perplexity, because it shows its sources clearly.' },
      { question: 'Do the questions leave my browser?', answer: 'Only if you press the arrow next to one. That opens ChatGPT with the question filled in.' },
    ],
    guide: { label: 'How to check if ChatGPT recommends your brand', to: '/blog/how-to-check-if-chatgpt-recommends-your-brand' },
  },
  'search-snippet-preview': {
    title: 'Search Snippet Preview: Title and Description | HeyDots',
    description: 'Preview how your page looks in Google and check title and description length as you type. Free tool with simple tips. No sign-up needed.',
    lines: ['See your page', 'the way searchers do.'],
    how: ['Type or paste your title and description.', 'Watch the preview and the two length bars.', 'Copy the version that says the most in the fewest words.'],
    aboutTitle: 'What makes a good result',
    about: [
      'Your title is the most-read sentence you will ever write. It has to say what the page is and who it is for, before it is cut off.',
      'Keep titles to about 60 characters and descriptions to about 158. Google measures width rather than letters, so the bars are a guide, not a rule.',
      'Google may show different text if it thinks another sentence on the page answers the search better. That is normal. A clear first paragraph makes the replacement good too.',
    ],
    tips: [
      { title: 'Lead with the topic', body: 'Put the words a buyer would type at the start. Put your brand name at the end.' },
      { title: 'Give a reason to click', body: 'A price, a size, a place or a time says more than “learn more”.' },
      { title: 'Make every title different', body: 'Two pages with the same title compete with each other, and neither explains itself.' },
    ],
    faqs: [
      { question: 'Does the description affect ranking?', answer: 'Not directly. It affects whether people click, and it gives AI engines a short summary of the page.' },
      { question: 'Should I put keywords in the title?', answer: 'Use the main phrase once, in a sentence a person would say. Repeating it does not help.' },
      { question: 'Where do I change these texts?', answer: 'In WordPress, an SEO plugin has fields for both. In Shopify, Webflow and Framer, look for the SEO settings of each page.' },
    ],
    guide: { label: 'SEO, AEO and GEO explained', to: '/blog/seo-vs-aeo-vs-geo' },
  },
  'google-profile-scorecard': {
    title: 'Google Business Profile Scorecard: Free Check | HeyDots',
    description: 'Tick ten points and score your Google Business Profile. Get the three next jobs in order of value. Free scorecard for local businesses.',
    lines: ['Is your Google profile', 'really finished?'],
    how: ['Open your profile in another tab.', 'Tick only what is true today.', 'Do the first job on the list this week.'],
    aboutTitle: 'How the score works',
    about: [
      'Each point has a weight. Verification, the main category and steady reviews carry the most, because they decide whether you appear at all and whether people choose you.',
      'The weights are our own judgement from managing profiles. Google does not publish a formula, and nobody can promise a position on the map.',
      'Distance matters too. A perfect profile will not beat a good one next door for every search, but it wins more of the searches it can win.',
    ],
    tips: [
      { title: 'Ask for reviews the right way', body: 'Ask everyone, not only happy customers, and never offer a reward. Both rules come from Google.' },
      { title: 'Use your real name', body: 'Adding keywords to your business name breaks the rules and can get the profile suspended.' },
      { title: 'Answer calmly', body: 'Reply to a bad review in two sentences: thank them, then say what happens next. Future customers are the readers.' },
    ],
    faqs: [
      { question: 'Do I need a shop to have a profile?', answer: 'No. A business that visits its customers can list a service area and hide its address. A business that never meets customers in person is not eligible.' },
      { question: 'How long until changes show?', answer: 'Most edits appear within a few days. Some go through a review by Google first.' },
      { question: 'Does the profile help with AI answers?', answer: 'It helps with local questions. Google uses profile data in its own answers, and matching facts across the web make you easier to trust.' },
    ],
    guide: { label: 'See the Google Business Profile service', to: '/services/seo/google-business-profile' },
  },
  'quotable-writing-check': {
    title: 'Quotable Writing Check: Would AI Quote You? | HeyDots',
    description: 'Paste a paragraph and see if AI would quote it. We flag long sentences, empty words and missing facts, right in your browser. Free.',
    lines: ['Would AI', 'quote this page?'],
    how: ['Paste one paragraph from your site.', 'Read the four results.', 'Rewrite until all four are green.'],
    aboutTitle: 'What gets quoted',
    about: [
      'AI engines build answers from short passages they can lift without breaking. A quotable passage makes sense on its own, says one thing and contains something you can check.',
      'Slogans fail that test. “A leading provider of innovative solutions” could describe any company. “Rota software for clinics with 5 to 50 staff, from $9 a month” could only describe one.',
      'The check is simple on purpose. It counts sentence length, numbers and 25 common filler words. It does not judge whether your claims are true. That part is yours.',
    ],
    tips: [
      { title: 'Answer first', body: 'Start with the answer, then explain. Do not save it for the end.' },
      { title: 'Name the thing', body: 'Write your product name instead of “it” or “our platform”. A copied sentence should still say who it is about.' },
      { title: 'Date your facts', body: '“As of 2026” makes a number easier to trust and easier to update.' },
    ],
    faqs: [
      { question: 'Is my text sent anywhere?', answer: 'No. Everything runs in your browser. Close the tab and it is gone.' },
      { question: 'Does it detect AI writing?', answer: 'No, and we would not trust a tool that claims to. It measures clarity, whoever wrote the text.' },
      { question: 'Should every page read like this?', answer: 'Use it for service, pricing and comparison pages. Stories and opinions can breathe more.' },
    ],
    guide: { label: 'How to write pages AI can quote', to: '/blog/write-pages-ai-can-quote' },
  },
  'slow-reply-calculator': {
    title: 'Slow Reply Calculator: What Late Replies Cost | HeyDots',
    description: 'Estimate what slow lead replies cost each month, using your own numbers. Free calculator, no sign-up, and no made-up industry averages.',
    lines: ['What do late replies', 'cost you?'],
    how: ['Enter your leads, close rate and customer value.', 'Guess how many late leads you lose.', 'Compare the result with the cost of fixing it.'],
    aboutTitle: 'How we work it out',
    about: [
      'Leads a month × share answered late × share of those you lose × your close rate × what a customer is worth. That is the whole formula.',
      'We do not use industry averages, because they are often old and rarely fit. The most uncertain number is how many late leads you lose, so test it with a low and a high guess.',
      'If the result is small, do not automate this. Spend the money elsewhere. If it is large, an agent that answers at night is usually the first thing worth building.',
    ],
    tips: [
      { title: 'Measure one week', body: 'For seven days, write down when each enquiry arrived and when someone answered. The gap is often a surprise.' },
      { title: 'Fix the easy part first', body: 'A clear reply saying “we will call you tomorrow at ten” costs nothing and keeps many people waiting happily.' },
      { title: 'Then automate', body: 'Let an agent answer common questions, check fit and book the call. Send anything unusual to a person.' },
    ],
    faqs: [
      { question: 'Will an AI agent win all of this back?', answer: 'No. Some people would never have bought. Treat the result as the size of the problem, not a forecast.' },
      { question: 'What does an agent cost?', answer: 'Our builds start at $3,000 one time. We agree the scope and the price before we begin.' },
      { question: 'What counts as late?', answer: 'Later than your buyer expected. For a phone call, that is minutes. For a complex quote, it may be a day.' },
    ],
    guide: { label: 'What to do when AI sends you a lead', to: '/blog/what-to-do-when-ai-sends-you-a-lead' },
  },
  'ad-budget-calculator': {
    title: 'Ad Budget Calculator: Leads and Cost per Sale | HeyDots',
    description: 'Work out leads, cost per customer and the highest cost per click you can afford before you spend on ads. Free calculator using your numbers.',
    lines: ['Will your ads', 'pay for themselves?'],
    how: ['Enter your budget and expected cost per click.', 'Add your lead rate, close rate and margin.', 'Check the most you can pay per click.'],
    aboutTitle: 'How we work it out',
    about: [
      'Budget divided by cost per click gives visitors. Your two rates turn visitors into leads and leads into customers. Margin tells you what each customer really leaves.',
      'The last line matters most. If ads in your market cost more per click than you can afford, no clever headline will fix it. Raise the lead rate or the customer value first.',
      'Starting out with no data? Use low guesses. A plan that works on low guesses is a good plan.',
    ],
    tips: [
      { title: 'Improve the page first', body: 'Moving from 3% to 6% leads halves your cost per lead. It is cheaper than a lower bid.' },
      { title: 'Match the words', body: 'The page should repeat the promise in the ad, in the same words, at the top.' },
      { title: 'Decide when to stop', body: 'Set a spending limit for the test and the result you need. Write both down before you start.' },
    ],
    faqs: [
      { question: 'What cost per click should I enter?', answer: 'Use your own account history, or the estimate your ad platform shows when you set up a campaign. We do not publish averages, because they mislead.' },
      { question: 'Does this work for ChatGPT Ads and Reddit Ads?', answer: 'Yes. The arithmetic is the same on every channel that charges for clicks.' },
      { question: 'What about customers who buy again?', answer: 'Enter what a customer is worth over a year rather than their first order.' },
    ],
    guide: { label: 'See the go-to-market service', to: '/services/gtm' },
  },
  'positioning-builder': {
    title: 'Positioning Builder: Headline and Pitch, Free | HeyDots',
    description: 'Answer five questions and get a headline, a short pitch and a sales opener you can copy. Free positioning tool for founders and teams.',
    lines: ['Say what you do', 'in one clear line.'],
    how: ['Answer five short questions.', 'Read the three versions out loud.', 'Change the words until a stranger gets it.'],
    aboutTitle: 'What good positioning does',
    about: [
      'It lets the right person think “that is me” and the wrong person leave. Both save you time.',
      'The hardest answer is the first. “Businesses” is not a customer. “Clinics with 5 to 50 staff” is. Being exact feels risky, and it is what makes people remember you.',
      'Name what people use today, even if it is a spreadsheet or nothing at all. That is your real competitor.',
    ],
    tips: [
      { title: 'Use their words', body: 'Listen to three sales calls and copy the phrases customers use for the problem.' },
      { title: 'Sell the result', body: 'People do not want scheduling software. They want the rota finished.' },
      { title: 'Use it everywhere', body: 'Your website, profile, sales deck and directory listings should all say the same thing. AI engines notice when they do not.' },
    ],
    faqs: [
      { question: 'We serve several kinds of customers. What then?', answer: 'Lead with the one you win most often. Give the others their own pages.' },
      { question: 'How often should positioning change?', answer: 'Rarely. Review it when you add a new product or start losing deals for a new reason.' },
      { question: 'Do you keep my answers?', answer: 'No. They stay in your browser.' },
    ],
    guide: { label: 'See the product marketing service', to: '/services/product-marketing' },
  },
  'pipeline-planner': {
    title: 'Pipeline Planner: From Revenue Goal to Weekly Plan | HeyDots',
    description: 'Turn a revenue goal into deals, meetings and new conversations per week. Free sales pipeline calculator with no sign-up.',
    lines: ['From a revenue goal', 'to a weekly plan.'],
    how: ['Enter your goal for the quarter.', 'Add your average deal and two rates.', 'See how many conversations you need each week.'],
    aboutTitle: 'How we work it out',
    about: [
      'We divide the goal by your average deal, then by your win rate, then by the share of conversations that turn into meetings. A quarter has 13 weeks.',
      'The result is often higher than people expect. That is useful, because it shows whether the plan needs more outreach, a better offer or a smaller goal.',
      'Long sales cycles need a head start. If deals take three months, this quarter’s conversations pay for next quarter.',
    ],
    tips: [
      { title: 'Change one number at a time', body: 'Try a win rate five points higher, then a deal size 10% bigger. See which moves the plan most.' },
      { title: 'Start with a reason', body: 'A message about something that just happened gets more replies than a perfect template.' },
      { title: 'Keep one channel honest', body: 'Test one channel properly before adding another. Two half-tests teach you nothing.' },
    ],
    faqs: [
      { question: 'What if I do not know my rates?', answer: 'Look at the last ten meetings and count how many bought. A rough count from real deals beats an average from a blog.' },
      { question: 'Does it include existing customers?', answer: 'No. Subtract the revenue you expect from them before you enter the goal.' },
      { question: 'Can agents do this work?', answer: 'They can research accounts, spot signals and draft messages. A person should approve what goes out.' },
    ],
    guide: { label: 'See the GTM service', to: '/services/gtm' },
  },
};
