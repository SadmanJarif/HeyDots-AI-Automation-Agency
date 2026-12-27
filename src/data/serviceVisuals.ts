/**
 * Presentation-only data for the service pages: accents, "old way vs HeyDots"
 * comparisons and the example artifact shown on each capability page.
 * Everything here is illustrative and is labelled "Example" in the UI.
 */

export const SERVICE_ACCENTS: Record<string, string> = {
  'aeo-geo': '#a78bfa',
  seo: '#34d399',
  'google-business-profile': '#4ade80',
  'content-authority': '#fbbf24',
  'ai-agents-automation': '#38bdf8',
  'paid-ads': '#fb7185',
  'product-marketing': '#e879f9',
  gtm: '#fb923c',
};

export const getServiceAccent = (slug: string): string => SERVICE_ACCENTS[slug] ?? '#a78bfa';

/** Page colours: one cool family that matches the hero. The menu keeps the brighter accents above. */
const SERVICE_TONES: Record<string, string> = {
  'aeo-geo': '#a78bfa',
  seo: '#7ea4ff',
  'google-business-profile': '#6fb1ff',
  'content-authority': '#c08bfc',
  'ai-agents-automation': '#5cb8ff',
  'paid-ads': '#8f94ff',
  'product-marketing': '#d08bf5',
  gtm: '#6f8cff',
};

export const getServiceTone = (slug: string): string => SERVICE_TONES[slug] ?? '#a78bfa';

export interface ServiceEngine {
  inputsLabel: string;
  inputs: string[];
  work: string[];
  outcomes: string[];
}

/** The "what goes in, what we do, what comes out" diagram at the top of each service page. */
export const SERVICE_ENGINES: Record<string, ServiceEngine> = {
  'aeo-geo': {
    inputsLabel: 'Where buyers ask',
    inputs: ['ChatGPT', 'Gemini', 'Claude', 'Perplexity', 'Google AI Overviews'],
    work: ['Prompt testing', 'Answer pages', 'Schema', 'Citations'],
    outcomes: ['Named in answers', 'Described correctly', 'Cited as a source'],
  },
  seo: {
    inputsLabel: 'What we look at',
    inputs: ['Crawl data', 'Search Console', 'Page speed', 'Site structure', 'Backlinks'],
    work: ['Technical fixes', 'Page architecture', 'Internal links', 'Digital PR'],
    outcomes: ['Key pages indexed', 'Buyers land on the right page', 'A base AI can read'],
  },
  'google-business-profile': {
    inputsLabel: 'What customers check',
    inputs: ['Google Maps', 'Google Search', 'Reviews', 'Photos', 'Opening hours'],
    work: ['Profile setup', 'Posts and photos', 'Review replies', 'Matching details'],
    outcomes: ['Found nearby', 'Trusted at a glance', 'Calls and directions'],
  },
  'content-authority': {
    inputsLabel: 'What you already know',
    inputs: ['Founder interviews', 'Sales calls', 'Customer questions', 'Product data', 'Support tickets'],
    work: ['Topic plan', 'Writing', 'Expert review', 'Distribution'],
    outcomes: ['Pages worth quoting', 'A clear point of view', 'Material sales can send'],
  },
  'ai-agents-automation': {
    inputsLabel: 'Where work arrives',
    inputs: ['Website chat', 'Phone calls', 'Forms', 'Email', 'CRM updates'],
    work: ['Answer', 'Qualify', 'Update tools', 'Ask a person'],
    outcomes: ['Fast replies', 'Calls on the calendar', 'A clean CRM'],
  },
  'paid-ads': {
    inputsLabel: 'Where buyers are',
    inputs: ['ChatGPT Ads', 'Reddit Ads', 'Buyer questions', 'Communities'],
    work: ['Angles', 'Landing pages', 'Tracking', 'Lead follow-up'],
    outcomes: ['Qualified leads', 'Clear cost per lead', 'Angles to reuse'],
  },
  'product-marketing': {
    inputsLabel: 'What we learn from',
    inputs: ['Customer interviews', 'Lost deals', 'Competitor pages', 'Product usage', 'Sales calls'],
    work: ['Positioning', 'Messaging', 'Launch plan', 'Sales material'],
    outcomes: ['Buyers get it quickly', 'Launches people notice', 'One story in every call'],
  },
  gtm: {
    inputsLabel: 'Signals we watch',
    inputs: ['Hiring posts', 'Site visits', 'Funding news', 'Tool changes', 'CRM history'],
    work: ['Pick the market', 'Research accounts', 'Draft outreach', 'Human approval'],
    outcomes: ['A focused target list', 'Relevant first messages', 'Steady conversations'],
  },
};

