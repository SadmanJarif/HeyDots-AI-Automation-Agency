import sadmanPhoto from '../assets/sadman-small.jpg';
import hasinPhoto from '../assets/hasin-small.jpg';
import type { BlogCategory } from './blogTypes';

export interface AuthorProfile {
  id: 'sadman-jarif' | 'hasin-chowdhury';
  name: string;
  role: string;
  bio: string;
  photo: string;
  photoPosition: string;
  aboutPath: string;
  /** Personal LinkedIn profile URL. Leave empty until real URL is supplied. */
  linkedin: string;
}

export const AUTHORS: Record<AuthorProfile['id'], AuthorProfile> = {
  'sadman-jarif': {
    id: 'sadman-jarif',
    name: 'Sadman Jarif',
    role: 'Founder & CEO, HeyDots',
    bio: 'Founder and CEO of HeyDots. Leads AI search strategy (AEO/GEO), technical SEO, and the architecture of client growth systems.',
    photo: sadmanPhoto,
    photoPosition: 'object-top',
    aboutPath: '/about#founder-sadman-jarif',
    // TODO: real data - add Sadman Jarif's personal LinkedIn URL
    linkedin: '',
  },
  'hasin-chowdhury': {
    id: 'hasin-chowdhury',
    name: 'Hasin Chowdhury',
    role: 'Co-founder & COO, HeyDots',
    bio: 'Co-founder and COO of HeyDots. Leads operations, delivery, and AI agent engineering from first audit to live deployment.',
    photo: hasinPhoto,
    photoPosition: 'object-center',
    aboutPath: '/about#founder-hasin-chowdhury',
    // TODO: real data - add Hasin Chowdhury's personal LinkedIn URL
    linkedin: '',
  },
};

const OPERATIONS_CATEGORIES: BlogCategory[] = ['AI Agents', 'Workflow Automation', 'SaaS Development', 'Industry Playbooks'];

/**
 * Resolves every blog post to a real HeyDots founder profile so every article has a named
 * Person byline, author bio box, and Person structured data (never generic "HeyDots").
 */
export function resolveAuthor(authorName: string, category: BlogCategory): AuthorProfile {
  const lower = authorName.toLowerCase();
  if (lower.includes('hasin')) return AUTHORS['hasin-chowdhury'];
  if (lower.includes('sadman')) return AUTHORS['sadman-jarif'];
  // Posts previously attributed to "HeyDots" are routed to the founder who leads that practice.
  return OPERATIONS_CATEGORIES.includes(category) ? AUTHORS['hasin-chowdhury'] : AUTHORS['sadman-jarif'];
}
