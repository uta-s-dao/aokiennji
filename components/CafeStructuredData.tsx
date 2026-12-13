import { cafeLanguages, cafePath } from '@/lib/cafe-content';
import { siteOrigin } from '@/lib/search-policy';
export default function CafeStructuredData() {
  const origin = siteOrigin();
  const value = {
    '@context': 'https://schema.org',
    '@type': 'CafeOrCoffeeShop',
    name: 'GRAN DA ZUR retro',
    url: origin + '/cafe',
    image: origin + '/images/cafe/interior.png',
    telephone: '+81-70-8512-4473',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '東港町1-32 門司港レトロ展望室31階',
      addressLocality: '北九州市門司区',
      addressRegion: '福岡県',
      addressCountry: 'JP',
    },
    hasMenu: origin + '/cafe#menu',
    sameAs: ['https://www.instagram.com/grandazurretro/'],
    knowsLanguage: cafeLanguages,
    subjectOf: cafeLanguages.map((l) => ({
      '@type': 'WebPage',
      url: origin + cafePath(l),
      inLanguage: l,
    })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(value).replace(/</g, '\\u003c') }}
    />
  );
}