interface Signal {
  name: string;
  note: string;
}

export interface ServiceSignals {
  early: [Signal, Signal];
  results: [Signal, Signal];
}

/** What we report for each service: what moves first, and what it leads to. */
export const SERVICE_SIGNALS: Record<string, ServiceSignals> = {
  'google-business-profile': {
    early: [
      { name: 'Profile completeness', note: 'Every field that applies to you is filled in and correct.' },
      { name: 'New reviews and replies', note: 'Genuine reviews received, and how many were answered.' },
    ],
    results: [
      { name: 'Calls and direction requests', note: 'Actions people take straight from your profile.' },
      { name: 'Visibility across your area', note: 'The same searches, checked from the same points each month.' },
    ],
  },
  'aeo-geo': {
    early: [
      { name: 'Times you are named', note: 'Across the buyer questions we agreed, in five engines.' },
      { name: 'Pages cited', note: 'Which of your pages the answers use as a source.' },
    ],
    results: [
      { name: 'Visits from AI answers', note: 'People who arrive from ChatGPT, Perplexity and others.' },
      { name: 'Leads who mention AI', note: 'Taken from “How did you find us?” on your forms.' },
    ],
  },
  seo: {
    early: [
      { name: 'Key pages indexed', note: 'The pages that sell, found and read without errors.' },
      { name: 'Buyer searches you appear for', note: 'Comparison, pricing and service searches first.' },
    ],
    results: [
      { name: 'Visits to pages that sell', note: 'Not blog traffic that never comes back.' },
      { name: 'Leads from search', note: 'Counted in your CRM, not only in analytics.' },
    ],
  },
  'content-authority': {
    early: [
      { name: 'Pages published', note: 'Approved by your expert and live on your site.' },
      { name: 'Quotes and mentions', note: 'Other sites and AI answers using your points.' },
    ],
    results: [
      { name: 'Content used in sales', note: 'Pages your team sends to real buyers.' },
      { name: 'Leads who read first', note: 'People who booked after reading your work.' },
    ],
  },
  'ai-agents-automation': {
    early: [
      { name: 'Tasks finished', note: 'Runs completed without anyone stepping in.' },
      { name: 'Handed to a person', note: 'Cases the agent was right to pass on.' },
    ],
    results: [
      { name: 'Time to first reply', note: 'How long a new lead waits for an answer.' },
      { name: 'Calls booked', note: 'Meetings the agent put in your calendar.' },
    ],
  },
  'paid-ads': {
    early: [
      { name: 'Cost per useful click', note: 'Clicks from people who fit, not everyone.' },
      { name: 'Page conversion', note: 'Visitors who do the one thing the page asks.' },
    ],
    results: [
      { name: 'Cost per qualified lead', note: 'After your team has checked the lead.' },
      { name: 'Pipeline from ads', note: 'Open deals that started with a campaign.' },
    ],
  },
  'product-marketing': {
    early: [
      { name: 'Buyers who get it', note: 'People who can repeat what you do after one read.' },
      { name: 'Launch reach', note: 'Who saw the launch and who tried the feature.' },
    ],
    results: [
      { name: 'Demo to deal rate', note: 'Whether the new message helps close.' },
      { name: 'New users who stay', note: 'People who reach a first useful result.' },
    ],
  },
  gtm: {
    early: [
      { name: 'Accounts that fit', note: 'Companies matching the buyer we agreed on.' },
      { name: 'Reply rate', note: 'Real answers, counted without auto-replies.' },
    ],
    results: [
      { name: 'Meetings held', note: 'Calls that took place, not only invites.' },
      { name: 'Pipeline by channel', note: 'So you know which one deserves more.' },
    ],
  },
};

