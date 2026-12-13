import type { MetadataRoute } from 'next';
import { searchIndexingEnabled, siteOrigin } from '@/lib/search-policy';
import { publicPaths } from '@/lib/service-content';
import { cafeLanguages, cafePath } from '@/lib/cafe-content';
import { publicProducts } from '@/lib/server/business';
export const dynamic = 'force-dynamic';
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (!searchIndexingEnabled()) return [];
  return [
    ...cafeLanguages.flatMap((lang) =>
      [cafePath(lang), cafePath(lang, true)].map((path) => ({ url: siteOrigin() + path })),
    ),
    ...publicPaths.map((path) => ({ url: `${siteOrigin()}${path === '/' ? '' : path}` })),
    ...(await publicProducts())
      .filter((p) => p.approved && !p.isDemo)
      .map((p) => ({ url: `${siteOrigin()}/products/${encodeURIComponent(p.id)}` })),
  ];
}
