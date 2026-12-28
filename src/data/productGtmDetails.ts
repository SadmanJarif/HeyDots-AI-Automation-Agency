import type { ServicePageExtension } from './servicePageDetails.ts';

const PRICE_ANSWER =
  'Support is included in AEO/GEO Dominate at $9,500 a month. In Growth ($5,000) and Scale ($7,500) you can swap it in for some of your monthly pages. Every monthly plan has a 90-day first term, and we agree the scope on a call before you commit.';

export const PRODUCT_GTM_EXTENSIONS: Record<string, ServicePageExtension> = {
  'product-marketing': {
    heroHeadline: ['Explain your product', 'so people buy and use it.'],
    heroSub:
      'We work out who your product is for, find the words that sell it, and carry those words through your website, launches, onboarding and sales calls.',
    widget: { eyebrow: '', title: '', badge: '', rows: [], footerNote: '' },
    painPoints: [
      {
        title: 'Great in a demo, confusing on the website',
        detail: 'Prospects understand the product when a founder explains it. Then they visit the site and lose the thread.',
      },
      {
        title: 'People sign up, then disappear',
        detail: 'New users never reach the moment where the product proves itself, so paying for more signups only adds to the leak.',
      },
      {
        title: 'Launches that nobody notices',
        detail: 'A feature ships, one post goes out, and a month later customers are still asking for something you already built.',
      },
    ],
    deliverables: [
      { title: 'Positioning and messaging guide', detail: 'One short document that settles who it is for, what it replaces, and the exact words to use.' },
      { title: 'Website and landing page copy', detail: 'Pages rewritten from the guide, so the site finally matches your best demo.' },
      { title: 'Launch plans and assets', detail: 'The story, channels, timeline and copy for each product or feature release.' },
      { title: 'Activation and onboarding content', detail: 'Emails, tutorials and in-product copy that lead a new user to a first real result.' },
      { title: 'Sales deck and talk track', detail: 'A story your team can tell in a few minutes, with slides to match.' },
      { title: 'Competitor one-pagers', detail: 'Fair comparisons with answers to the objections your team hears most.' },
    ],
    processSteps: [
      { number: '01', window: 'Weeks 1–2', title: 'Listen', detail: 'We interview your founders and customers, sit in on sales calls, and review how competitors describe themselves.' },
      { number: '02', window: 'Weeks 2–4', title: 'Agree on the message', detail: 'You review and approve the positioning and messaging guide. Everything after this builds on it.' },
      { number: '03', window: 'Weeks 4–8', title: 'Ship the assets', detail: 'Website copy, sales materials and onboarding content go live, starting with whichever is costing you the most.' },
      { number: '04', window: 'Weeks 8–12', title: 'Launch and refine', detail: 'We run a launch with your team, then update the message using what buyers actually said.' },
    ],
    faqs: [
      { question: 'How is product marketing different from content marketing?', answer: 'Content marketing brings the right people to you. Product marketing makes sure they understand what you sell, why it fits them, and how to get value from it. They work best when both tell the same story.' },
      { question: 'Do we still need a product marketing hire?', answer: 'Perhaps later. We cover the work a first product marketer would do. When you hire one, they inherit the messaging guide, launch plans and sales materials.' },
      { question: 'Do you work with self-serve products?', answer: 'Yes. For self-serve products we focus on activation: getting a new signup to a useful result without needing a call.' },
      { question: 'How is Product Marketing priced?', answer: PRICE_ANSWER },
    ],
    relatedSlugs: ['gtm', 'content-authority', 'ai-agents-automation'],
    subServiceDetails: {
      'positioning-messaging': {
        headline: ['Positioning', '& messaging'],
        buyer: 'Teams whose founders, website and sales reps each describe the product differently.',
        outcome: 'One agreed way to explain what you sell, who it is for, and why it beats the alternative.',
        problemSummary: 'When the message changes from page to page, buyers do the work of figuring you out. Most will not bother.',
        deliverables: [
          { title: 'Customer and sales-call review', detail: 'We collect the words buyers use for their problem and for your product.' },
          { title: 'Competitor message map', detail: 'What each rival claims, where they all sound alike, and what is left for you to own.' },
          { title: 'Positioning guide', detail: 'Audience, problem, alternative, difference and proof, on a few pages.' },
          { title: 'Message bank', detail: 'Approved headlines, short descriptions and objection answers your team can copy.' },
        ],
        faqs: [
          { question: 'Who needs to be involved?', answer: 'Usually a founder and someone from sales. We need one person who can make the final call on the message.' },
          { question: 'Do you talk to our customers?', answer: 'Yes, if you can introduce us. If not, we work from call recordings, reviews and support conversations.' },
          { question: 'What if we serve several audiences?', answer: 'We set one main message, then a version for each audience that matters. If one audience should wait, we will say so.' },
        ],
      },
      'product-launches': {
        headline: ['Product', '& feature launches'],
        buyer: 'Product teams that ship often but struggle to get customers and prospects to notice.',
        outcome: 'A repeatable launch process with a clear story, prepared assets and an owner for every task.',
        problemSummary: 'Most launches are planned in the last week. The feature is ready, but the story, the page and the sales team are not.',
        deliverables: [
          { title: 'Launch tiers', detail: 'A simple rule for which releases deserve a big push and which need only a note.' },
          { title: 'Launch story and page', detail: 'The problem, what changed, and why it matters now, written up as a page you can link to.' },
          { title: 'Channel plan and copy', detail: 'Email, LinkedIn, in-product and partner copy, on one timeline.' },
          { title: 'Team brief', detail: 'What sales and support should say, and answers to likely questions.' },
        ],
        faqs: [
          { question: 'How much notice do you need?', answer: 'Three to four weeks is comfortable for a major launch. Smaller releases can move faster once the message is agreed.' },
          { question: 'Do you handle Product Hunt?', answer: 'We can prepare it when your buyers are there. For many B2B products, email and sales outreach matter more.' },
          { question: 'What do you measure?', answer: 'Use of the new feature, conversations started and signups. Not just impressions.' },
        ],
      },
      'activation-onboarding': {
        headline: ['Activation', '& onboarding content'],
        buyer: 'Self-serve and trial-based products where people sign up but stop before they see the value.',
        outcome: 'More new users reaching a first useful result, with less help from your team.',
        problemSummary: 'New users do not need a tour of every feature. They need the shortest path to the thing they signed up for.',
        deliverables: [
          { title: 'First-value map', detail: 'The steps between signing up and getting a real result, and where people drop off.' },
          { title: 'Onboarding emails', detail: 'Messages triggered by what a user has or has not done, rather than by the calendar.' },
          { title: 'Tutorials and setup guides', detail: 'Short, task-based guides, including developer setup when you need it.' },
          { title: 'In-product copy', detail: 'Clear empty states, prompts and checklists at the points where people get stuck.' },
        ],
        faqs: [
          { question: 'Do you need access to our analytics?', answer: 'Read-only access to product analytics helps us find the drop-off. If tracking is missing, we start by defining the events you need.' },
          { question: 'Will you change our product?', answer: 'We write the copy and guides, and suggest changes to the flow. Your product team decides what ships.' },
          { question: 'Can onboarding be automated?', answer: 'Yes. Our automation team can connect product events to your email tool and CRM.' },
        ],
      },
      'sales-enablement': {
        headline: ['Sales', 'enablement'],
        buyer: 'Founder-led sales teams handing calls over to their first reps.',
        outcome: 'Reps who can tell the story, handle hard questions, and send the right follow-up.',
        problemSummary: 'The founder closes because they know every answer. That knowledge has to live somewhere the whole team can use it.',
        deliverables: [
          { title: 'Sales narrative and deck', detail: 'A short story built around the buyer’s problem, with slides that support it.' },
          { title: 'Competitor one-pagers', detail: 'Where you win, where you do not, and what to say in each case.' },
          { title: 'Objection guide', detail: 'Honest answers to the pricing, security and timing questions that come up most.' },
          { title: 'Follow-up library', detail: 'Emails and links matched to each stage of the deal.' },
        ],
        faqs: [
          { question: 'Do you train the team?', answer: 'We walk your team through the material and adjust it after they have used it on real calls.' },
          { question: 'What do you base it on?', answer: 'Your recorded calls, plus the reasons you have won and lost deals.' },
          { question: 'Who keeps it up to date?', answer: 'We do while we are working together. Everything lives in your own tools, so your team can edit it at any time.' },
        ],
      },
    },
  },

  gtm: {
    heroHeadline: ['A go-to-market plan,', 'with agents to run it.'],
    heroSub:
      'We decide who to sell to, how to reach them and what to say. Then we build AI agents that handle the repeatable work, with your team approving anything that goes out.',
    widget: { eyebrow: '', title: '', badge: '', rows: [], footerNote: '' },
    painPoints: [
      {
        title: 'Every channel, none of them working',
        detail: 'A bit of outbound, a few ads and the occasional post. Nothing runs long enough to learn from.',
      },
      {
        title: 'Outreach that ignores timing',
        detail: 'The whole list gets the same message on the same day, whether or not they have a reason to buy right now.',
      },
      {
        title: 'More pipeline seems to mean more hires',
        detail: 'Research, list building and repurposing fill the week, so your best people never reach the work that needs judgment.',
      },
    ],
    deliverables: [
      { title: 'Go-to-market plan', detail: 'Target customer, offer, channels, budget and what to measure, on a few pages your team will use.' },
      { title: 'Target account list', detail: 'Companies that match your best customers, with the reason each one is included.' },
      { title: 'Buying-signal agents', detail: 'Agents that watch target accounts for hiring, funding and leadership changes.' },
      { title: 'Content production agents', detail: 'Agents that research, draft and check articles before a person edits and approves them.' },
      { title: 'Distribution agents', detail: 'Agents that turn one finished piece into drafts for each of your channels.' },
      { title: 'Documentation and handover', detail: 'Code in your repo, running in your accounts, with a guide your team can follow.' },
    ],
    processSteps: [
      { number: '01', window: 'Weeks 1–2', title: 'Choose the market', detail: 'We study your best customers and lost deals, then agree on one main buyer and one or two channels.' },
      { number: '02', window: 'Weeks 2–4', title: 'Build the first motion', detail: 'Account list, message and tracking come together, and the first agent is built and tested.' },
      { number: '03', window: 'Weeks 4–8', title: 'Run it with approval', detail: 'Agents prepare the work and your team approves it. We review the results together every week.' },
      { number: '04', window: 'Weeks 8–12', title: 'Keep, cut or expand', detail: 'We stop what is not working, put more into what is, and document the system for your team.' },
    ],
    faqs: [
      { question: 'What is a GTM agent?', answer: 'It is an AI workflow that does one go-to-market job from start to finish, such as spotting a buying signal and drafting a relevant message. A person approves the output before it reaches a customer.' },
      { question: 'Do the agents send messages on their own?', answer: 'Not by default. They prepare drafts and your team decides what to send. You can relax that for low-risk steps once you trust the results.' },
      { question: 'Who owns the agents?', answer: 'You do. The code sits in your repo and runs in your accounts, and we document it so your team can maintain it.' },
      { question: 'How is GTM priced?', answer: PRICE_ANSWER },
    ],
    relatedSlugs: ['product-marketing', 'ai-agents-automation', 'content-authority'],
    subServiceDetails: {
      'gtm-strategy': {
        headline: ['Go-to-market', 'strategy'],
        buyer: 'Founders with a product people like, but no dependable way to find the next ten customers.',
        outcome: 'A focused plan: one main buyer, a clear offer, and one or two channels tested properly.',
        problemSummary: 'Early teams rarely lack ideas. They lack a reason to say no to most of them.',
        deliverables: [
          { title: 'Best-customer review', detail: 'What your happiest customers have in common, and what the ones who left had in common.' },
          { title: 'Buyer and offer definition', detail: 'Who you sell to first, the problem you lead with, and how you package it.' },
          { title: 'Channel choice', detail: 'One or two channels, with a budget, a time limit and a clear test for each.' },
          { title: '90-day plan', detail: 'What ships each week, who owns it, and which numbers decide the next step.' },
        ],
        faqs: [
          { question: 'We are pre-launch. Is this too early?', answer: 'It works best once you have some customers to learn from. Before that, we would suggest customer interviews first.' },
          { question: 'Do you only advise, or do the work too?', answer: 'We do the work too. The plan is written by the same team that will run it.' },
          { question: 'What if the first channel fails?', answer: 'Then we have a clear result within weeks rather than quarters, and the plan already names the next test.' },
        ],
      },
      'signal-based-outbound': {
        headline: ['Signal-based', 'outbound'],
        buyer: 'Sales teams whose cold outreach gets ignored because it arrives with no reason behind it.',
        outcome: 'Fewer, better messages, sent when an account has a real reason to care.',
        problemSummary: 'A new head of operations or a hiring push is a reason to talk. Most teams find out months later.',
        deliverables: [
          { title: 'Signal definition', detail: 'The events that suggest a company may need you, based on deals you have already won.' },
          { title: 'Monitoring agent', detail: 'Watches your target accounts and filters out anything that does not fit.' },
          { title: 'Draft outreach', detail: 'A short message tied to the signal, waiting for a person to review.' },
          { title: 'CRM logging', detail: 'Every signal, message and reply recorded against the account.' },
        ],
        faqs: [
          { question: 'Is this a mass email tool?', answer: 'No. The aim is a smaller number of relevant messages, and a person approves each one.' },
          { question: 'Where do signals come from?', answer: 'Public sources and the data tools you already pay for, such as job posts, funding news and leadership changes.' },
          { question: 'What about privacy and email rules?', answer: 'We use business contact data, honor opt-outs, and set up sending to follow the rules in the regions you sell to. Your legal team has the final say.' },
        ],
      },
      'content-production-agents': {
        headline: ['Content', 'production agents'],
        buyer: 'Small marketing teams with a strong editor and not enough hours to publish regularly.',
        outcome: 'A steady flow of researched drafts, so your editor spends time improving instead of starting.',
        problemSummary: 'Asking a chatbot for an article gives you an average one. A useful system needs your sources, your voice and firm checks.',
        deliverables: [
          { title: 'Voice and source guide', detail: 'Built from your best existing work, so drafts sound like you and cite the right facts.' },
          { title: 'Research and drafting agents', detail: 'One finds the questions buyers ask and the gaps in current answers. Another writes the draft.' },
          { title: 'Automatic checks', detail: 'Rules for structure, sources and banned phrases that every draft must pass.' },
          { title: 'Approval and publishing', detail: 'An editor approves the draft, then it is published to your CMS or repo.' },
        ],
        faqs: [
          { question: 'Will this replace our writer?', answer: 'No. It needs a good editor to be worth having. It removes the blank page, not the judgment.' },
          { question: 'Can it publish without approval?', answer: 'We do not build it that way. A person approves every piece.' },
          { question: 'Will AI-assisted content hurt our SEO?', answer: 'Thin, copied content can. We use agents to help publish original material from your team, checked by a person.' },
        ],
      },
      'distribution-agents': {
        headline: ['Distribution', 'agents'],
        buyer: 'Teams that publish good work, post it once, and move on.',
        outcome: 'Every finished piece reaches the channels your buyers use, with only a few minutes of review.',
        problemSummary: 'Turning a webinar into posts, clips and an email takes most of a day, so it usually does not happen.',
        deliverables: [
          { title: 'Channel rules', detail: 'What a good post looks like on each channel, with examples from your own account.' },
          { title: 'Repurposing agent', detail: 'Turns one guide, webinar or call into drafts for LinkedIn, email and sales.' },
          { title: 'Review queue', detail: 'Drafts arrive in your scheduling tool or Slack, ready to edit or approve.' },
          { title: 'Tracked links', detail: 'Campaign links on every version, so you can see what brought people in.' },
        ],
        faqs: [
          { question: 'Which tools does it work with?', answer: 'Most scheduling, email and CRM tools with an API. We check yours before we start.' },
          { question: 'Will every post sound the same?', answer: 'Each channel has its own rules and examples, and your team edits before anything is published.' },
          { question: 'How is this different from Content Distribution?', answer: 'With Content Distribution, we do the work for you. This is a system we build so your team can do it.' },
        ],
      },
    },
  },
};
