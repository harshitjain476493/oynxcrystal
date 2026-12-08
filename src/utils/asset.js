const BASE = import.meta.env.BASE_URL.replace(/\/$/, '')

/** Prefix a site-root path like "/images/x.webp" with the site's base path (e.g. /oynxcrystal on GitHub Pages). */
export const asset = (p) => (typeof p === 'string' && p.startsWith('/') && !p.startsWith('//') && !p.startsWith(`${BASE}/`) ? BASE + p : p)
