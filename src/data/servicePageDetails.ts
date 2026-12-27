export interface ServiceCardDetail {
  title: string;
  detail: string;
}

export interface ServiceFaqEntry {
  question: string;
  answer: string;
}

export interface ServiceStepEntry {
  number: string;
  window: string;
  title: string;
  detail: string;
}

export interface ServiceWidgetRow {
  label: string;
  tag: string;
}

export interface ServiceWidgetSpec {
  eyebrow: string;
  title: string;
  badge: string;
  rows: ServiceWidgetRow[];
  footerNote: string;
}

export interface SubServiceDetail {
  headline: [string, string];
  buyer: string;
  outcome: string;
  problemSummary: string;
  deliverables: ServiceCardDetail[];
  faqs: ServiceFaqEntry[];
}

export interface ServicePageExtension {
  heroHeadline: [string, string];
  heroSub: string;
  widget: ServiceWidgetSpec;
  painPoints: ServiceCardDetail[];
  deliverables: ServiceCardDetail[];
  processSteps: ServiceStepEntry[];
  faqs: ServiceFaqEntry[];
  relatedSlugs: string[];
  subServiceDetails: Record<string, SubServiceDetail>;
}

export const SERVICE_PAGE_EXTENSIONS: Record<string, ServicePageExtension> = {
  'aeo-geo': {
    heroHeadline: ['Get cited by AI engines', 'when buyers compare options.'],
    heroSub:
      'Buyers now ask ChatGPT, Gemini, Claude, Perplexity, and Google AI Overviews who to hire — and most brands watch competitors take the shortlist. Building on our engineering track record across 30+ AI automation clients since 2024, we structure your pages, entities, and citations for how modern answer engines retrieve sources.',
    widget: {
      eyebrow: 'What we manually check',
      title: '5 AI engines included in every AEO/GEO review',
      badge: 'Manual review · No fake score',
      rows: [
        { label: 'ChatGPT', tag: 'Buyer-prompt & citation check' },
        { label: 'Gemini', tag: 'Entity & schema corroboration' },
        { label: 'Claude', tag: 'Documentation & offer clarity' },
        { label: 'Perplexity', tag: 'Cited source & domain audit' },
        { label: 'Google AI Overviews', tag: 'Direct-answer & crawl check' },
      ],
      footerNote:
        'AEO/GEO is HeyDots’ expanded growth offer — manual baseline per domain, zero invented scores, and no ranking promises.',
    },
    painPoints: [
      {
        title: 'Buyers ask AI engines and get your competitors',
        detail:
          'Decision-makers prompt ChatGPT, Perplexity, and Gemini for category shortlists — and your rivals show up with clear positioning while your brand is missing.',
      },
      {
        title: 'Confused or outdated brand summaries',
        detail:
          'Models stitch together stale directory entries, vague slogans, or contradictory pages and misdescribe who you serve or what you actually offer.',
      },
      {
        title: 'Marketing copy built for slogans instead of retrieval',
        detail:
          'Pages without concrete deliverables, explicit buyer fit, comparison clarity, or valid JSON-LD give answer engines nothing trustworthy to quote.',
      },
    ],
    deliverables: [
      {
        title: 'Manual 5-engine prompt baseline',
        detail:
          'Hands-on testing across ChatGPT, Gemini, Claude, Perplexity, and Google AI Overviews documenting exactly where you appear and which competitors get recommended instead.',
      },
      {
        title: 'Entity & JSON-LD architecture',
        detail:
          'Clean Organization, Service, Product, Person, and FAQ structured data connecting your brand, founders, and offers with zero contradictions.',
      },
      {
        title: 'Citation-ready commercial pages',
        detail:
          'Rebuilt service, sub-service, and comparison pages with direct-answer summaries, clean spec tables, and verifiable factual statements.',
      },
      {
        title: 'Third-party corroboration roadmap',
        detail:
          'Audit and alignment of authoritative external profiles, partner ecosystems, and editorial references that retrieval-augmented models cross-check.',
      },
      {
        title: 'Crawler & llms.txt hygiene',
        detail:
          'Clean robots directives, semantic HTML, XML sitemaps, and concise machine-readable summaries built for modern search and AI crawlers.',
      },
      {
        title: 'Recurring visibility checkpoints',
        detail:
          'Scheduled manual re-checks of your commercial buyer prompt set paired with weekly shipping logs showing what changed and what ships next.',
      },
    ],
    processSteps: [
      {
        number: '01',
        window: 'Weeks 1–2',
        title: 'Manual 5-Engine Baseline',
        detail:
          'We start with your free AI visibility check and a full buyer-prompt audit across ChatGPT, Gemini, Claude, Perplexity, and Google AI Overviews.',
      },
      {
        number: '02',
        window: 'Weeks 2–4',
        title: 'Entity & Schema Foundation',
        detail:
          'We resolve conflicting brand facts, ship valid JSON-LD markup, and fix crawl and semantic-structure gaps directly in code.',
      },
      {
        number: '03',
        window: 'Weeks 4–8',
        title: 'Citation-Ready Publishing',
        detail:
          'We launch restructured commercial pages, direct-answer FAQ blocks, comparison guides, and third-party corroboration assets.',
      },
      {
        number: '04',
        window: 'Weeks 8–12',
        title: 'Re-Check & Weekly Iteration',
        detail:
          'We manually re-test your prompt library, tighten weak pages, and expand coverage into adjacent buyer-intent questions.',
      },
    ],
    faqs: [
      {
        question: 'Can you promise we will be recommended #1 in ChatGPT or Gemini?',
        answer:
          'No. AI answers are probabilistic and controlled by model providers — no honest agency can promise fixed rankings or recommendations. We build the cleanest technical, entity, content, and citation foundations and ship transparently every week.',
      },
      {
        question: 'Is AEO/GEO a new offer at HeyDots?',
        answer:
          'Yes — HeyDots was founded in 2024 as an AI automation agency serving 30+ real AI automation clients, and we expanded into AEO/GEO alongside SEO, Content, and Paid Ads so clients get one complete growth system. We never fabricate AEO numbers.',
      },
      {
        question: 'How does the free AI visibility check work?',
        answer:
          'Submit your domain below. Our founders’ team manually tests commercial buyer prompts across ChatGPT, Gemini, Claude, Perplexity, and Google AI Overviews, then walks you through real observations and priority fixes on a call.',
      },
      {
        question: 'How is AEO/GEO priced and scoped?',
        answer:
          'AEO/GEO is delivered inside The HeyDots Growth System from $5,000/month on a 90-day first term, paired with SEO, Content & Authority, AI Agents, and Paid Ads. Exact scope is confirmed on your call.',
      },
    ],
    relatedSlugs: ['seo', 'content-authority', 'ai-agents-automation'],
    subServiceDetails: {
      'ai-visibility-audit-tracking': {
        headline: ['AI Visibility Audit', '& Recurring Tracking'],
        buyer: 'Founders and growth leaders who want factual proof of whether ChatGPT, Gemini, Claude, Perplexity, and Google AI Overviews recommend them or their competitors.',
        outcome: 'A manual, documented 5-engine baseline plus recurring buyer-prompt tracking tied directly to weekly technical and content fixes.',
        problemSummary:
          'Prospects are already asking AI assistants who to shortlist in your category. Without disciplined manual prompt testing, teams stay blind to competitor citations, factual inaccuracies, and missing source coverage.',
        deliverables: [
          { title: 'Buyer-intent prompt library', detail: '25–50 commercial evaluation prompts mapped to your exact ICP, use cases, and category comparisons.' },
          { title: '5-engine manual baseline', detail: 'Recorded real outputs across ChatGPT, Gemini, Claude, Perplexity, and Google AI Overviews — zero synthetic scores.' },
          { title: 'Competitor citation teardown', detail: 'Exact breakdown of which rivals get recommended, which URLs models cite, and what structural signals they have.' },
          { title: 'Prioritized 90-day fix backlog', detail: 'Concrete sequence of schema, page, content, and entity updates scheduled into weekly shipping sprints.' },
        ],
        faqs: [
          { question: 'Do you use an instant automated score widget?', answer: 'No. Instant scores are mostly noise. We manually inspect real buyer-prompt responses and cited URLs across all 5 engines.' },
          { question: 'How often do you re-check prompts during a 90-day term?', answer: 'We run recurring manual checkpoints across the engagement and pair every report with the exact pages and schema shipped.' },
          { question: 'Can we test this with the Free AI Visibility Check first?', answer: 'Yes — submit your domain below and our founders’ team will manually review your current visibility and walk through findings on a call.' },
        ],
      },
      'generative-engine-optimization': {
        headline: ['Generative Engine', 'Optimization (GEO)'],
        buyer: 'B2B and high-consideration brands whose service pages read like vague brochures while competitors get clearly summarized by ChatGPT, Gemini, and Claude.',
        outcome: 'Fact-dense, unambiguously structured commercial pages that generative models can parse, corroborate, and summarize accurately.',
        problemSummary:
          'When buyers ask ChatGPT or Perplexity to compare providers, generative models skip abstract slogans and pull from pages with clear offer scope, buyer fit, structured tables, and verifiable details.',
        deliverables: [
          { title: 'Commercial page restructuring', detail: 'Rebuilding core service and solution URLs with clear offer definitions, deliverables, and scannable hierarchy.' },
          { title: 'Verifiable specification blocks', detail: 'Publishing explicit buyer-fit criteria, transparent scope framing, and concrete comparisons models can quote cleanly.' },
          { title: 'Topical completeness mapping', detail: 'Closing sub-topic and terminology gaps so models associate your domain with the complete commercial category.' },
          { title: 'Semantic HTML & crawl clarity', detail: 'Clean headings, tables, and server-readable structure so AI retrieval bots extract facts without confusion.' },
        ],
        faqs: [
          { question: 'Does GEO make pages robotic for human buyers?', answer: 'No — executive buyers appreciate clear scope, honest fit criteria, and direct language just as much as AI models do.' },
          { question: 'Do you publish mass AI-generated filler pages?', answer: 'Never. Every GEO page is authored around your real capabilities and reviewed directly with your team.' },
          { question: 'How does GEO work with SEO?', answer: 'GEO strengthens the exact same commercial pages, internal links, and semantic clarity that Google Search rewards.' },
        ],
      },
      'answer-engine-optimization': {
        headline: ['Answer Engine', 'Optimization (AEO)'],
        buyer: 'Teams losing high-intent pre-purchase questions in Google AI Overviews, Perplexity, and ChatGPT to concise competitor answers.',
        outcome: 'Direct-answer content blocks, structured comparisons, and clean JSON-LD schema engineered around real buyer questions.',
        problemSummary:
          'Buyers ask specific evaluation questions — pricing models, implementation timelines, integrations, and alternatives — and answer engines prioritize pages that respond crisply and directly.',
        deliverables: [
          { title: 'Discovery-call question mining', detail: 'Capturing the exact pre-sale questions prospects ask before booking and mapping them to commercial URLs.' },
          { title: 'Direct-answer content modules', detail: 'Concise, verifiable first-sentence answers paired with thorough operational explanations underneath.' },
          { title: 'Clean FAQ & Service JSON-LD', detail: 'Standards-compliant structured data matching visible page copy with zero spam or fabricated rating markup.' },
          { title: 'Honest comparison & fit guides', detail: 'Clear, qualitative category comparisons helping both buyers and answer engines understand where your system excels.' },
        ],
        faqs: [
          { question: 'Where do AEO answer blocks live?', answer: 'Across core service pages, dedicated sub-service pages, comparison guides, and structured FAQ hubs.' },
          { question: 'Does AEO support Google AI Overviews as well as ChatGPT?', answer: 'Yes — concise answer structure paired with clean technical SEO directly supports retrieval in both Google AI Overviews and LLM assistants.' },
          { question: 'Will you promise AI Overview placement?', answer: 'No. We never promise placement controlled by Google or model providers; we commit to shipping rigorous, verifiable answer architecture every week.' },
        ],
      },
      'ai-citations-entity-building': {
        headline: ['AI Citations &', 'Entity Building'],
        buyer: 'Growing companies whose brand facts, founder names, and category positioning conflict across external sites — causing AI engines to overlook or mislabel them.',
        outcome: 'Consistent entity signals and credible third-party citations across the web sources AI engines cross-check.',
        problemSummary:
          'Answer engines corroborate claims across multiple domains. When your website, LinkedIn, partner pages, and press mentions tell different stories, models hesitate to cite you ahead of clearer competitors.',
        deliverables: [
          { title: 'Cross-web entity audit', detail: 'Auditing brand descriptions, founder attribution, founding year, and service labels across external profiles and directories.' },
          { title: 'Organization & Person schema graph', detail: 'Linking company identity, founders, service catalog, and verified sameAs profiles in clean JSON-LD.' },
          { title: 'Authoritative citation roadmap', detail: 'Prioritizing credible industry publications, partner write-ups, and relevant directories worth earning.' },
          { title: 'Corroboration publishing', detail: 'Aligning founder essays, guest briefs, and partner mentions around consistent category terminology.' },
        ],
        faqs: [
          { question: 'Do you buy bulk directory links or paid link farms?', answer: 'Never. We focus on factual consistency, legitimate editorial mentions, and genuine partner corroboration.' },
          { question: 'Why are founder entities part of AEO/GEO?', answer: 'Connecting real founders and real company history to your brand entity helps models verify authenticity and domain authority.' },
          { question: 'How quickly do external citations show up in AI answers?', answer: 'On-site schema and profile consistency ship in Weeks 2–4; third-party corroboration compounds steadily over the 90-day first term.' },
        ],
      },
    },
  },

  seo: {
    heroHeadline: ['Technical & commercial SEO', 'built for Google and AI search.'],
    heroSub:
      'Modern AI assistants ground answers in the live search index. We fix crawl and indexation blockers directly in code, build commercial site architecture, and earn real editorial authority — strengthening Google organic demand and AEO/GEO retrieval together.',
    widget: {
      eyebrow: 'Crawl · Index · Authority Checklist',
      title: 'What we inspect and ship for SEO + AEO',
      badge: 'Code-level execution',
      rows: [
        { label: 'Crawl & Indexation Hygiene', tag: 'Canonicals · robots · XML' },
        { label: 'Core Web Vitals & JS Render', tag: 'Fast crawlable HTML' },
        { label: 'Commercial URL Architecture', tag: 'Service & revenue silos' },
        { label: 'Structured Schema Graph', tag: 'SEO + AEO JSON-LD' },
        { label: 'Editorial Authority & PR', tag: 'Credible domain signals' },
      ],
      footerNote: 'Execution checklist only — zero fabricated traffic charts or ranking promises.',
    },
    painPoints: [
      {
        title: 'Sites Google and AI bots cannot crawl cleanly',
        detail:
          'Broken canonicals, client-only JS rendering, redirect chains, and slow Core Web Vitals silently suppress your highest-intent commercial pages.',
      },
      {
        title: 'SEO audits that sit untouched in spreadsheets',
        detail:
          'Traditional agencies deliver 80-page decks your developers never have time to implement, leaving the same technical blockers live for months.',
      },
      {
        title: 'Blog traffic disconnected from revenue pages',
        detail:
          'Top-of-funnel posts draw passive readers while service, local, and product/category revenue pages stay thin, buried, or cannibalized.',
      },
    ],
    deliverables: [
      {
        title: 'Code-level technical SEO fixes',
        detail:
          'Direct engineering fixes for crawl traps, canonicals, sitemaps, structured data, and Core Web Vitals — shipped cleanly in your repo or CMS.',
      },
      {
        title: 'Commercial URL & internal-link silos',
        detail:
          'Structured parent/child service, category, and comparison hierarchies directing authority straight to pages that book calls or drive orders.',
      },
      {
        title: 'Unified SEO + AEO page architecture',
        detail:
          'Semantic headings, clean metadata, and direct-answer sections built so Google Search and AI grounding pipelines parse the same clear facts.',
      },
      {
        title: 'Editorial authority & digital PR',
        detail:
          'Research-led pitches, founder commentary, and partner collaborations that earn credible third-party mentions without spam tactics.',
      },
      {
        title: 'Local & e-commerce revenue pages',
        detail:
          'Location-driven service pages for regional buyers plus clean collection/product taxonomy and schema for e-commerce stores.',
      },
      {
        title: 'Transparent search & pipeline reporting',
        detail:
          'Weekly shipping logs paired with Search Console index coverage, commercial query trends, and CRM-tracked leads.',
      },
    ],
    processSteps: [
      {
        number: '01',
        window: 'Weeks 1–2',
        title: 'Crawl, Index & Intent Audit',
        detail: 'Full technical crawl, Search Console review, and commercial keyword-to-URL mapping paired with your AI visibility baseline.',
      },
      {
        number: '02',
        window: 'Weeks 2–4',
        title: 'Ship Technical & Speed Fixes',
        detail: 'Resolve indexation blockers, canonical conflicts, schema errors, Core Web Vitals, and internal links directly in code.',
      },
      {
        number: '03',
        window: 'Weeks 4–8',
        title: 'Launch Commercial & Revenue Pages',
        detail: 'Roll out structured service, sub-service, local, and category pages engineered for both Google rankings and AI citations.',
      },
      {
        number: '04',
        window: 'Weeks 8–12',
        title: 'Build Authority & Iterate Weekly',
        detail: 'Execute editorial PR outreach, prune underperforming URLs, and refine commercial pages from real search query data.',
      },
    ],
    faqs: [
      {
        question: 'Why do SEO and AEO/GEO belong together?',
        answer:
          'ChatGPT, Perplexity, Gemini, and Google AI Overviews retrieve live web pages and trust authoritative domains. Clean technical SEO ensures crawlers index your commercial pages reliably, while AEO/GEO structures those pages so models cite you accurately.',
      },
      {
        question: 'Do you promise #1 Google rankings or fixed traffic lifts?',
        answer:
          'No. Search algorithms and competition are outside any agency’s direct control. We commit to shipping code-level technical fixes, clean architecture, commercial pages, and disciplined authority work every week with full transparency.',
      },
      {
        question: 'Do you implement technical fixes yourselves or hand over a spreadsheet?',
        answer:
          'Our engineers ship technical SEO, metadata, schema, and page upgrades directly in your codebase or CMS whenever repo access is provided.',
      },
      {
        question: 'How is SEO scoped inside the HeyDots Growth System?',
        answer:
          'SEO runs alongside AEO/GEO, Content & Authority, AI Agents, and Paid Ads from $5,000/month on a 90-day first term — exact deliverables confirmed on your call.',
      },
    ],
    relatedSlugs: ['aeo-geo', 'content-authority', 'ai-agents-automation'],
    subServiceDetails: {
      'technical-seo': {
        headline: ['Technical SEO', 'Shipped Directly in Code'],
        buyer: 'Engineering-led B2B, SaaS, and commerce teams whose sites Google and AI crawlers cannot crawl, render, or index cleanly.',
        outcome: 'A crawl-clean, fast-loading codebase where commercial URLs index reliably and pass technical SEO and AI crawler checks.',
        problemSummary:
          'Great content stays invisible when Googlebot hits client-only JavaScript traps, broken canonicals, redirect loops, bloated scripts, or duplicate index bloat.',
        deliverables: [
          { title: 'Crawl & indexation repair', detail: 'Fixing redirect chains, 404 leaks, canonical conflicts, robots directives, and XML sitemap hygiene.' },
          { title: 'Core Web Vitals & bundle speed', detail: 'Image optimization, font strategy, code splitting, and layout-shift removal across desktop and mobile.' },
          { title: 'JS rendering & semantic HTML', detail: 'Ensuring metadata, headings, internal links, and primary copy render cleanly for both search and AI crawlers.' },
          { title: 'Schema & Search Console governance', detail: 'Validating clean JSON-LD templates and monitoring index coverage after every deployment.' },
        ],
        faqs: [
          { question: 'Which frameworks and CMS platforms do you fix?', answer: 'React, Next.js, Vite, Webflow, WordPress, Shopify, and custom headless architectures.' },
          { question: 'Will technical changes risk breaking live URLs?', answer: 'No — every redirect map, canonical rule, and build is verified on preview before promotion.' },
          { question: 'Does technical SEO improve AI visibility too?', answer: 'Yes — fast, semantic, crawlable pages with valid schema are far easier for AI retrieval pipelines to ingest.' },
        ],
      },
      'on-page-seo-architecture': {
        headline: ['On-Page SEO &', 'Site Architecture'],
        buyer: 'Companies whose commercial offers are crammed onto one generic page or diluted across cannibalizing URLs.',
        outcome: 'Clean parent/child service silos, sharp on-page intent alignment, and internal linking that directs authority to pipeline pages.',
        problemSummary:
          'When multiple pages compete for the same commercial intent — or core services lack dedicated URLs — search engines struggle to pick a winner and buyers bounce.',
        deliverables: [
          { title: 'Commercial URL matrix', detail: 'Architecting clear service, sub-service, and comparison URLs with zero keyword cannibalization.' },
          { title: 'Title, meta & heading hierarchy', detail: 'Writing crisp, intent-aligned titles, descriptions, and semantic H1–H3 structures for every key URL.' },
          { title: 'Intentional internal link graph', detail: 'Connecting hub pages, sub-services, and supporting playbooks so link equity flows to revenue pages.' },
          { title: 'Search-to-conversion alignment', detail: 'Pairing commercial search intent with honest proof, clear scope, and frictionless booking CTAs.' },
        ],
        faqs: [
          { question: 'Will on-page work make our copy read like keyword stuffing?', answer: 'Never. Copy is written for senior human buyers first, supported by clean semantic structure underneath.' },
          { question: 'How does site architecture help AEO/GEO?', answer: 'Dedicated, cleanly scoped URLs make it obvious to AI engines which exact page answers each buyer question.' },
          { question: 'Do you restructure existing pages or build new ones?', answer: 'Both — we consolidate weak/overlapping URLs and build missing high-intent commercial pages.' },
        ],
      },
      'authority-digital-pr': {
        headline: ['Authority &', 'Digital PR'],
        buyer: 'Strong operators losing search and AI visibility to weaker competitors simply because rivals carry stronger third-party domain mentions.',
        outcome: 'Credible editorial placements, partner mentions, and link-worthy assets that build real domain trust without spam.',
        problemSummary:
          'On-site optimization alone hits a ceiling in competitive categories; Google and AI models look for independent corroboration from respected industry domains.',
        deliverables: [
          { title: 'Competitor authority gap audit', detail: 'Mapping the publications, partner ecosystems, and industry resources citing your top category peers.' },
          { title: 'Founder commentary & PR angles', detail: 'Turning real operational insight from your leadership into credible pitches editors actually want.' },
          { title: 'Citable reference assets', detail: 'Publishing structured checklists, frameworks, and teardowns that industry peers naturally reference.' },
          { title: 'Partner & ecosystem corroboration', detail: 'Coordinating integration listings, guest briefings, and co-marketed brand mentions.' },
        ],
        faqs: [
          { question: 'Do you sell fixed monthly link counts or use link farms?', answer: 'Never. Paid link schemes create long-term risk; we commit to legitimate editorial angles, relevant domains, and full reporting transparency.' },
          { question: 'How does Digital PR help AI recommendations?', answer: 'Authoritative third-party mentions strengthen the exact entity corroboration signals LLMs check when recommending brands.' },
          { question: 'Do founders review PR quotes before anything goes out?', answer: 'Always — every attributed founder quote is approved before pitching.' },
        ],
      },
      'local-ecommerce-seo': {
        headline: ['Local &', 'E-commerce SEO'],
        buyer: 'Location-driven service businesses competing for regional buyers and e-commerce brands relying on product and category revenue pages.',
        outcome: 'Clean collection/product taxonomies, rich local and product schema, and conversion-focused regional or catalog landing pages.',
        problemSummary:
          'E-commerce catalogs bleed crawl equity across thousands of duplicate filter URLs while revenue-driving collections stay thin; local businesses lose high-intent regional searches to inconsistent location pages and profiles.',
        deliverables: [
          { title: 'Product & category revenue page optimization', detail: 'Upgrading collection architecture, faceted-filter canonicals, and buying-guide copy on high-margin catalog URLs.' },
          { title: 'Location-driven local SEO pages', detail: 'Structuring distinct, non-duplicate service-area pages and consistent local entity signals for regional buyers.' },
          { title: 'Product, Offer & LocalBusiness schema', detail: 'Shipping clean JSON-LD covering catalog specs, availability, service areas, and brand entities.' },
          { title: 'Cross-channel shopping & search hygiene', detail: 'Aligning clean landing pages with Google Search and Google AI Overviews.' },
        ],
        faqs: [
          { question: 'Do you handle both local service businesses and e-commerce catalogs?', answer: 'Yes — we tailor the architecture to your exact revenue model, whether regional service areas or multi-category product catalogs.' },
          { question: 'How do you stop Shopify or filter URLs from bloating the index?', answer: 'We configure strict canonical, parameter, and internal-linking governance so crawlers focus on revenue collections and products.' },
          { question: 'Can this connect with our paid ads and conversion pages?', answer: 'Yes — cleaner category, product, and local pages immediately strengthen conversion rates for ChatGPT Ads and Reddit Ads too.' },
        ],
      },
    },
  },

  'content-authority': {
    heroHeadline: ['Become the cited source', 'buyers and AI trust.'],
    heroSub:
      'Most brand blogs rank nowhere in search and get cited by zero AI engines because they publish generic filler. We turn your founders’ and team’s real expertise into citation-ready guides, sharp conversion copy, and distributed thought leadership.',
    widget: {
      eyebrow: 'Editorial Content Pipeline',
      title: 'How founder expertise becomes cited authority',
      badge: 'Human-led · Citation-ready',
      rows: [
        { label: '01 · Founder & SME Interviews', tag: 'Real insights extracted' },
        { label: '02 · Commercial Strategy & Briefs', tag: 'Buyer + AI prompt mapped' },
        { label: '03 · Citation-Ready Drafting', tag: 'Verifiable facts & tables' },
        { label: '04 · Conversion Copy Polish', tag: 'Executive clarity & CTAs' },
        { label: '05 · Multi-Channel Distribution', tag: 'LinkedIn · email · sales' },
      ],
      footerNote: 'Editorial pipeline view — zero invented traffic projections or lead counts.',
    },
    painPoints: [
      {
        title: 'Content that ranks nowhere and gets cited by no AI',
        detail:
          'Thin, generic blog posts repeat surface-level advice already found on a thousand sites — so neither Google nor ChatGPT, Perplexity, or Gemini has any reason to reference your brand.',
      },
      {
        title: 'Founder expertise trapped inside sales calls',
        detail:
          'Your strongest category arguments, technical nuance, and buyer objections get explained verbally on calls instead of living as authoritative pages prospects read first.',
      },
      {
        title: 'Articles published into silence',
        detail:
          'Even strong essays lose momentum when they sit buried on a blog without structured LinkedIn distribution, newsletter framing, or sales enablement handoff.',
      },
    ],
    deliverables: [
      {
        title: 'Commercial editorial roadmap',
        detail:
          'Prioritized 90-day content strategy anchored to real sales objections, category comparisons, and AI visibility prompt gaps.',
      },
      {
        title: 'Citation-ready guides & comparison pages',
        detail:
          'Structured, fact-dense pages formatted with crisp takeaways, clear definitions, and verifiable details built for both human executives and AI engines.',
      },
      {
        title: 'Founder thought leadership program',
        detail:
          'Short recurring founder interviews shaped into authentic LinkedIn posts, essays, and market memos that sound unmistakably like your leadership.',
      },
      {
        title: 'Conversion page copywriting',
        detail:
          'Sharp homepage, service-page, and campaign landing copy that clarifies buyer fit and scope in seconds without hollow buzzwords.',
      },
      {
        title: 'Multi-channel distribution engine',
        detail:
          'Repurposing every flagship asset across LinkedIn, newsletters, partner channels, and sales follow-up so decision-makers actually see it.',
      },
      {
        title: 'Editorial QA & factual governance',
        detail:
          'Rigorous review standards ensuring every published piece reflects true company capabilities with zero fabricated claims or generic AI slop.',
      },
    ],
    processSteps: [
      {
        number: '01',
        window: 'Weeks 1–2',
        title: 'Voice, Objections & Gap Audit',
        detail: 'Interview founders, mine real sales-call questions, and review where current pages fail to rank or earn AI citations.',
      },
      {
        number: '02',
        window: 'Weeks 2–4',
        title: 'Messaging & Editorial Roadmap',
        detail: 'Tighten core commercial page copy and lock your 90-day citation-ready publishing and founder-content calendar.',
      },
      {
        number: '03',
        window: 'Weeks 4–8',
        title: 'Weekly Editorial Shipping',
        detail: 'Publish structured guides, comparison pages, conversion copy, and founder LinkedIn assets on a steady weekly rhythm.',
      },
      {
        number: '04',
        window: 'Weeks 8–12',
        title: 'Distribute & Amplify',
        detail: 'Repurpose top-resonating assets across newsletters, sales enablement, and LinkedIn.',
      },
    ],
    faqs: [
      {
        question: 'How much founder time does Content & Authority require?',
        answer:
          'Typically one focused 30-minute interview every couple of weeks plus lightweight async approval. Our team handles research, structuring, drafting, editing, and publishing.',
      },
      {
        question: 'What makes content “citation-ready” for AI engines?',
        answer:
          'Original company perspective, unambiguous definitions, structured comparison tables, direct answers to buyer questions, and consistent entity facts — the exact opposite of generic AI-generated filler.',
      },
      {
        question: 'Can you promise specific traffic or lead counts from content?',
        answer:
          'No — real demand depends on category competition and market timing. We commit to shipping original, citation-ready assets and consistent distribution every week inside your 90-day first term.',
      },
      {
        question: 'How does Content & Authority connect to your other services?',
        answer:
          'Inside the HeyDots Growth System (from $5,000/month), every piece reinforces AEO/GEO and SEO pages, feeds high-trust Paid Ads creative, and equips your AI follow-up agents with accurate source material.',
      },
    ],
    relatedSlugs: ['aeo-geo', 'seo', 'paid-ads'],
    subServiceDetails: {
      'content-strategy': {
        headline: ['Commercial Content', 'Strategy'],
        buyer: 'Brands publishing ad-hoc blog articles that rank nowhere in Google and get ignored by ChatGPT, Perplexity, and senior buyers.',
        outcome: 'A focused 90-day editorial architecture mapped directly to commercial buyer questions, AEO/GEO gaps, and sales conversations.',
        problemSummary:
          'Random beginner blog topics waste months of effort. A commercial strategy starts from the exact questions buyers ask right before choosing a vendor.',
        deliverables: [
          { title: 'Sales-call & objection mining', detail: 'Capturing real buyer questions, pricing concerns, and comparison criteria straight from your team.' },
          { title: 'AEO/GEO + SEO topic matrix', detail: 'Mapping high-intent commercial guides, comparison pages, and entity-building briefs.' },
          { title: 'Existing content audit', detail: 'Deciding which legacy posts to upgrade, consolidate, or prune so weak content stops dragging down quality.' },
          { title: '90-day production calendar', detail: 'Clear weekly publishing sequence synchronized with web, SEO, and paid ad launches.' },
        ],
        faqs: [
          { question: 'How do you pick topics without chasing vanity keywords?', answer: 'We prioritize buyer-intent comparison queries, AI visibility prompt gaps, and objections your sales team hears every week.' },
          { question: 'Do you audit what we already published?', answer: 'Yes — Week 1 reviews existing URLs so we fix high-potential pages before writing net-new guides.' },
          { question: 'Does HeyDots also write and ship the calendar?', answer: 'Yes — strategy and weekly execution run together inside the done-for-you system.' },
        ],
      },
      'thought-leadership-founder-content': {
        headline: ['Thought Leadership &', 'Founder Content'],
        buyer: 'Founders and domain experts who have deep market authority but lack the time to become the visible, cited voice in their category.',
        outcome: 'Authentic founder essays and LinkedIn programs that build buyer familiarity before discovery calls and reinforce brand entity trust.',
        problemSummary:
          'High-ticket buyers research founders before booking a call, and AI engines increasingly associate credible expertise with named leaders. Silence leaves that trust on the table.',
        deliverables: [
          { title: 'Interview-led extraction', detail: 'Short recurring sessions turning founder conviction, lessons, and frameworks into structured raw material.' },
          { title: 'Weekly LinkedIn executive cadence', detail: 'Sharp, substance-first posts written in your genuine voice — zero cringe engagement bait.' },
          { title: 'Owned flagship perspective essays', detail: 'Deep category memos published on your site so both readers and AI crawlers can reference your POV.' },
          { title: 'PR & ad amplification readiness', detail: 'Packaging strongest founder takes for digital PR pitches and paid campaigns.' },
        ],
        faqs: [
          { question: 'Will it sound generic or ghostwritten?', answer: 'No — every piece starts from your actual words and reasoning from live interviews, refined through your feedback.' },
          { question: 'Do founders approve every post before publishing?', answer: 'Always. Nothing publishes under a founder’s name without explicit approval.' },
          { question: 'Why does founder content help AI visibility?', answer: 'Named expert commentary published consistently across your domain and LinkedIn reinforces real brand authority and entity clarity.' },
        ],
      },
      'conversion-copywriting': {
        headline: ['Conversion', 'Copywriting'],
        buyer: 'Teams whose homepage, service pages, and landing funnels sound vague — forcing qualified visitors to guess what they actually buy.',
        outcome: 'Clear, grounded commercial copy that helps skeptical executives grasp fit, scope, and next steps in seconds.',
        problemSummary:
          'Clever taglines and buzzwords hide real value. Clear positioning, specific deliverables, and honest fit criteria convert high-intent traffic far better.',
        deliverables: [
          { title: 'Positioning & friction audit', detail: 'Pinpointing abstract slogans, buried offers, and unanswered buyer doubts across core URLs.' },
          { title: 'Homepage & service-page rewrites', detail: 'Structuring headlines, buyer-fit blocks, deliverables, pricing clarity, and honest FAQs.' },
          { title: 'Paid campaign landing copy', detail: 'Message-matched copy built specifically for ChatGPT Ads and Reddit Ads clicks.' },
          { title: 'Form, CTA & microcopy polish', detail: 'Clear labels, honest trust lines, and friction-free next steps that increase qualified bookings.' },
        ],
        faqs: [
          { question: 'Do you also implement the rewritten copy into our site?', answer: 'Yes — our engineering team ships the updated layouts and copy directly in code.' },
          { question: 'Will you add artificial urgency or inflated claims?', answer: 'Never. Credibility with $5,000+/month buyers comes from clarity and honesty, not hype.' },
          { question: 'How do you keep technical copy accurate?', answer: 'We interview your product and engineering leads directly so every claim stays precise.' },
        ],
      },
      'content-distribution': {
        headline: ['Content', 'Distribution'],
        buyer: 'Companies investing in strong editorial assets that go unseen because there is no structured distribution engine behind them.',
        outcome: 'A repeatable multi-channel distribution cadence turning every flagship guide into sustained buyer touchpoints across owned and social channels.',
        problemSummary:
          'Hitting publish on a blog is not distribution. Without structured repurposing across LinkedIn, email, partners, and sales follow-up, even great work disappears.',
        deliverables: [
          { title: 'Flagship asset atomization', detail: 'Transforming each core guide into LinkedIn posts, executive summaries, and visual breakdowns.' },
          { title: 'Newsletter & nurture packaging', detail: 'Delivering high-signal briefs to subscribers and prospects evaluating your category.' },
          { title: 'Sales enablement library', detail: 'Giving founders and reps exact links and summaries to send after discovery calls.' },
          { title: 'Paid retargeting handoff', detail: 'Feeding proven authority assets directly into Reddit Ads and ChatGPT Ads campaigns.' },
        ],
        faqs: [
          { question: 'Which distribution channels do you focus on?', answer: 'The channels your buyers actually read — primarily LinkedIn, email newsletters, owned site hubs, and partner ecosystems.' },
          { question: 'Does distribution help earn AI citations?', answer: 'Yes — putting verifiable frameworks in front of industry peers increases natural third-party mentions and corroboration.' },
          { question: 'Can workflows automate the repetitive publishing steps?', answer: 'Yes — our automation team streamlines scheduling and CRM tracking while editorial quality stays human-led.' },
        ],
      },
    },
  },

  'ai-agents-automation': {
    heroHeadline: ['Production AI agents', 'built for real operations.'],
    heroSub:
      'Built on our real track record across 30+ AI automation clients since 2024 — we engineer grounded chat and voice agents, fast lead qualification, reliable CRM pipelines, and internal ops copilots with explicit human handoff and safety controls.',
    widget: {
      eyebrow: 'Agent Execution Flow',
      title: 'Grounded automation with human oversight',
      badge: '30+ real AI clients',
      rows: [
        { label: '01 · Inbound Event Trigger', tag: 'Forms · ads · chat · phone' },
        { label: '02 · Scoped Knowledge Lookup', tag: 'Approved docs only' },
        { label: '03 · Deterministic Guardrails', tag: 'Rules & field checks' },
        { label: '04 · Human Escalation Gate', tag: 'Context-rich handoff' },
        { label: '05 · CRM & Calendar Sync', tag: 'Logged with retries' },
      ],
      footerNote: 'Architecture flow — built for 30+ AI automation clients; zero fabricated time-saved claims.',
    },
    painPoints: [
      {
        title: 'Teams losing qualified leads to slow follow-up',
        detail:
          'Prospects submit forms or call outside office hours and wait half a day for a manual reply — cooling off before your team ever reaches out.',
      },
      {
        title: 'Ops teams buried in manual handoffs',
        detail:
          'Staff copy-paste between forms, CRMs, project boards, and billing systems while fragile no-code zaps fail silently with zero alerts.',
      },
      {
        title: 'Ungrounded AI demos nobody trusts near customers',
        detail:
          'Generic bots guess pricing, invent policies, and lack human escalation paths — creating risk instead of operational leverage.',
      },
    ],
    deliverables: [
      {
        title: 'Grounded AI chat & voice agents',
        detail:
          'Inbound assistants constrained strictly to your approved docs and pricing that answer questions, qualify fit, book calendar slots, and escalate edge cases.',
      },
      {
        title: 'Lead qualification & follow-up workflows',
        detail:
          'Instant enrichment, fit routing, and contextual multi-channel follow-up triggered automatically from web forms, ad leads, and inbound messages.',
      },
      {
        title: 'Fault-tolerant CRM & ops pipelines',
        detail:
          'Observable integrations spanning your CRM, calendars, email/messaging inboxes, ticketing tools, knowledge bases, billing systems, and REST/webhook APIs.',
      },
      {
        title: 'Internal ops & reporting copilots',
        detail:
          'Role-scoped internal assistants over company documentation and operational records that draft briefs and answer recurring team questions.',
      },
      {
        title: 'Human-handoff & safety guardrails',
        detail:
          'Deterministic validation checks, explicit human approval gates for high-stakes actions, full transcript logs, and clean escalation into team chat.',
      },
      {
        title: 'Ongoing monitoring & reliability care',
        detail:
          'Weekly review of live transcripts, prompt tuning, retry/error alerting, and workflow updates as your stack and offers evolve.',
      },
    ],
    processSteps: [
      {
        number: '01',
        window: 'Weeks 1–2',
        title: 'Workflow & Integration Mapping',
        detail: 'Audit inbound lead capture, CRM data flow, manual ops handoffs, and exact safety boundaries across your existing stack.',
      },
      {
        number: '02',
        window: 'Weeks 2–4',
        title: 'Guardrail & Data Architecture',
        detail: 'Structure approved knowledge sources, deterministic validation checks, permissions, and human-handoff rules before coding.',
      },
      {
        number: '03',
        window: 'Weeks 4–8',
        title: 'Production Engineering & QA',
        detail: 'Ship tested AI agents and webhook/CRM pipelines into staging, verify edge cases with your team, and promote cleanly to production.',
      },
      {
        number: '04',
        window: 'Weeks 8–12',
        title: 'Monitor, Refine & Expand',
        detail: 'Review live logs and escalation patterns weekly, tighten accuracy, and automate the next highest-friction operational handoff.',
      },
    ],
    faqs: [
      {
        question: 'What is HeyDots’ real background in AI automation?',
        answer:
          'HeyDots was founded in 2024 as an AI automation agency and has built production agents and workflows for 30+ real AI automation clients. This pillar is our original core strength.',
      },
      {
        question: 'What categories of tools can you integrate with?',
        answer:
          'We connect across standard business tool categories — CRM platforms, scheduling calendars, email and messaging inboxes, internal knowledge bases, helpdesks, billing tools, databases, and custom REST or webhook APIs.',
      },
      {
        question: 'How do you keep AI agents safe around customers and company data?',
        answer:
          'Every agent uses scoped retrieval over approved documentation, deterministic field checks, full logging, and explicit human-handoff triggers when confidence is low or an action is sensitive. Client data is never used to train public models.',
      },
      {
        question: 'How is AI Agents & Automation priced?',
        answer:
          'Delivered inside The HeyDots Growth System from $5,000/month on a 90-day first term alongside AEO/GEO, SEO, Content & Authority, and Paid Ads. Exact workflow scope is confirmed on your call.',
      },
    ],
    relatedSlugs: ['paid-ads', 'aeo-geo', 'content-authority'],
    subServiceDetails: {
      'ai-chat-voice-agents': {
        headline: ['AI Chat &', 'Voice Agents'],
        buyer: 'Sales and support teams losing high-intent website visitors and phone callers after hours or drowning in repetitive pre-sale questions.',
        outcome: 'Grounded 24/7 chat and voice assistants that answer strictly from approved docs, book meetings directly, and escalate smoothly to humans.',
        problemSummary:
          'Buyers want direct answers before committing to a call. Slow inbox replies lose warm prospects, while ungrounded off-the-shelf bots damage brand trust.',
        deliverables: [
          { title: 'Scoped knowledge grounding', detail: 'Connecting approved offer docs, policies, and FAQs with clear boundaries against off-script guessing.' },
          { title: 'Calendar qualification & booking', detail: 'Checking live availability, gathering key fit details, and booking meetings straight onto your team’s calendar.' },
          { title: 'Context-rich human handoff', detail: 'Instant escalation to your team inbox or chat channel with a clean conversation summary whenever human judgment is needed.' },
          { title: 'Transcript logging & QA', detail: 'Structured interaction logs reviewed weekly to refine phrasing and close newly observed edge cases.' },
        ],
        faqs: [
          { question: 'What happens when a caller or visitor asks something outside our documentation?', answer: 'The agent is instructed never to fabricate policies or pricing — it acknowledges the question and routes immediately to a human follow-up.' },
          { question: 'Can the agent connect to our scheduling calendar and CRM?', answer: 'Yes — bookings, lead details, and conversation summaries sync directly into your CRM and scheduling stack.' },
          { question: 'Do you build both website chat and phone voice workflows?', answer: 'Yes — both web chat assistants and inbound/outbound voice agents are engineered with strict latency and safety testing.' },
        ],
      },
      'lead-qualification-follow-up': {
        headline: ['Lead Qualification &', 'Follow-Up Automation'],
        buyer: 'Revenue teams generating inbound leads from search, ads, and referrals who lose deals to slow manual research and inconsistent follow-up.',
        outcome: 'Immediate lead enrichment, transparent fit routing, and contextual follow-up that pauses the instant a human steps in.',
        problemSummary:
          'Earning attention through AEO/GEO, SEO, and Paid Ads falls flat if inbound requests sit unworked for hours before anyone checks fit or sends a tailored reply.',
        deliverables: [
          { title: 'Automated lead enrichment', detail: 'Appending clean domain, company, and submission context into your CRM seconds after a form or ad lead arrives.' },
          { title: 'Deterministic fit routing', detail: 'Assigning prospects to the right owner, booking link, or nurture track using transparent rules you approve.' },
          { title: 'Contextual follow-up flows', detail: 'Tailored email and messaging check-ins matched to the exact service or visibility check the buyer requested.' },
          { title: 'Human-reply instant pause', detail: 'Automatic halt on all automated follow-ups the moment a prospect replies or a founder takes over the thread.' },
        ],
        faqs: [
          { question: 'Will automated messages ever collide with our team’s manual replies?', answer: 'No — reply detection and CRM status triggers pause automation immediately so your team always controls active conversations.' },
          { question: 'Does this cover leads from Paid Ads as well as website forms?', answer: 'Yes — leads from website forms, paid ad forms, and chat assistants all enter one unified qualification pipeline.' },
          { question: 'Do we approve every message template and routing rule?', answer: 'Always. Nothing sends to prospects without founder approval and staging tests.' },
        ],
      },
      'crm-workflow-automation': {
        headline: ['CRM & Workflow', 'Automation'],
        buyer: 'Operations leaders buried in manual copy-paste handoffs, duplicate CRM records, and brittle no-code workflows that break silently.',
        outcome: 'Observable, fault-tolerant pipelines keeping your CRM, forms, calendars, team chat, billing, and onboarding synchronized cleanly.',
        problemSummary:
          'When marketing, sales, and delivery tools drift out of sync, teams spend hours reconciling records manually and leadership loses trust in pipeline reporting.',
        deliverables: [
          { title: 'CRM hygiene & attribution schema', detail: 'Standardizing deal stages, source tracking, and deduplication rules across inbound channels.' },
          { title: 'Resilient API & webhook pipelines', detail: 'Engineering clean bridges across CRMs, forms, calendars, messaging, billing, and internal databases with retry handling.' },
          { title: 'Automated onboarding handoffs', detail: 'Generating kickoff tasks, internal alerts, and client workspace checklists automatically when deals close.' },
          { title: 'Error alerting & documentation', detail: 'Clear operational runbooks and instant failure alerts so issues surface immediately instead of dropping leads.' },
        ],
        faqs: [
          { question: 'Can you clean up messy existing automation setups?', answer: 'Yes — we regularly audit and refactor fragile multi-step zaps into clean, documented workflows with proper error handling.' },
          { question: 'What happens if an external API temporarily fails?', answer: 'We build idempotent retries, dead-letter logging, and instant team alerts so submissions are never silently lost.' },
          { question: 'Do we keep ownership of all workflows and code?', answer: 'Yes — every workflow, integration script, and runbook runs inside your accounts and belongs to you.' },
        ],
      },
      'internal-ops-copilots': {
        headline: ['Internal Ops', 'Copilots'],
        buyer: 'Operators and delivery teams whose SOPs, client briefs, and recurring reports are scattered across docs, chat threads, and ticket queues.',
        outcome: 'Private, role-scoped internal assistants that retrieve verified company knowledge and draft operational summaries for human review.',
        problemSummary:
          'Teams waste hours digging through folders for policies, onboarding details, and historical account context — slowing delivery and straining senior staff.',
        deliverables: [
          { title: 'Scoped internal knowledge sync', detail: 'Connecting approved internal wikis, document drives, and ticket logs with clear role-based access rules.' },
          { title: 'Workspace copilot interface', detail: 'Allowing staff to query internal SOPs and account history directly inside team chat or an internal web panel.' },
          { title: 'Draft reporting & brief workflows', detail: 'Compiling recurring status summaries and client updates from live records with mandatory human sign-off.' },
          { title: 'Access controls & audit trails', detail: 'Logging queries and restricting sensitive folders so internal data stays properly governed.' },
        ],
        faqs: [
          { question: 'Who can query our internal ops copilot?', answer: 'Only authorized team members governed by your workspace permissions and scoped folder rules.' },
          { question: 'How does it stay accurate when SOPs change?', answer: 'We wire scheduled or webhook-triggered re-indexing so updated internal docs replace stale entries automatically.' },
          { question: 'Does a human still review outputs before sending anything externally?', answer: 'Yes — internal copilots draft and retrieve for your team; external client sends always stay behind human review.' },
        ],
      },
    },
  },

  'paid-ads': {
    heroHeadline: ['Targeted paid ads', 'wired to real pipeline.'],
    heroSub:
      'Capture active buyer demand now while AEO/GEO and SEO compound — pairing disciplined ChatGPT Ads readiness and management (where eligible) and Reddit Ads directly with custom landing pages and automated AI follow-up. Ad spend is billed separately by the platforms.',
    widget: {
      eyebrow: 'Channel & Funnel Architecture',
      title: 'Paid demand capture connected to CRM & AI follow-up',
      badge: 'Ad spend billed separately',
      rows: [
        { label: 'ChatGPT Ads', tag: 'Readiness & eligible campaigns' },
        { label: 'Reddit Ads', tag: 'Subreddit & high-intent buyer reach' },
        { label: 'Landing → AI Follow-Up → CRM', tag: 'Unified attribution loop' },
      ],
      footerNote: 'Channel funnel view — ad spend billed separately by platforms; zero fabricated ROAS or CPL numbers.',
    },
    painPoints: [
      {
        title: 'Standalone ad buyers sending clicks to leaky pages',
        detail:
          'Traditional media buyers tweak bids while ignoring slow templates, mismatched messaging, broken conversion tags, and unworked CRM leads.',
      },
      {
        title: 'Media spend wasted on broad, low-intent clicks',
        detail:
          'Ungoverned match types, sloppy audience filters, and generic creative burn budget on clicks that never match your buyer profile.',
      },
      {
        title: 'Paid channels disconnected from content, AEO & sales',
        detail:
          'Winning ad angles never feed back into SEO/AEO pages, founder essays sit unamplified, and warm leads wait hours for a manual reply.',
      },
    ],
    deliverables: [
      {
        title: 'Multi-channel paid strategy & account setup',
        detail:
          'Structuring ChatGPT Ads readiness & eligible campaigns and Reddit Ads inside your own ad accounts based on deal size and buyer intent.',
      },
      {
        title: 'AEO/SEO + Content amplification loop',
        detail:
          'Turning your sharpest founder essays and comparison assets into high-trust Reddit Ads campaigns while feeding winning hooks back into organic pages.',
      },
      {
        title: 'Message-matched landing funnels',
        detail:
          'Dedicated campaign pages engineered by our web team so every paid click lands on a fast, focused offer with clear next steps.',
      },
      {
        title: 'Disciplined creative & copy testing',
        detail:
          'Structured weekly testing of angles, hooks, and offer framing tied to buyer pain points rather than random ad tweaks.',
      },
      {
        title: 'Server-side tracking & CRM attribution',
        detail:
          'Clean browser and server conversion events wired straight into CRM stages so optimization follows real qualified pipeline.',
      },
      {
        title: 'Automated post-click AI lead follow-up',
        detail:
          'Instant enrichment, routing, and tailored follow-up via our AI Agents layer so paid prospects never go cold waiting in an inbox.',
      },
    ],
    processSteps: [
      {
        number: '01',
        window: 'Weeks 1–2',
        title: 'Audit, Tracking & Channel Plan',
        detail: 'Review historical accounts, repair conversion tracking, lock ICP filters, and confirm the right paid channel mix.',
      },
      {
        number: '02',
        window: 'Weeks 2–4',
        title: 'Landing Funnels & Creative Build',
        detail: 'Ship dedicated campaign landing pages, initial creative/copy test matrices, and CRM + AI follow-up routing.',
      },
      {
        number: '03',
        window: 'Weeks 4–8',
        title: 'Controlled Launch & Testing',
        detail: 'Launch campaigns with strict query hygiene, negative lists, audience exclusions, and weekly creative evaluation.',
      },
      {
        number: '04',
        window: 'Weeks 8–12',
        title: 'Cut Waste & Reallocate Budget',
        detail: 'Shift spend toward verified pipeline drivers, refresh fatigued ads, and feed winning messaging back into AEO/GEO and SEO.',
      },
    ],
    faqs: [
      {
        question: 'Is ad spend included in the $5,000/month engagement?',
        answer:
          'No. Ad spend is billed separately and directly by the ad platforms on accounts you own. Our retainer covers strategy, landing pages, creative, tracking, campaign management, and CRM/AI follow-up integration.',
      },
      {
        question: 'Do you promise a specific ROAS or cost-per-lead target?',
        answer:
          'No. Auction pricing, creative response, and close rates vary by market and offer — no honest agency promises fixed ROAS. We commit to tight targeting hygiene, clean landing pages, weekly creative testing, and transparent pipeline reporting.',
      },
      {
        question: 'How does HeyDots handle ChatGPT Ads?',
        answer:
          'We handle ChatGPT Ads readiness, conversational offer positioning, dedicated landing pages, and active campaign management wherever your account and vertical are eligible — paired with active demand capture on Reddit.',
      },
      {
        question: 'How do Paid Ads amplify AEO/GEO, SEO, and Content?',
        answer:
          'Paid ads generate immediate buyer feedback and pipeline in Weeks 4–12 while organic visibility compounds, amplify your founder content directly to named B2B buyers, and validate which positioning angles convert best.',
      },
    ],
    relatedSlugs: ['content-authority', 'ai-agents-automation', 'aeo-geo'],
    subServiceDetails: {
      'chatgpt-ads': {
        headline: ['ChatGPT Ads', 'Readiness & Management'],
        buyer: 'Growth-minded brands preparing to capture high-intent conversational demand inside AI discovery — and manage campaigns cleanly wherever eligible.',
        outcome: 'Conversational offer framing, fast AI-traffic landing funnels, and disciplined campaign management ready as ChatGPT Ads eligibility expands.',
        problemSummary:
          'Buyers researching options inside conversational AI behave differently from passive social scrollers. Standard banner copy falls flat unless the offer, landing page, and follow-up match direct conversational questions.',
        deliverables: [
          { title: 'Eligibility & readiness architecture', detail: 'Assessing vertical/account readiness, compliance requirements, and offer structure for emerging ChatGPT Ads placements.' },
          { title: 'Conversational creative & offer framing', detail: 'Writing crisp, direct value propositions aligned to the buyer comparison questions happening inside ChatGPT.' },
          { title: 'Dedicated conversion landing pages', detail: 'Fast, verifiable destination pages answering pricing, fit, and scope immediately with zero friction.' },
          { title: 'Campaign management & CRM tracking', detail: 'Running active campaigns where eligible and tracking conversational referrals straight into CRM and AI follow-up.' },
        ],
        faqs: [
          { question: 'Is ChatGPT Ads open to every advertiser right now?', answer: 'Rollout and eligibility vary by format, vertical, and region. We keep recommendations commercially accurate — building readiness now, launching wherever eligible, and pairing with active Reddit Ads capture.' },
          { question: 'How does ChatGPT Ads pair with organic AEO/GEO?', answer: 'Organic AEO/GEO strengthens how models naturally understand and cite your brand, while paid placements capture active high-intent sessions directly.' },
          { question: 'Who pays the media spend?', answer: 'Ad spend is billed separately and directly by the platform on your own account.' },
        ],
      },
      'reddit-ads': {
        headline: ['Reddit Ads', 'High-Intent Communities'],
        buyer: 'B2B and SaaS brands whose buyers actively ask for recommendations and compare tools inside niche Reddit communities.',
        outcome: 'Native, community-respected Reddit campaigns reaching active researchers and routing them to message-matched landing pages.',
        problemSummary:
          'Generic corporate ads get ignored or downvoted on Reddit unless targeting, tone, and landing pages respect how real buyers research.',
        deliverables: [
          { title: 'Subreddit & interest targeting matrix', detail: 'Mapping high-intent communities where your buyers ask for software, agency, or workflow recommendations.' },
          { title: 'Native conversational ad creative', detail: 'Clear, zero-fluff messaging written for skeptical technical and B2B readers.' },
          { title: 'Dedicated landing & audit flows', detail: 'Routing Reddit clicks directly to honest comparison pages or free AI visibility check requests.' },
          { title: 'Conversion tracking & weekly pruning', detail: 'Measuring qualified conversations in your CRM and cutting low-intent placements quickly.' },
        ],
        faqs: [
          { question: 'Does Reddit Ads work for B2B?', answer: 'Yes — Reddit is one of the highest-intent research channels on the web and is frequently cited by AI engines too.' },
          { question: 'How do you avoid wasting spend on broad subreddits?', answer: 'We target tightly curated niche subreddits and keyword-intent placements with strict conversion tracking.' },
          { question: 'Is ad spend billed separately?', answer: 'Yes — Reddit bills your own ad account directly.' },
        ],
      },
    },
  },
};
