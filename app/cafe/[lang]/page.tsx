import { notFound } from 'next/navigation';
import CafeLocalizedPage from '@/components/CafeLocalizedPage';
import { cafeLanguages, cafeCopy, cafePath, type CafeLanguage } from '@/lib/cafe-content';
import { cafeMetadata } from '@/lib/cafe-metadata';
export const dynamic = 'force-dynamic';
export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!cafeLanguages.includes(lang as CafeLanguage) || lang === 'ja') notFound();
  const l = lang as CafeLanguage;
  return cafeMetadata(
    `GRAN DA ZUR retro | ${cafeCopy[l].title}`,
    cafeCopy[l].intro,
    cafePath(l),
    l,
  );
}
export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!cafeLanguages.includes(lang as CafeLanguage) || lang === 'ja') notFound();
  return <CafeLocalizedPage lang={lang as CafeLanguage} />;
}
