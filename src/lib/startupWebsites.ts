import { API_URL } from '@/config/apiUrl';

/**
 * Startup websites, for linking portfolio cards straight to each company.
 *
 * The list endpoint doesn't include `startup_website`, so we read it from each
 * startup's detail endpoint. Results are kept in memory for an hour so a page
 * view doesn't fire ~30 extra requests every time.
 */

const TTL_MS = 60 * 60 * 1000;
const cache = new Map<string, { website: string | null; at: number }>();

/** Adds a missing https:// and drops obvious placeholders like example.com. */
export function normalizeWebsite(raw?: string | null): string | null {
  const value = raw?.trim();
  if (!value) return null;
  const url = /^https?:\/\//i.test(value) ? value : `https://${value}`;
  try {
    const { hostname } = new URL(url);
    if (!hostname.includes('.') || /(^|\.)example\.(com|org|net)$/i.test(hostname)) return null;
    return url;
  } catch {
    return null;
  }
}

async function fetchWebsite(slug: string): Promise<string | null> {
  const hit = cache.get(slug);
  if (hit && Date.now() - hit.at < TTL_MS) return hit.website;

  try {
    const token = process.env.API_BEARER_TOKEN;
    const res = await fetch(`${API_URL}/api/v2/startups/slug/${slug}`, {
      cache: 'no-store',
      headers: token ? { Authorization: `Bearer ${token}` } : undefined,
    });
    if (!res.ok) return hit?.website ?? null;
    const payload = (await res.json()) as { data?: { startup_website?: string | null } };
    const website = normalizeWebsite(payload?.data?.startup_website);
    cache.set(slug, { website, at: Date.now() });
    return website;
  } catch {
    return hit?.website ?? null;
  }
}

/** Website for each slug (null when the CRM has none or it's a placeholder). */
export async function fetchWebsites(slugs: string[]): Promise<Record<string, string | null>> {
  const entries = await Promise.all(slugs.map(async (slug) => [slug, await fetchWebsite(slug)] as const));
  return Object.fromEntries(entries);
}
