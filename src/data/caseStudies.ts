/**
 * Case studies data (template only).
 * Keep CASE_STUDIES_NOINDEX = true until real, verified client write-ups replace the TODO placeholders.
 */
export const CASE_STUDIES_NOINDEX = true;

export interface CaseStudyResult {
  metric: string;
  before: string;
  after: string;
}

export interface CaseStudy {
  slug: string;
  client: string;
  industry: string;
  date: string;
  service: string;
  title: string;
  summary: string;
  problem: string;
  whatWeDid: string[];
  results: CaseStudyResult[];
  quote: {
    text: string;
    author: string;
  };
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'sample-template',
    client: 'TODO: real data — Client name (or industry if confidential)',
    industry: 'TODO: real data — Industry / category',
    date: 'TODO: real data — Month YYYY',
    service: 'TODO: real data — Services delivered (e.g. AEO/GEO + AI Agents)',
    title: 'TODO: real data — Case study title',
    summary: 'TODO: real data — One-sentence summary of the starting problem and verified before/after result.',
    problem:
      'TODO: real data — Describe the starting situation before HeyDots began: where AI answers or search missed the brand, or what manual bottleneck was costing pipeline.',
    whatWeDid: [
      'TODO: real data — Action 1: technical fixes, entity work, or pages shipped',
      'TODO: real data — Action 2: authority, citations, or workflow integration built',
      'TODO: real data — Action 3: measurement, iteration, or team handoff completed',
    ],
    results: [
      {
        metric: 'TODO: real data — Primary metric (e.g. AI mention share)',
        before: 'TODO: real data — Before',
        after: 'TODO: real data — After',
      },
      {
        metric: 'TODO: real data — Secondary metric (e.g. qualified inbound leads)',
        before: 'TODO: real data — Before',
        after: 'TODO: real data — After',
      },
      {
        metric: 'TODO: real data — Speed or efficiency metric (e.g. median response time)',
        before: 'TODO: real data — Before',
        after: 'TODO: real data — After',
      },
    ],
    quote: {
      text: 'TODO: real data — Approved client quote in their own words.',
      author: 'TODO: real data — Client name, Role, Company',
    },
  },
];

export const CASE_STUDY_PATHS = ['/case-studies', ...CASE_STUDIES.map((c) => `/case-studies/${c.slug}`)];

export const getCaseStudy = (slug: string) => CASE_STUDIES.find((c) => c.slug === slug);
