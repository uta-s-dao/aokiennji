import type { Metadata } from 'next';
import { privateRobots } from '@/lib/seo';
import { searchIndexingEnabled, siteOrigin } from '@/lib/search-policy';
import { cafeLanguages, cafePath, type CafeLanguage } from './cafe-content';
export function cafeMetadata(
  title: string,
  description: string,
  path: string,
  lang: CafeLanguage = 'ja',
): Metadata {
  const origin = siteOrigin();
  const image = `${origin}/images/cafe/${path.includes('lemon-cider') ? 'shiokaze-stories.png' : 'interior.png'}`;
  return {
    title: { absolute: title },
    description,
    robots: searchIndexingEnabled() ? { index: true, follow: true } : privateRobots,
    alternates: {
      canonical: `${origin}${path}`,
      languages: {
        ...Object.fromEntries(
          cafeLanguages.map((l) => [l, `${origin}${cafePath(l, path.includes('lemon-cider'))}`]),
        ),
        'x-default': `${origin}${cafePath('ja', path.includes('lemon-cider'))}`,
      },
    },
    openGraph: {
      title,
      description,
      url: `${origin}${path}`,
      locale: { ja: 'ja_JP', en: 'en_US', ko: 'ko_KR', 'zh-CN': 'zh_CN', 'zh-TW': 'zh_TW' }[lang],
      type: 'website',
      images: [{ url: image, alt: 'GRAN DA ZUR retro / 門司港' }],
    },
  };
}
