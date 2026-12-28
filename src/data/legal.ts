/** Policy pages. Plain facts about what this website does. `[label](url)` becomes a link. */
export interface LegalDoc {
  title: string;
  metaTitle: string;
  description: string;
  lead: string;
  /** The page in four lines. */
  short: [string, string][];
  sections: { id: string; heading: string; body: string[]; list?: string[]; table?: { headers: string[]; rows: string[][] } }[];
}

export const LEGAL_UPDATED = { iso: '2026-12-28', label: '28 December 2026' };

const CONTACT = 'Write to [info@heydots.com](mailto:info@heydots.com). A founder reads it and answers within one business day.';

export const LEGAL_DOCS: Record<string, LegalDoc> = {
  '/privacy': {
    title: 'Privacy policy',
    metaTitle: 'Privacy Policy: What We Collect and Why | HeyDots',
    description: 'What HeyDots collects when you write to us, book a call or use a free tool, who helps us process it, and how to have it deleted.',
    lead: 'We collect what you choose to send us, use it to answer you, and delete it when you ask.',
    short: [
      ['What we collect', 'What you type into a form, a booking or an email'],
      ['Why', 'To reply, hold the call and do the work'],
      ['Do we sell it?', 'No, never'],
      ['Can you have it deleted?', 'Yes. Send one email'],
    ],
    sections: [
      { id: 'who', heading: 'Who is responsible', body: ['HeyDots runs this website and decides how the information described here is used. In this policy, “we” means HeyDots. ' + CONTACT] },
      { id: 'collect', heading: 'What we collect', body: ['We only receive personal details that you give us yourself.'], table: { headers: ['When you', 'We receive'], rows: [['Send a contact form', 'Your name, email, website if you add it, the topic, your message and the page you wrote from'], ['Book a call', 'Your name, email, chosen time and any notes you enter on Cal.com'], ['Email us', 'Your address and whatever you write'], ['Become a client', 'The contact, billing and project details needed to do the work']] } },
      { id: 'tools', heading: 'Our free tools', body: ['Most tools run entirely in your browser. What you type into them is not sent to us.', 'The AI readiness check is different, because it has to open your page. You send us a website address, our server reads that public page once and returns the result. We do not save the address or the result. Your IP address is held in memory for up to a minute to limit how many checks one visitor can run.', 'If you choose to send us a tool result with a contact form, it is treated like any other message.'] },
      { id: 'use', heading: 'Why we use it', body: ['We use your details for these reasons, and no others:'], list: ['To answer your question or prepare a proposal, because you asked us to', 'To hold and follow up on a call you booked', 'To deliver and invoice work you have agreed to', 'To keep records the law requires', 'To protect the site from abuse, which is in our legitimate interest'] },
      { id: 'share', heading: 'Who helps us process it', body: ['We do not sell personal information or share it for advertising. These services handle some of it for us, under their own terms:'], table: { headers: ['Service', 'What it does'], rows: [['[FormBold](https://formbold.com)', 'Receives contact forms and passes them to us'], ['[Cal.com](https://cal.com)', 'Handles call bookings'], ['[Vercel](https://vercel.com)', 'Hosts the website and keeps short technical logs'], ['[Umami](https://umami.is)', 'Counts visits without cookies']] } },
      { id: 'where', heading: 'Where it is processed', body: ['We work remotely and our providers operate in several countries, so your information may be processed outside the country where you live. We choose providers that publish how they protect data that crosses borders.'] },
      { id: 'keep', heading: 'How long we keep it', body: ['We keep messages and bookings for as long as we need them to answer you, do the work and meet record-keeping duties. When that ends, or when you ask, we delete them or remove what identifies you.'] },
      { id: 'rights', heading: 'Your choices and rights', body: ['Depending on where you live, the law may give you some or all of these rights. We offer them to everyone who writes to us:'], list: ['See what we hold about you', 'Have mistakes corrected', 'Have your information deleted', 'Receive a copy you can take elsewhere', 'Object to a use, or ask us to pause it', 'Complain to the data protection authority in your country'] },
      { id: 'children', heading: 'Children', body: ['Our services are for businesses. We do not knowingly collect information from children. If you believe a child has written to us, tell us and we will delete the message.'] },
      { id: 'changes', heading: 'Changes to this policy', body: ['If we change how we handle information, we update this page and the date at the top. If a change affects people who already wrote to us, we contact them first.'] },
      { id: 'contact', heading: 'Contact', body: [CONTACT] },
    ],
  },
  '/cookie-policy': {
    title: 'Cookie policy',
    metaTitle: 'Cookie Policy: No Tracking Cookies | HeyDots',
    description: 'HeyDots sets no advertising or tracking cookies. See how we count visits without them, and what happens when you leave our site.',
    lead: 'This website sets no cookies of its own. That is why you did not see a banner.',
    short: [
      ['Advertising cookies', 'None'],
      ['Tracking cookies', 'None'],
      ['Visit counting', 'Umami, without cookies'],
      ['Saved in your browser', 'Nothing by us'],
    ],
    sections: [
      { id: 'what', heading: 'What a cookie is', body: ['A cookie is a small text file that a website can save in your browser. Some keep you signed in. Others follow you from site to site. We use neither kind. You do not need an account here, so there is nothing to remember.'] },
      { id: 'analytics', heading: 'How we count visits', body: ['We use [Umami](https://umami.is), a privacy-focused analytics service, to learn which pages are useful. It does not set cookies and does not build a profile of you. A page view can include:'], list: ['The page address and the site you came from', 'Browser, operating system, device type, language and screen size', 'A country, worked out from your IP address. The address itself is not kept'] },
      { id: 'storage', heading: 'Browser storage', body: ['We do not save forms, tool answers or checklists in your browser. They disappear when you close the tab. An earlier version of this site could keep a copy of a contact form on your device. To remove it, clear the site data for heydots.com in your browser settings.'] },
      { id: 'other', heading: 'When you leave our site', body: ['Links to Cal.com, LinkedIn, ChatGPT and other websites open pages we do not control. Those sites may set cookies, and their own policies apply.'] },
      { id: 'optout', heading: 'How to opt out', body: ['Visits are not linked to your name, so there is no personal profile to delete. If you prefer not to be counted at all, block cloud.umami.is in your browser or content blocker. The site works exactly the same.'] },
      { id: 'contact', heading: 'Contact', body: [CONTACT] },
    ],
  },
  '/terms': {
    title: 'Terms of use',
    metaTitle: 'Terms of Use for This Website and Tools | HeyDots',
    description: 'The rules for using the HeyDots website and free tools, what our prices mean, and when a client agreement starts. In plain words.',
    lead: 'The rules for using this website and its free tools, in plain words.',
    short: [
      ['Using the site', 'Free, for any lawful purpose'],
      ['Hiring us', 'Starts only with a separate agreement'],
      ['Results', 'We commit to the work, not to a ranking'],
      ['What we build for you', 'Yours, as the agreement says'],
    ],
    sections: [
      { id: 'accept', heading: 'What these terms cover', body: ['These terms apply when you read this website, use a free tool, send a form or book a call. If you do not agree with them, please do not use the site.'] },
      { id: 'engage', heading: 'When you become a client', body: ['Reading the site, sending a form or booking a call does not create a contract for services. Work starts when you and HeyDots agree the scope, price and dates in writing. If that agreement and this page say different things, the agreement counts.'] },
      { id: 'prices', heading: 'Prices', body: ['Prices on this site are in US dollars and show what we charge today. Monthly plans have a 90-day first term and then run month to month. Ad spend is paid straight to the platform. We may change published prices, and a change does not affect an agreement you have already signed.'] },
      { id: 'results', heading: 'No guaranteed results', body: ['AI engines, search engines and ad platforms make their own decisions and change without notice. We do not guarantee rankings, AI recommendations, leads or revenue. Examples on the site are labelled as examples and are not client results.'] },
      { id: 'tools', heading: 'Free tools', body: ['The tools give general guidance based on what you enter. They can be wrong or incomplete, so check anything important before you act on it. When you use the AI readiness check:'], list: ['Check only public websites', 'Do not use it to overload, test or attack a site', 'Do not run it automatically in bulk'] },
      { id: 'conduct', heading: 'Acceptable use', body: ['Do not try to break into the site, disrupt it, send unlawful content or pretend to be someone else. We may block access or ignore messages when that happens.'] },
      { id: 'ip', heading: 'Our content and yours', body: ['The text, design and code of this website belong to HeyDots or to the people who license them to us. You may quote short passages with a link. You may print and use our checklists inside your company. Logos and product names of other companies belong to them.', 'Anything you send us stays yours. We use it only to answer you and to do the work you ask for.'] },
      { id: 'liability', heading: 'Limits of responsibility', body: ['We provide the website and tools as they are. As far as the law allows, we are not responsible for losses that come from relying on general information here. Nothing in these terms limits a responsibility that the law does not allow us to limit.'] },
      { id: 'changes', heading: 'Changes', body: ['We may update these terms. The date at the top shows the latest version. If you keep using the site after a change, the new version applies.'] },
      { id: 'contact', heading: 'Contact', body: [CONTACT] },
    ],
  },
  '/data-protection': {
    title: 'Data protection',
    metaTitle: 'Data Protection: How We Handle Client Data | HeyDots',
    description: 'Who at HeyDots can see client data, how AI agents are limited, what we never use to train models, and what happens if something goes wrong.',
    lead: 'How we look after the information clients trust us with, and what we will not do with it.',
    short: [
      ['Who has access', 'Only people working on your project'],
      ['Training AI models', 'We never use your data for it'],
      ['Starting access', 'Read-only, unless the work needs more'],
      ['Who owns it', 'You do, from the first day'],
    ],
    sections: [
      { id: 'access', heading: 'Who can see your data', body: ['Contact details, project files and account access are available only to HeyDots people who need them for your work. We start with read-only access where the tool allows it and ask before we need more. You can remove our access at any time.'] },
      { id: 'agents', heading: 'How we limit AI agents', body: ['An agent should see as little as possible and do only what you agreed. When we build one, we set:'], list: ['Which systems it may read, and which it may change', 'Which actions always need a person to approve them', 'What it must never do or say', 'A log of what it did, so you can check it', 'A simple way to switch it off'] },
      { id: 'training', heading: 'No training on your data', body: ['We do not use your files, prompts or customer data to train AI models, and we do not give them to anyone for that purpose. When a project uses a model from another company, we tell you which one, and we agree the settings with you.'] },
      { id: 'publish', heading: 'What we publish', body: ['We do not publish your material, results or name without your approval.'] },
      { id: 'security', heading: 'Security', body: ['This site is served over an encrypted connection. We limit who can open project information and remove access when it is no longer needed. No online service can promise that a breach is impossible.'] },
      { id: 'incident', heading: 'If something goes wrong', body: ['If we learn that personal information in our care was exposed, we tell the people affected. We explain what happened, what we are doing about it and what they can do.'] },
      { id: 'end', heading: 'When a project ends', body: ['You keep the code, content and accounts. We hand over what is still with us, remove our access, and delete project data we are not required to keep.'] },
      { id: 'agreement', heading: 'Agreements', body: ['If your company needs a confidentiality or data processing agreement, tell us before you share anything. We can review and sign yours.'] },
      { id: 'contact', heading: 'Contact', body: [CONTACT] },
    ],
  },
  '/disclaimer': {
    title: 'Disclaimer',
    metaTitle: 'Disclaimer: What Our Guides and Tools Are | HeyDots',
    description: 'Our guides and tools give general information, not legal or financial advice. How we label examples, and why AI output needs a human check.',
    lead: 'What this website is, and what it is not.',
    short: [
      ['Our guides', 'General information, not advice for your case'],
      ['Example screens', 'Made up, and labelled as examples'],
      ['AI output', 'Can be wrong. Have a person check it'],
      ['Other brands', 'Mentioned, not endorsed'],
    ],
    sections: [
      { id: 'general', heading: 'General information', body: ['Articles, checklists and tools here explain how things usually work. They are not a proposal for your business. Your situation may be different, and AI search changes quickly. We date our guides so you can see how recent they are.'] },
      { id: 'advice', heading: 'Not professional advice', body: ['Nothing here is legal, financial, tax or medical advice. Ask a qualified professional before you make a decision in those areas.'] },
      { id: 'examples', heading: 'Examples and numbers', body: ['Screens that show “Your brand”, “Vendor A” or a chart marked as an example are illustrations. They are not client results. Calculators use the numbers you enter, and their answers are estimates.'] },
      { id: 'ai', heading: 'AI output needs a person', body: ['AI systems, including the ones we build, can be wrong, incomplete or out of date. A person should review anything that affects customers, money, health or safety.'] },
      { id: 'brands', heading: 'Other companies', body: ['ChatGPT, Gemini, Claude, Perplexity, Google, Reddit and other names belong to their owners. We are not part of these companies, and they do not endorse us. Links to other websites are for convenience, and we do not control what is on them.'] },
      { id: 'mistakes', heading: 'Found a mistake?', body: ['Tell us and we will correct it. ' + CONTACT] },
    ],
  },
};
