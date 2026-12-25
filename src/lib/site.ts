// Facts about the site itself.
export const SITE_NAME = 'PoE2 build companion';
export const PATCH = '1.0.1';
export const LEAGUE = 'Conquerors of Wraeclast';
export const CHECKED = '25 Dec 2026';

// Public address, used in canonical links and the sitemap. Vercel fills in the second one by itself.
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const SITE_URL = process.env.SITE_URL ?? (host ? `https://${host}` : 'http://localhost:3000');
