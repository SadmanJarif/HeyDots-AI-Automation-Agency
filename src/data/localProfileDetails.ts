import type { ServicePageExtension } from './servicePageDetails.ts';

/** Page copy for Google Business Profile (GMB) Optimization & Management. */
export const LOCAL_PROFILE_EXTENSIONS: Record<string, ServicePageExtension> = {
  'google-business-profile': {
    heroHeadline: ['Google Business Profile', 'optimization & management.'],
    heroSub:
      'Your profile (formerly Google My Business, or GMB) is often the first thing a nearby customer sees. We set it up properly, keep it active, and help turn views into calls, directions and bookings.',
    widget: { eyebrow: '', title: '', badge: '', rows: [], footerNote: '' },
    painPoints: [
      {
        title: 'Nearby customers find someone else',
        detail: 'They search for exactly what you do, on a street close to yours, and the map shows three other businesses.',
      },
      {
        title: 'The profile was set up once and forgotten',
        detail: 'Old hours, a vague category and photos from years ago. People decide you are closed before they call.',
      },
      {
        title: 'Reviews arrive and nobody answers',
        detail: 'Happy customers are never asked, and one unhappy comment sits at the top without a reply.',
      },
    ],
    deliverables: [
      { title: 'Full profile audit', detail: 'Categories, services, hours, links, photos, reviews and duplicates, checked against the businesses you compete with.' },
      { title: 'Complete profile setup', detail: 'The right primary category, services, service areas, attributes and a clear description that follows Google’s rules.' },
      { title: 'Posts and photo plan', detail: 'Regular updates, offers and real photos, prepared for your approval.' },
      { title: 'Review requests and replies', detail: 'A simple way to ask every customer, and a considered reply to each review.' },
      { title: 'Matching business details', detail: 'The same name, address, phone and hours on your website, Apple Maps, Bing and key directories.' },
      { title: 'Monthly report', detail: 'Calls, direction requests, website clicks and map visibility, with what we changed and why.' },
    ],
    processSteps: [
      { number: '01', window: 'Weeks 1–2', title: 'Check and secure', detail: 'We confirm you own the profile, find duplicates and wrong details, and record where you appear on the map today.' },
      { number: '02', window: 'Weeks 2–4', title: 'Complete the profile', detail: 'Categories, services, hours, photos and links are corrected, along with the website pages they point to.' },
      { number: '03', window: 'Weeks 4–8', title: 'Build activity and reviews', detail: 'Posts and photos go out on a schedule. Your review request goes live and replies stay up to date.' },
      { number: '04', window: 'Weeks 8–12', title: 'Measure and adjust', detail: 'We repeat the map check, compare calls and directions, and decide which areas or services to work on next.' },
    ],
    faqs: [
      { question: 'Is this the same as Google My Business (GMB)?', answer: 'Yes. Google renamed Google My Business to Google Business Profile. It is the free listing that shows your business on Google Search and Google Maps.' },
      { question: 'Can you guarantee a place in the top three on Maps?', answer: 'No, and nobody honestly can. Google says local results depend mainly on relevance, distance and prominence. We improve the parts you can influence and show you how your visibility changes.' },
      { question: 'Do you need our Google password?', answer: 'No. You stay the owner and add us as a manager. You can remove our access at any time.' },
      { question: 'Can any business have a profile?', answer: 'It is meant for businesses that meet customers in person, at a location or at the customer’s address. If you only sell online, SEO and AEO/GEO are a better place to start.' },
      { question: 'Does it help with AI answers too?', answer: 'It can. Accurate, matching details and genuine reviews make a business easier to understand and compare. We check how AI engines describe you as part of our AEO/GEO work.' },
      { question: 'How is it priced?', answer: 'It is included in every monthly plan, from $5,000 a month with a 90-day first term. Growth covers one location, Scale up to three and Dominate up to five. For more locations, we agree a price on a call.' },
    ],
    relatedSlugs: ['seo', 'aeo-geo', 'ai-agents-automation'],
    subServiceDetails: {
      'profile-setup-optimization': {
        headline: ['Profile setup', '& optimization'],
        buyer: 'Local and service-area businesses with a new, incomplete or neglected profile.',
        outcome: 'A verified, complete and accurate profile that tells Google and customers exactly what you offer.',
        problemSummary: 'Google can only match you to a search if it understands what you do and where. A vague category or a missing service keeps you out of searches you should be part of.',
        deliverables: [
          { title: 'Ownership and verification', detail: 'We help you claim the profile, complete Google’s verification and give the right people access.' },
          { title: 'Categories and services', detail: 'The most accurate primary category, useful secondary ones, and every service written in plain words.' },
          { title: 'Business details', detail: 'Hours, holiday hours, service areas, attributes, description and tracked links.' },
          { title: 'Duplicate and error cleanup', detail: 'Old, repeated or incorrect listings are found and reported or merged.' },
        ],
        faqs: [
          { question: 'Can we add keywords to our business name?', answer: 'Only if they are part of your real name. Google’s rules ask for the name customers know you by, and adding extra words can lead to a suspension.' },
          { question: 'Our profile is suspended. Can you help?', answer: 'Yes. We look for the likely cause, correct it and prepare the appeal with your documents. Google makes the final decision.' },
          { question: 'We have several locations. Is that possible?', answer: 'Yes. Each real location gets its own profile with its own details, linked to its own page on your website.' },
        ],
      },
      'reviews-reputation': {
        headline: ['Reviews', '& reputation'],
        buyer: 'Businesses with happy customers but few recent reviews, or reviews without replies.',
        outcome: 'A steady flow of genuine reviews and a thoughtful reply to each one.',
        problemSummary: 'People read the latest reviews before they call. They also read how you answer the bad ones.',
        deliverables: [
          { title: 'Review request flow', detail: 'A short message by email or SMS with a direct link, sent at the right moment after the job.' },
          { title: 'Review replies', detail: 'Personal replies in your tone. Sensitive ones wait for your approval.' },
          { title: 'Problem alerts', detail: 'A low rating reaches the right person quickly, so the issue can be solved.' },
          { title: 'Policy reports', detail: 'Reviews that break Google’s rules are reported with the correct reason.' },
        ],
        faqs: [
          { question: 'Do you buy or write reviews?', answer: 'Never. Fake or rewarded reviews break Google’s rules and customer trust. We only ask real customers for an honest opinion.' },
          { question: 'Can you remove a bad review?', answer: 'Only Google can, and only when it breaks a policy. In other cases a calm, helpful reply is the best answer.' },
          { question: 'Can we ask only happy customers?', answer: 'No. Google does not allow you to select who you ask based on how happy they are. We set up one request that goes to everyone.' },
        ],
      },
      'posts-photos-updates': {
        headline: ['Posts, photos', '& updates'],
        buyer: 'Teams that never find time to keep the profile fresh.',
        outcome: 'A profile that looks open, current and looked after every week.',
        problemSummary: 'A quiet profile makes customers wonder whether you are still in business. Recent photos and correct hours answer that before they ask.',
        deliverables: [
          { title: 'Monthly content plan', detail: 'Offers, news, events and seasonal services, agreed with you in advance.' },
          { title: 'Posts written and published', detail: 'Short updates with a clear next step, such as calling or booking.' },
          { title: 'Photo guidance and upload', detail: 'A simple shot list for your phone. We choose, prepare and upload the best ones.' },
          { title: 'Hours and holiday updates', detail: 'Changes go live before customers arrive at a closed door.' },
        ],
        faqs: [
          { question: 'Do posts improve our position on the map?', answer: 'Google does not promise that. Their main job is to give people who already found you a reason to act.' },
          { question: 'Do you use stock or AI photos?', answer: 'No. Customers want to see your real place, people and work, so we use your own photos.' },
          { question: 'Who approves the posts?', answer: 'You do. We send the month’s posts together, so it takes a few minutes.' },
        ],
      },
      'maps-visibility-reporting': {
        headline: ['Maps visibility', '& reporting'],
        buyer: 'Owners who want to know where they appear, and what it brings in.',
        outcome: 'A clear view of where you show up across your area, and which actions customers take.',
        problemSummary: 'Your position on the map changes from street to street. Searching once from your own office tells you very little.',
        deliverables: [
          { title: 'Area visibility check', detail: 'Your main searches, tested from several points across the area you serve.' },
          { title: 'Competitor comparison', detail: 'Who appears where you do not, and what their profile does better.' },
          { title: 'Local pages and matching details', detail: 'Website pages for real locations and services, with the same details everywhere.' },
          { title: 'Monthly action report', detail: 'Calls, directions, clicks and bookings, with the next steps in plain words.' },
        ],
        faqs: [
          { question: 'Why do we rank well at the office but not across town?', answer: 'Distance is one of the main factors in local results. We work on relevance and prominence, which can help you appear further away, but no one can remove distance.' },
          { question: 'Can we see which calls came from Google?', answer: 'The profile reports taps on the call button. With call tracking set up properly, you can also see which calls became customers.' },
          { question: 'How often do you check?', answer: 'We compare map visibility every month, using the same searches and the same points, so the results can be compared.' },
        ],
      },
    },
  },
};
