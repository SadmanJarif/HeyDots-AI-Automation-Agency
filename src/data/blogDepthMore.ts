import type { BlogSection } from './blogTypes';

/** Practical follow-on sections for each guide, by slug. */
export const BLOG_DEPTH_MORE: Record<string, Omit<BlogSection, 'id'>[]> = {
  'how-to-check-if-chatgpt-recommends-your-brand': [
    {
      heading: 'Write questions the way buyers speak',
      paragraphs: [
        'The quality of the check depends on the questions. Do not start from a keyword tool. Open your last twenty sales emails or call notes and copy the words people used. Buyers mention their size, their budget, the tool they want to replace and the thing they are worried about.',
        'Mix the types. If every question contains your brand name, you only learn how you are described. If none do, you only learn whether you are found.',
      ],
      bullets: [
        'Category: “What is the best invoicing tool for a small law firm?”',
        'Problem: “Clients keep paying us late. What can I use to fix that?”',
        'Alternative: “What can I use instead of Brand X that is easier to set up?”',
        'Comparison: “Brand X or Brand Y for a team of ten?”',
        'Brand: “Is [your company] any good, and what does it cost?”',
      ],
    },
    {
      heading: 'How to read what you find',
      paragraphs: [
        'Look for patterns before you look at single answers. If you are missing from category questions but described well when named, the engine knows you and does not connect you with the need. Clearer pages about who you serve usually help most.',
        'If you are named but described wrongly, find the source of the error first. It is often an old directory listing or a page on your own site that nobody has opened for years. If you are missing everywhere, even by name, check that crawlers can reach your site before you write anything new.',
      ],
    },
  ],
  'which-ai-crawlers-to-allow': [
    {
      heading: 'Where blocks really come from',
      paragraphs: [
        'Many companies that are invisible to AI search never chose to be. Their robots.txt is open, but another layer says no. Check each place that can stop a request before it reaches your pages.',
        'Ask whoever runs your hosting to look at these with you. It often takes one short call, and it can matter more than a month of writing.',
      ],
      bullets: [
        'A bot-protection setting in your CDN or firewall that blocks AI crawlers as a group.',
        'A security plugin that blocks unknown user agents.',
        'Rate limits that return errors when a bot opens several pages quickly.',
        'A country block that also stops crawlers based elsewhere.',
        'A noindex tag left over from a redesign.',
      ],
    },
    {
      heading: 'Can the bot read the page once it is in?',
      paragraphs: [
        'Access is only half of it. Some crawlers do not run JavaScript, so a page that builds its text in the browser can look empty to them. Open your page, choose “View source” and search for a sentence from the middle of it. If it is not there, some bots cannot see it either.',
        'The fix is to send the finished text from the server, or to build the pages ahead of time. Prices, product descriptions and FAQs matter most. A chart or an animation can still load later.',
      ],
    },
    {
      heading: 'Review the file twice a year',
      paragraphs: ['Companies add new bots and rename old ones. Put a reminder in your calendar, open the official page of each provider and compare the names with your file. Remove rules for bots that no longer exist, so the file stays short enough to understand.'],
    },
  ],
  'seo-vs-aeo-vs-geo': [
    {
      heading: 'How one buyer meets all three',
      paragraphs: [
        'A clinic manager is tired of missed appointments. She searches Google for “reduce no-shows clinic” and reads a guide. That is SEO at work. A week later she asks how far ahead reminders should be sent, and an answer box quotes a paragraph from the same guide. That is AEO.',
        'Then she asks ChatGPT which booking tools suit a clinic with five staff. It names three companies. That is GEO. She searches for one of them by name, checks the price and books a demo.',
        'Your analytics may record this as one visit from a brand search. All three kinds of work helped, and none of them would have been enough alone.',
      ],
    },
    {
      heading: 'How to split your effort',
      paragraphs: ['There is no fixed ratio. Use your current position to decide what comes first.'],
      bullets: [
        'New site, few pages: spend most of the time on SEO basics and clear service pages.',
        'Good rankings, few enquiries: rewrite the top of your best pages so they answer directly.',
        'Strong site, missing from AI answers: work on outside sources, reviews and consistent facts.',
        'Named but described wrongly: correct the facts everywhere before you publish more.',
      ],
    },
    {
      heading: 'One team or three?',
      paragraphs: ['Keep it together. The same page serves all three, so splitting the work between separate suppliers often leads to three people editing one page. If you must divide it, let one person own the page and let the others advise.'],
    },
  ],
  'do-you-need-llms-txt': [
    {
      heading: 'Who should bother, and who can wait',
      paragraphs: ['The file is cheap to make, so the question is mostly about order. Do it early if one of these describes you.'],
      bullets: [
        'You have public documentation that developers read with AI tools.',
        'Your site is large and the important pages are hard to find.',
        'Your name is easily confused with another company.',
        'Your site already loads well, reads clearly and can be crawled.',
      ],
    },
    {
      heading: 'Write yours in fifteen minutes',
      paragraphs: [
        'Open a plain text file. On the first line write a hash sign and your company name. Under it, write one sentence that a stranger would understand. Then add a heading for each group of pages and list the links, with a few words after each one that say what the reader will find.',
        'Save it as llms.txt and place it at the root of your site. Open the address in a browser to check that it loads as text. Click every link once. Then ask a colleague to read it and tell you what the company does. If they hesitate, change the first sentence.',
      ],
    },
    {
      heading: 'What to do with the time you save',
      paragraphs: [
        'If you were planning a week of work on this file, spend one hour on it and the rest on your pages. Put the answer at the top of your three most important ones. Make sure the price is easy to find. Fix the profiles that still show an old description.',
        'Those changes help people, search engines and AI tools at the same time. The file can only point to good pages. It cannot replace them.',
      ],
    },
  ],
  'why-ai-recommends-your-competitors': [
    {
      heading: 'Five gaps that explain most cases',
      paragraphs: ['When a competitor appears and you do not, the cause is usually ordinary. Compare yourself with them on these five points and mark each one honestly.'],
      bullets: [
        'Clarity: they say who the product is for, and you say it is for everyone.',
        'Coverage: they have a page for the exact question, and you mention it in one line.',
        'Proof: other sites describe them, and only you describe yourself.',
        'Consistency: their name, price and category match everywhere.',
        'Access: their pages load as plain text, and yours need JavaScript.',
      ],
    },
    {
      heading: 'Build the page that answers the question',
      paragraphs: [
        'Choose one question where you lose and where you honestly fit. Write a page for it, not a blog post around it. Open with a direct answer. Say who you suit and who you do not. Give the price or explain what changes it. Add a short comparison that is fair to the other product.',
        'Fairness is not only good manners. A page that admits a weakness is easier to believe, and it saves you calls with people who would never have bought.',
      ],
    },
    {
      heading: 'Give it time, then look again',
      paragraphs: [
        'Changes to your own pages can be picked up once they are crawled. Changes on other sites take longer, because you depend on someone else to publish. Repeat your test questions once a month with the same wording and note the date of each change you made.',
        'If nothing moves after a few checks, return to the sources in the answer. They tell you what the engine is reading today, which is more useful than guessing.',
      ],
    },
  ],
  'how-to-track-traffic-from-ai-assistants': [
    {
      heading: 'Why the numbers look too small',
      paragraphs: [
        'An assistant often answers without sending a visit. The reader gets three names, closes the chat and types one of them into a search bar later. Your analytics then shows a brand search or a direct visit, with no sign of the conversation that caused it.',
        'Some apps also open links without passing on where the person came from. Treat the channel in your report as the lowest possible count, not the full picture.',
      ],
    },
    {
      heading: 'Signs worth watching together',
      paragraphs: ['No single number proves the effect. Several small signs that move in the same direction are more convincing.'],
      bullets: [
        'Searches for your brand name in Search Console.',
        'Direct visits to deep pages, such as pricing or a comparison.',
        'Form answers that mention ChatGPT, Gemini or “AI”.',
        'Sales calls where the buyer already knows your price and limits.',
        'Your mention rate across a fixed set of test questions.',
      ],
    },
    {
      heading: 'A monthly routine that takes an hour',
      paragraphs: [
        'On the first working day of the month, open the AI channel and write down visits and enquiries. Read every form answer from the past month and count the ones that mention an assistant. Run your test questions and record the mention rate. Finish with two sentences on what changed and what you will do next.',
        'Keep it all in one sheet. After six months it will tell you more than any dashboard, because you will also remember what you changed and when.',
      ],
    },
  ],
  'write-pages-ai-can-quote': [
    {
      heading: 'Write sentences that survive alone',
      paragraphs: [
        'An engine may lift one sentence and leave the rest behind. Read each important sentence as if it were the only one on the page. “It also includes this for free” means nothing alone. “Brightdesk includes SMS reminders in every plan” still works.',
        'Use the name of the product instead of “it” when the fact matters. Put the number next to the thing it describes. Keep the condition in the same sentence, so nobody can quote the promise without the limit.',
      ],
    },
    {
      heading: 'Headings that match real questions',
      paragraphs: ['A heading is a promise about what comes next. Vague headings make a page harder to scan for everyone.'],
      bullets: [
        '“Flexible pricing” becomes “How much does it cost for ten people?”',
        '“Seamless onboarding” becomes “How long does setup take?”',
        '“Security first” becomes “Where is customer data stored?”',
        '“Why us” becomes “When is this the wrong choice?”',
      ],
    },
    {
      heading: 'Check the page before you publish',
      paragraphs: [
        'Ask someone outside your company to read only the first two sentences and tell you what you sell and to whom. Then copy the page into an AI assistant and ask it to list the facts. If it misses the price or invents something, the page was not clear enough.',
        'Finally, look at the page source to make sure the text is there without JavaScript, and click each link. These checks take ten minutes and catch most problems.',
      ],
    },
  ],
  'first-90-days-of-aeo': [
    {
      heading: 'What to have ready before day one',
      paragraphs: ['Projects lose time in the first two weeks because nobody can find a password. Collect these before you start.'],
      bullets: [
        'Access to Search Console, analytics and the website editor.',
        'A list of every directory and profile that mentions you.',
        'Your current prices, plans and limits, confirmed by one person.',
        'Twenty real questions from sales calls or emails.',
        'The names of the three competitors you lose to most often.',
      ],
    },
    {
      heading: 'A weekly rhythm that keeps it moving',
      paragraphs: [
        'Hold one short meeting each week and ask three questions. What went live? What is waiting, and for whom? What goes live next? If the answer to the first question is “nothing” two weeks in a row, stop planning and publish something small.',
        'Keep a simple log with the date, the page and the change. In week twelve you will want to connect a better answer with the work behind it, and memory will not be enough.',
      ],
    },
    {
      heading: 'What to expect, honestly',
      paragraphs: [
        'By the end of the first term you should have clean access for crawlers, matching facts across your profiles, a small set of strong pages and two comparable checks. Those are things you control.',
        'Mentions are not fully in anyone’s control. Some questions may move early, others may not move at all in three months. Decide your next steps from the evidence, and be careful with anyone who promises a position.',
      ],
    },
  ],
  'how-to-choose-an-aeo-agency': [
    {
      heading: 'Decide what you need before you call',
      paragraphs: [
        'Agencies differ mostly in who does the work. Some give you advice and a list. Some write and build. Some mainly sell access to a tracking tool. None of these is wrong, but paying for one while expecting another ends badly.',
        'Write one paragraph for yourself first: what you want to change, who can help inside your company, and how much time they have. If nobody can write or edit the site, advice alone will not help you.',
      ],
    },
    {
      heading: 'How to read a proposal',
      paragraphs: ['Mark every sentence that names something you could check later. A good proposal has many of them.'],
      bullets: [
        'It lists pages or tasks, not only “optimization”.',
        'It says what they need from you and by when.',
        'It explains how results are measured and how often.',
        'It names what is not included.',
        'It says openly what cannot be promised.',
      ],
    },
    {
      heading: 'Reviewing the first term',
      paragraphs: [
        'Set the review date on the day you sign. At the review, open the original list and tick off what was finished. Then compare the two checks and read some of the actual answers, not only the chart.',
        'Ask yourself whether you understand what was done and why. If the work is clear and the direction is right, continue. If you cannot explain it to a colleague, ask for a plain explanation before you pay for more.',
      ],
    },
  ],
  'what-to-do-when-ai-sends-you-a-lead': [
    {
      heading: 'Why these buyers behave differently',
      paragraphs: [
        'Someone who found you through an assistant has often compared options already. They may know your price, your main limit and two of your competitors. A reply that starts with “Tell us about your needs” sends them back to the beginning.',
        'Begin where they are. Confirm the facts they mention, correct anything the assistant got wrong, and move to the one thing they still need to know.',
      ],
    },
    {
      heading: 'When the assistant told them something wrong',
      paragraphs: [
        'It will happen. A buyer may arrive expecting a feature you do not have or a price you changed last year. Say so in the first reply, without blaming them. Offer the closest thing you do have, or tell them who would be a better fit.',
        'Then write the mistake down. If two people arrive with the same wrong idea, find the page it came from and fix it. Your enquiries are a free report on how AI describes you.',
      ],
    },
    {
      heading: 'Person, agent or both?',
      paragraphs: ['You do not need an AI agent to do this well. Choose by volume and by hours.'],
      bullets: [
        'A few enquiries a week, all in office hours: a person with a good template is enough.',
        'Many repeated questions: an agent answers and a person takes the unusual ones.',
        'Buyers in other time zones: an agent covers the night and books the call for the morning.',
        'Sensitive or complex cases: a person from the first message.',
      ],
    },
  ],
};
