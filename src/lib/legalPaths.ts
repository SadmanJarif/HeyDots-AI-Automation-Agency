/** Policy pages, in menu order. */
export const LEGAL_PATHS = ['/privacy', '/terms', '/cookie-policy', '/data-protection', '/disclaimer'];
export const isLegalPath = (path: string) => LEGAL_PATHS.includes(path);
