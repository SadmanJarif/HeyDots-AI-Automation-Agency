export type CheckStatus = 'good' | 'warn' | 'fix';
export interface CheckItem {
  title: string;
  status: CheckStatus;
  found: string;
  /** What to do about it. Empty when nothing needs doing. */
  todo: string;
}
export interface CrawlerResult {
  agent: string;
  owner: string;
  use: 'answers' | 'training';
  allowed: boolean;
}
export interface SiteReport {
  ok: true;
  url: string;
  score: number;
  items: CheckItem[];
  crawlers: CrawlerResult[];
}
export type SiteCheckResponse = SiteReport | { ok: false; error: string };