export interface ServiceComparison {
  heading: string;
  oldTitle: string;
  oldGoal: string;
  oldWay: string[];
  newGoal: string;
  newWay: string[];
}

export const SERVICE_COMPARISONS: Record<string, ServiceComparison> = {
  'google-business-profile': {
    heading: 'A listing is easy. A profile people choose takes care.',
    oldTitle: 'Set up and forgotten',
    oldGoal: 'Fills in the form once',
    oldWay: [
      'Keywords squeezed into the business name',
      'Stock photos and old opening hours',
      'Reviews bought, or left without a reply',
      'Position checked once, from the office',
    ],
    newGoal: 'Keeps the profile accurate and active',
    newWay: [
      'Your real name, with the right categories and services',
      'Your own photos and hours that are always correct',
      'Every customer asked, every review answered',
      'Visibility checked across the whole area you serve',
    ],
  },
  'aeo-geo': {
    heading: 'Ranking gets you listed. Answers get you chosen.',
    oldTitle: 'Traditional SEO agency',
    oldGoal: 'Optimizes for rankings',
    oldWay: [
      'Tracks keyword positions',
      'Counts clicks and sessions',
      'Writes pages around search terms',
      'Never checks what ChatGPT says about you',
    ],
    newGoal: 'Optimizes for recommendations',
    newWay: [
      'Tracks real buyer prompts across 5 AI engines',
      'Records who gets named, and which source was cited',
      'Writes pages that answer the question first',
      'Fixes the brand facts engines get wrong',
    ],
  },
  seo: {
    heading: 'An audit is not a fix.',
    oldTitle: 'Audit-and-leave agency',
    oldGoal: 'Hands over a spreadsheet',
    oldWay: [
      'Hundreds of issues, sorted by tool score',
      'Your developers left to work it out',
      'Blog traffic reported as success',
      'Blockers still live months later',
    ],
    newGoal: 'Ships the fix',
    newWay: [
      'Issues ranked by the revenue pages they block',
      'Changes made in your repo or CMS',
      'Service and comparison pages come first',
      'Re-crawled and checked after every release',
    ],
  },
  'content-authority': {
    heading: 'Your best arguments are stuck in sales calls.',
    oldTitle: 'Content mill',
    oldGoal: 'Fills a calendar',
    oldWay: [
      'Topics picked by search volume',
      'Written without talking to your team',
      'Advice found on a thousand other sites',
      'Published once, then forgotten',
    ],
    newGoal: 'Publishes what only you know',
    newWay: [
      'Topics picked from real buyer objections',
      'Built from short founder interviews',
      'Specific enough for buyers and AI to quote',
      'Reused across LinkedIn, email and sales',
    ],
  },
  'ai-agents-automation': {
    heading: 'A demo is easy. Running on Monday morning is not.',
    oldTitle: 'Off-the-shelf bot',
    oldGoal: 'Looks good in a demo',
    oldWay: [
      'Guesses prices and policies',
      'No clear path to a human',
      'Breaks silently when a tool changes',
      'Locked inside someone else’s account',
    ],
    newGoal: 'Holds up in production',
    newWay: [
      'Answers only from documents you approve',
      'Hands over to a person, with context',
      'Retries, logs and alerts on every failure',
      'Runs in your accounts, owned by you',
    ],
  },
  'paid-ads': {
    heading: 'A click is only worth what happens next.',
    oldTitle: 'Standalone ad buyer',
    oldGoal: 'Manages the bids',
    oldWay: [
      'Sends clicks to your homepage',
      'Optimizes for cheap leads',
      'Leads wait hours for a reply',
      'Winning angles never leave the ad account',
    ],
    newGoal: 'Manages the whole path',
    newWay: [
      'A landing page matched to each ad',
      'Optimizes toward qualified pipeline in your CRM',
      'AI follow-up starts as soon as the lead arrives',
      'Winning angles feed your SEO and AEO pages',
    ],
  },
  'product-marketing': {
    heading: 'If buyers have to work it out, they leave.',
    oldTitle: 'Strategy deck agency',
    oldGoal: 'Delivers a document',
    oldWay: [
      'Workshops, then a long slide deck',
      'Messaging nobody in sales uses',
      'The website stays the same',
      'Launch help ends at the press release',
    ],
    newGoal: 'Delivers the finished assets',
    newWay: [
      'A short guide your team can quote from',
      'Built from real customer and sales calls',
      'Website, deck and onboarding rewritten from it',
      'Updated after every launch and lost deal',
    ],
  },
  gtm: {
    heading: 'More activity is not a go-to-market plan.',
    oldTitle: 'Volume-first agency',
    oldGoal: 'Sends more of everything',
    oldWay: [
      'One message to thousands of contacts',
      'Five channels started at once',
      'Tools and data locked in their account',
      'Success measured in emails sent',
    ],
    newGoal: 'Does fewer things properly',
    newWay: [
      'Messages tied to a real buying signal',
      'One or two channels, tested to a clear answer',
      'Agents in your repo and your accounts',
      'Success measured in qualified conversations',
    ],
  },
};

