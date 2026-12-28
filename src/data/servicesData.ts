import { SERVICE_PAGE_EXTENSIONS } from './servicePageDetails.ts';
import { PRODUCT_GTM_EXTENSIONS } from './productGtmDetails.ts';
import { LOCAL_PROFILE_EXTENSIONS } from './localProfileDetails.ts';
import type {
  ServiceCardDetail,
  ServiceFaqEntry,
  ServiceStepEntry,
  ServiceWidgetSpec,
  SubServiceDetail,
} from './servicePageDetails.ts';

export type {
  ServiceCardDetail,
  ServiceFaqEntry,
  ServiceStepEntry,
  ServiceWidgetSpec,
  SubServiceDetail,
};

import { SERVICE_INDEX, type ServiceIconName } from './serviceIndex.ts';

export { AI_ENGINES, ALL_SERVICE_PATHS, isValidServicePath, type ServiceIconName } from './serviceIndex.ts';

export interface SubServiceItem {
  slug: string;
  name: string;
  blurb: string;
  headline: [string, string];
  buyer: string;
  outcome: string;
  problemSummary: string;
  deliverables: ServiceCardDetail[];
  faqs: ServiceFaqEntry[];
}

export interface ServiceItem {
  id: string;
  number: string;
  slug: string;
  name: string;
  /** Longer page title for search, when the name alone is too short. */
  metaTitle?: string;
  tagline: string;
  bestFor: string;
  outcome: string;
  description: string;
  icon: ServiceIconName;
  heroHeadline: [string, string];
  heroSub: string;
  widget: ServiceWidgetSpec;
  painPoints: ServiceCardDetail[];
  deliverables: ServiceCardDetail[];
  processSteps: ServiceStepEntry[];
  faqs: ServiceFaqEntry[];
  relatedSlugs: string[];
  subServices: SubServiceItem[];
}

export interface ProcessPhaseStep {
  number: string;
  window: string;
  title: string;
  summary: string;
  deliverables: string[];
}

export const SERVICES_DATA: ServiceItem[] = SERVICE_INDEX.map((service) => {
  const ext = SERVICE_PAGE_EXTENSIONS[service.slug] ?? PRODUCT_GTM_EXTENSIONS[service.slug] ?? LOCAL_PROFILE_EXTENSIONS[service.slug];
  return {
    ...service,
    heroHeadline: ext.heroHeadline,
    heroSub: ext.heroSub,
    widget: ext.widget,
    painPoints: ext.painPoints,
    deliverables: ext.deliverables,
    processSteps: ext.processSteps,
    faqs: ext.faqs,
    relatedSlugs: ext.relatedSlugs,
    subServices: service.subServices.map((sub) => {
      const subExt = ext.subServiceDetails[sub.slug];
      return {
        ...sub,
        headline: subExt.headline,
        buyer: subExt.buyer,
        outcome: subExt.outcome,
        problemSummary: subExt.problemSummary,
        deliverables: subExt.deliverables,
        faqs: subExt.faqs,
      };
    }),
  };
});

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES_DATA.find((service) => service.slug === slug);
}

export function getSubServiceBySlugs(
  serviceSlug: string,
  subSlug: string
): { service: ServiceItem; subService: SubServiceItem } | undefined {
  const service = getServiceBySlug(serviceSlug);
  if (!service) return undefined;
  const subService = service.subServices.find((sub) => sub.slug === subSlug);
  if (!subService) return undefined;
  return { service, subService };
}

export function getRelatedServices(slug: string): ServiceItem[] {
  const current = getServiceBySlug(slug);
  if (!current) return SERVICES_DATA.slice(0, 3);
  return current.relatedSlugs
    .map((relSlug) => getServiceBySlug(relSlug))
    .filter((item): item is ServiceItem => Boolean(item));
}

export const PROCESS_ROADMAP: ProcessPhaseStep[] = [
  {
    number: '01',
    window: 'Weeks 1–2',
    title: 'Audit & Baseline',
    summary:
      'We start with a full technical, content, funnel, and automation audit so every decision rests on real baseline data.',
    deliverables: [
      'AI visibility baseline across ChatGPT, Gemini, Claude, Perplexity & Google AI Overviews',
      'Technical SEO crawl, site architecture & schema gap inventory',
      'Conversion funnel, ad account & CRM workflow review',
      'Prioritized 90-day execution plan signed off with founders',
    ],
  },
  {
    number: '02',
    window: 'Weeks 2–4',
    title: 'Build the Foundation',
    summary:
      'We repair technical bottlenecks, upgrade high-intent pages, structure brand entities, and wire reliable tracking before scaling output.',
    deliverables: [
      'Landing page updates for conversion and crawlability',
      'Entity markup, Organization/Service schema & technical SEO fixes',
      'Clean analytics, CRM attribution & lead routing pipelines',
      'Editorial brief architecture and AI agent specifications',
    ],
  },
  {
    number: '03',
    window: 'Weeks 4–8',
    title: 'Launch & Automate',
    summary:
      'Your chosen services go live together — publishing citation-ready content, deploying custom AI agents, and activating targeted paid acquisition.',
    deliverables: [
      'AEO/GEO and SEO content clusters published on weekly cadence',
      'Founder thought leadership and distribution loops activated',
      'Production AI chat, qualification & CRM follow-up workflows live',
      'ChatGPT Ads & Reddit Ads campaigns launched',
    ],
  },
  {
    number: '04',
    window: 'Weeks 8–12',
    title: 'Optimize & Scale',
    summary:
      'We ship weekly iterations based on real visibility, conversion, and pipeline signals — giving you transparent reporting and a clear plan beyond Day 90.',
    deliverables: [
      'Weekly shipping log and live visibility + pipeline reporting',
      'Content, schema & entity refreshes driven by observed AI answers',
      'Paid creative rotation and landing-page conversion tuning',
      '90-day review with next-quarter scale priorities',
    ],
  },
];