export type Tone = 'good' | 'bad' | 'warn' | 'muted';
export type Cell = string | { text: string; tone: Tone };

export type ServiceArtifact = { title: string; caption: string } & (
  | { kind: 'table'; columns: string[]; rows: Cell[][] }
  | { kind: 'code'; lines: { text: string; tone?: Tone }[] }
  | { kind: 'chat'; messages: { from: string; text: string; side: 'left' | 'right' }[] }
  | { kind: 'flow'; steps: { label: string; detail: string; tone?: Tone }[] }
  | { kind: 'compare'; beforeLabel: string; before: string; afterLabel: string; after: string }
);

const good = (text: string): Cell => ({ text, tone: 'good' });
const bad = (text: string): Cell => ({ text, tone: 'bad' });
const warn = (text: string): Cell => ({ text, tone: 'warn' });

export const SERVICE_ARTIFACTS: Record<string, ServiceArtifact> = {
  'profile-setup-optimization': {
    kind: 'table',
    title: 'Profile audit',
    caption: 'An example audit for a dental clinic. Each gap comes with a fix.',
    columns: ['Field', 'Found', 'Fix'],
    rows: [
      ['Primary category', bad('Doctor'), good('Dental clinic')],
      ['Services listed', warn('2 of 11'), good('All 11, described')],
      ['Saturday hours', bad('Shown as closed'), good('09:00 to 14:00')],
      ['Booking link', bad('Missing'), good('Added and tracked')],
      ['Second listing', warn('Old address'), good('Reported to Google')],
    ],
  },
  'reviews-reputation': {
    kind: 'chat',
    title: 'Review and reply',
    caption: 'The reply solves the problem, and future customers read it too.',
    messages: [
      { from: 'Customer, 3 stars', text: 'Great treatment, but I waited 25 minutes past my appointment.', side: 'left' },
      {
        from: 'Reply, approved by you',
        text: 'Thank you, Maria, and sorry about the wait. An emergency ran over that morning. We now text patients when we are running late. Please call us if we can help with anything else.',
        side: 'right',
      },
    ],
  },
  'posts-photos-updates': {
    kind: 'table',
    title: 'This month on your profile',
    caption: 'Sent to you once a month, so approval takes a few minutes.',
    columns: ['Update', 'Type', 'Status'],
    rows: [
      ['Now open on Saturdays', 'Post', good('Published')],
      ['New treatment room', '4 photos', good('Published')],
      ['Free check-up for new patients', 'Offer', warn('Your approval')],
      ['Public holiday on Monday', 'Hours', good('Scheduled')],
    ],
  },
  'maps-visibility-reporting': {
    kind: 'table',
    title: 'Map check: “dentist near me”',
    caption: 'The same search from four places. Position depends on where the customer is standing.',
    columns: ['Searched from', 'Month 1', 'Month 3'],
    rows: [
      ['Your street', good('2nd'), good('1st')],
      ['City centre', warn('8th'), warn('5th')],
      ['North side', bad('Not shown'), warn('9th')],
      ['Across the river', bad('Not shown'), bad('Not shown')],
    ],
  },
  'ai-visibility-audit-tracking': {
    kind: 'table',
    title: 'Prompt log',
    caption: 'Every prompt is run by hand and the full answer is saved.',
    columns: ['Buyer prompt', 'ChatGPT', 'Gemini', 'Perplexity'],
    rows: [
      ['Best tool for a 50-person team', bad('Missing'), bad('Missing'), good('Cited')],
      ['Alternatives to Vendor A', warn('Named 4th'), bad('Missing'), warn('Named 3rd')],
      ['Who is Your Brand for?', good('Correct'), warn('Outdated'), good('Correct')],
      ['Your Brand vs Vendor B', bad('Wrong price'), good('Correct'), good('Cited')],
    ],
  },
  'generative-engine-optimization': {
    kind: 'compare',
    title: 'Service page rewrite',
    caption: 'Same offer. Only one version gives a model something to repeat.',
    beforeLabel: 'Before',
    before: 'We empower forward-thinking teams to unlock their full potential with next-generation scheduling.',
    afterLabel: 'After',
    after:
      'Shift scheduling for clinics with 5 to 50 staff. Syncs with Google Calendar and Outlook. Setup takes about a week.',
  },
  'answer-engine-optimization': {
    kind: 'code',
    title: 'FAQ structured data',
    caption: 'The markup always matches the text a visitor can see.',
    lines: [
      { text: '{' },
      { text: '  "@type": "Question",', tone: 'muted' },
      { text: '  "name": "How long does setup take?",' },
      { text: '  "acceptedAnswer": {', tone: 'muted' },
      { text: '    "@type": "Answer",', tone: 'muted' },
      { text: '    "text": "Most teams go live within a week.', tone: 'good' },
      { text: '             Calendar sync takes one day."', tone: 'good' },
      { text: '  }', tone: 'muted' },
      { text: '}' },
    ],
  },
  'ai-citations-entity-building': {
    kind: 'table',
    title: 'Brand facts across the web',
    caption: 'When sources disagree, engines hesitate. We make them agree.',
    columns: ['Source', 'Category', 'Founded', 'Status'],
    rows: [
      ['Your website', 'Clinic scheduling', '2019', good('Reference')],
      ['LinkedIn', 'Clinic scheduling', '2019', good('Matches')],
      ['Review site', 'HR software', '2019', bad('Wrong category')],
      ['Old directory', 'Consulting', '2016', bad('Outdated')],
    ],
  },
  'technical-seo': {
    kind: 'code',
    title: 'Pull request',
    caption: 'Fixes arrive as reviewable changes, not a ticket for someone else.',
    lines: [
      { text: '# pricing page: visible to crawlers', tone: 'muted' },
      { text: '- <link rel="canonical" href="/home">', tone: 'bad' },
      { text: '+ <link rel="canonical" href="/pricing">', tone: 'good' },
      { text: '' },
      { text: '- <div id="plans"></div>', tone: 'bad' },
      { text: '+ <section id="plans">', tone: 'good' },
      { text: '+   <h2>Plans and pricing</h2>', tone: 'good' },
      { text: '+ </section>', tone: 'good' },
    ],
  },
  'on-page-seo-architecture': {
    kind: 'code',
    title: 'URL plan',
    caption: 'One page per buying question, so pages stop competing.',
    lines: [
      { text: '/services' },
      { text: '├─ /shift-scheduling        keep', tone: 'good' },
      { text: '├─ /staff-rota-software     merge ↑', tone: 'warn' },
      { text: '├─ /for-dental-clinics      new', tone: 'good' },
      { text: '└─ /for-physio-clinics      new', tone: 'good' },
      { text: '/compare' },
      { text: '└─ /vendor-a-alternative    new', tone: 'good' },
      { text: '/blog/what-is-scheduling    redirect', tone: 'warn' },
    ],
  },
  'authority-digital-pr': {
    kind: 'flow',
    title: 'One pitch, start to finish',
    caption: 'Nothing goes out with your name on it until you approve it.',
    steps: [
      { label: 'Angle', detail: 'Why clinics are dropping paper rotas' },
      { label: 'Founder quote', detail: 'Drafted from your interview, approved by you', tone: 'good' },
      { label: 'Pitch', detail: 'Sent to editors who already cover the topic' },
      { label: 'Published', detail: 'Logged with URL, topic and the page it supports', tone: 'good' },
    ],
  },
  'local-ecommerce-seo': {
    kind: 'table',
    title: 'Index rules',
    caption: 'Crawlers spend their time on the pages that sell.',
    columns: ['URL', 'Type', 'Rule'],
    rows: [
      ['/collections/running-shoes', 'Collection', good('Index')],
      ['/running-shoes?color=blue', 'Filter', warn('Canonical')],
      ['/running-shoes?sort=price', 'Sort', bad('Block')],
      ['/locations/austin', 'Location', good('Index')],
    ],
  },
  'content-strategy': {
    kind: 'table',
    title: 'From sales call to page',
    caption: 'Each page exists because a buyer asked the question.',
    columns: ['Heard on calls', 'Page we publish', 'Stage'],
    rows: [
      ['“How is this different from A?”', 'A vs Your Brand', good('Deciding')],
      ['“Will it work with our EHR?”', 'Integration guide', warn('Comparing')],
      ['“What does it really cost?”', 'Pricing explained', good('Deciding')],
      ['“Why switch at all?”', 'The cost of paper rotas', 'Exploring'],
    ],
  },
  'thought-leadership-founder-content': {
    kind: 'compare',
    title: 'Interview to post',
    caption: 'Your reasoning and your words, tightened.',
    beforeLabel: 'What you said',
    before:
      '“Honestly, most clinics don’t need more staff, they just, they can’t see that Tuesday is empty and Friday is chaos.”',
    afterLabel: 'What we post',
    after: 'Most clinics don’t have a staffing problem. They have an empty Tuesday and a chaotic Friday, and no one can see both.',
  },
  'conversion-copywriting': {
    kind: 'compare',
    title: 'Homepage headline',
    caption: 'A buyer should know what you do before they scroll.',
    beforeLabel: 'Before',
    before: 'Reimagine what’s possible for your workforce.',
    afterLabel: 'After',
    after: 'Fill every clinic shift without a single phone call.',
  },
  'content-distribution': {
    kind: 'flow',
    title: 'One guide, four more uses',
    caption: 'Publishing is the halfway point.',
    steps: [
      { label: 'Guide goes live', detail: 'Published on your site', tone: 'good' },
      { label: 'LinkedIn', detail: 'Three posts, each making one point' },
      { label: 'Newsletter', detail: 'A short brief with a link back' },
      { label: 'Sales library', detail: 'A link and summary reps can paste' },
      { label: 'Paid', detail: 'The best angle tested as an ad' },
    ],
  },
  'ai-chat-voice-agents': {
    kind: 'chat',
    title: 'Website chat, 9:47 pm',
    caption: 'If the answer is not in your documents, a person gets the question.',
    messages: [
      { from: 'Visitor', side: 'right', text: 'Does this work with Outlook?' },
      { from: 'Agent', side: 'left', text: 'Yes. Calendar sync covers Outlook and Google. Want to see it with your own schedule?' },
      { from: 'Visitor', side: 'right', text: 'Sure. Can you do a custom contract?' },
      { from: 'Agent', side: 'left', text: 'That one needs a person, so I’ve passed it on with this chat. Is Thursday at 10:00 good for a call?' },
    ],
  },
  'lead-qualification-follow-up': {
    kind: 'flow',
    title: 'A new lead arrives',
    caption: 'The moment someone replies, automation stops and your team takes over.',
    steps: [
      { label: 'Form submitted', detail: 'maria@northclinic.example' },
      { label: 'Enriched', detail: 'Clinic, 32 staff, matches your buyer profile' },
      { label: 'Routed', detail: 'Assigned by a rule you approved', tone: 'good' },
      { label: 'First reply sent', detail: 'Answers the question from the form' },
      { label: 'Maria replies', detail: 'Sequence paused, owner notified', tone: 'good' },
    ],
  },
  'crm-workflow-automation': {
    kind: 'flow',
    title: 'Deal closed',
    caption: 'When a tool fails, you hear about it before your customer does.',
    steps: [
      { label: 'CRM updated', detail: 'Stage set to Closed won', tone: 'good' },
      { label: 'Invoice created', detail: 'Billing did not respond, retrying', tone: 'warn' },
      { label: 'Invoice created', detail: 'Second attempt worked', tone: 'good' },
      { label: 'Kickoff tasks added', detail: 'Assigned to the delivery team', tone: 'good' },
      { label: 'Team notified', detail: 'Summary posted in Slack', tone: 'good' },
    ],
  },
  'internal-ops-copilots': {
    kind: 'chat',
    title: 'Asked in team chat',
    caption: 'Every answer names its source, and people only see what they are allowed to.',
    messages: [
      { from: 'Priya', side: 'right', text: 'What did we agree with North Clinic on onboarding?' },
      { from: 'Copilot', side: 'left', text: 'Two training sessions and a data import. Source: North Clinic brief, section 3.' },
      { from: 'Priya', side: 'right', text: 'Draft the kickoff email.' },
      { from: 'Copilot', side: 'left', text: 'Draft ready. It will not be sent until you approve it.' },
    ],
  },
  'chatgpt-ads': {
    kind: 'table',
    title: 'Where an ad earns its cost',
    caption: 'The platform decides final placement. We choose where to compete.',
    columns: ['Buyer question', 'Are you in the answer?', 'Call'],
    rows: [
      ['Alternatives to Vendor A', bad('No'), good('Buy')],
      ['Is Your Brand any good?', warn('Partly'), warn('Test')],
      ['Best tool for small clinics', good('Yes, first'), 'Hold'],
      ['What is shift scheduling?', bad('No'), 'Skip'],
    ],
  },
  'reddit-ads': {
    kind: 'compare',
    title: 'Promoted post',
    caption: 'Reddit readers skip slogans. They stop for something specific.',
    beforeLabel: 'Gets ignored',
    before: 'Transform your clinic with the #1 AI-powered workforce solution. Book a demo today!',
    afterLabel: 'Gets read',
    after: 'We make rota software for clinics. Here is what it costs, what it can’t do yet, and how it compares to a spreadsheet.',
  },
  'positioning-messaging': {
    kind: 'compare',
    title: 'One-line description',
    caption: 'Specific enough that the wrong buyer can rule themselves out.',
    beforeLabel: 'Before',
    before: 'An all-in-one platform for modern healthcare teams.',
    afterLabel: 'After',
    after: 'Rota software for clinics that have outgrown a spreadsheet but don’t need a hospital system.',
  },
  'product-launches': {
    kind: 'table',
    title: 'Launch tiers',
    caption: 'Deciding the size of a launch early keeps small releases from eating the month.',
    columns: ['Release', 'Tier', 'What we prepare'],
    rows: [
      ['Text-message shift cover', good('Major'), 'Page, email, sales brief, ads'],
      ['Outlook sync', warn('Medium'), 'Email, LinkedIn, help guide'],
      ['Faster exports', 'Small', 'Changelog and in-product note'],
    ],
  },
  'activation-onboarding': {
    kind: 'flow',
    title: 'Signup to first result',
    caption: 'Messages respond to what the user did, not to how many days have passed.',
    steps: [
      { label: 'Signs up', detail: 'Lands on one task: add your first week' },
      { label: 'Stops halfway', detail: 'Staff list was never imported', tone: 'warn' },
      { label: 'Gets a short email', detail: 'A two-minute guide to importing a spreadsheet' },
      { label: 'Publishes a rota', detail: 'First real result reached', tone: 'good' },
      { label: 'Invited to go further', detail: 'Shown shift cover by text message', tone: 'good' },
    ],
  },
  'sales-enablement': {
    kind: 'table',
    title: 'Competitor one-pager',
    caption: 'It admits where the other option is stronger, so buyers believe the rest.',
    columns: ['Buyer cares about', 'Your brand', 'Vendor A'],
    rows: [
      ['Live within a week', good('Yes'), bad('Usually a month')],
      ['Payroll built in', bad('No'), good('Yes')],
      ['Fills shifts by text', good('Yes'), warn('Add-on')],
      ['Suits 200+ staff', warn('Not yet'), good('Yes')],
    ],
  },
  'gtm-strategy': {
    kind: 'table',
    title: 'Channel decision',
    caption: 'Saying “not now” to two channels is what gives the first one a chance.',
    columns: ['Channel', 'Why', 'Call'],
    rows: [
      ['Signal-based outbound', 'Buyers are few and easy to name', good('Start now')],
      ['AI search and SEO', 'Buyers compare tools before calling', good('Start now')],
      ['Paid ads', 'Needs a proven message first', warn('Month 2')],
      ['Events', 'Slow and expensive to test', 'Not now'],
    ],
  },
  'signal-based-outbound': {
    kind: 'flow',
    title: 'From signal to message',
    caption: 'Your team keeps the send button.',
    steps: [
      { label: 'Signal found', detail: 'A clinic group posts four front-desk jobs' },
      { label: 'Checked for fit', detail: 'Three sites, 45 staff: a match', tone: 'good' },
      { label: 'Message drafted', detail: 'Refers to the hiring push and offers one idea' },
      { label: 'Waiting for approval', detail: 'Sent to the account owner in Slack', tone: 'warn' },
      { label: 'Logged', detail: 'Signal, message and reply saved in the CRM', tone: 'good' },
    ],
  },
  'content-production-agents': {
    kind: 'flow',
    title: 'One article',
    caption: 'Drafts that fail a check never reach your editor.',
    steps: [
      { label: 'Research', detail: 'Finds a buyer question that current answers handle badly' },
      { label: 'Draft', detail: 'Written from your sources and voice guide' },
      { label: 'Checks', detail: 'One claim has no source, so it goes back', tone: 'warn' },
      { label: 'Checks passed', detail: 'Structure, sources and wording are clear', tone: 'good' },
      { label: 'Editor approves', detail: 'Edited, approved and published', tone: 'good' },
    ],
  },
  'distribution-agents': {
    kind: 'table',
    title: 'Review queue',
    caption: 'One webinar in, a week of drafts out.',
    columns: ['Draft', 'Channel', 'Status'],
    rows: [
      ['Why Fridays fall apart', 'LinkedIn', good('Approved')],
      ['Three rota mistakes', 'Newsletter', warn('In review')],
      ['Cover a shift in one text', 'Short clip', warn('In review')],
      ['Recap for open deals', 'Sales email', good('Approved')],
    ],
  },
};
