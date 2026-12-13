import LocalizedDemoShop from './LocalizedDemoShop';
import { cafeStoreDemo } from '@/lib/cafe-payment';
import CafeStructuredData from './CafeStructuredData';
import Link from 'next/link';
import Image from 'next/image';
import LemonHeroCarousel from './LemonHeroCarousel';
import { CafeMenu } from './CafeExperience';
import { defaultCafeContent, cafeCopy, cafePath, type CafeLanguage } from '@/lib/cafe-content';
export default function CafeLocalizedPage({
  lang,
  lemonade = false,
}: {
  lang: CafeLanguage;
  lemonade?: boolean;
}) {
  const c = cafeCopy[lang],
    content = defaultCafeContent,
    base = cafePath(lang);
  const demo = cafeStoreDemo();
  return (
    <>
      <CafeStructuredData />
      <div
        lang={lang}
        className={`az ${lemonade ? 'az-lemon az-editorial-lemon' : 'az-cafe az-coastal'}`}
      >
        <section className={lemonade ? 'az-lemon-hero' : 'az-cafe-hero'}>
          <div className="az-hero-copy">
            <p className="az-eyebrow">GRAN DA ZUR retro / MOJIKO, JAPAN</p>
            <h1>
              {lemonade ? (
                c.flavor
              ) : (
                <>
                  SEA.
                  <br />
                  SKY.
                  <br />
                  COFFEE.
                </>
              )}
            </h1>
            <p className="az-coastal-subtitle">{lemonade ? c.lemon : c.title}</p>
            <p className="az-hero-description">{lemonade ? c.story : c.intro}</p>
            <Link className="az-button" href={lemonade ? '#purchase' : '#menu'}>
              {lemonade ? c.shop : c.select} ↗
            </Link>
          </div>
          {lemonade ? (
            <LemonHeroCarousel />
          ) : (
            <div className="az-hero-photo">
              <Image
                src="/images/cafe/interior.png"
                alt="GRAN DA ZUR retro — Mojiko, 31F"
                fill
                priority
                unoptimized
                sizes="(max-width:760px) 100vw,60vw"
              />
            </div>
          )}
        </section>
        <section id="about" className="az-wrap cafe-local-about">
          <p className="az-eyebrow">MOJIKO RETRO / 31F</p>
          <h2>{lemonade ? c.store : c.about}</h2>
          <p>{c.intro}</p>
          <p>{c.admission}</p>
          {lemonade && <Link href={base}>{c.back} ↗</Link>}
        </section>
        {lemonade ? (
          <section id="purchase" className="az-wrap cafe-local-shop">
            <div>
              <h2>{c.shop}</h2>
              {demo && <p>{c.demo}</p>}
            </div>
            {demo ? (
              <LocalizedDemoShop lang={lang} />
            ) : (
              <Link className="az-text-link" href="/cafe/lemon-cider#purchase" hrefLang="ja">
                {c.shop} <span lang="ja">（日本語）</span> ↗
              </Link>
            )}
            <p>{c.photos}</p>
          </section>
        ) : (
          <section className="az-wrap cafe-local-menu" id="menu">
            <h2>{c.menu}</h2>
            <CafeMenu content={content} lang={lang} />
          </section>
        )}
        <section id="access" className="az-wrap cafe-local-access">
          <div>
            <h2>{c.access}</h2>
            <p>{c.address}</p>
            <p>
              {c.hours}: {content.hours}
            </p>
            <p>{c.admission}</p>
            <a href="tel:07085124473">{c.phone}: 070-8512-4473</a>
            <p>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Mojiko+Retro+Observation+Room"
                target="_blank"
                rel="noreferrer"
              >
                {c.map} ↗
              </a>
            </p>
            <a href="https://www.instagram.com/grandazurretro/" target="_blank" rel="noreferrer">
              Instagram ↗
            </a>
          </div>
          <Image
            src="/images/cafe/harbor-night.png"
            width={515}
            height={388}
            alt="Mojiko harbor / Kanmon Strait"
            unoptimized
          />
        </section>
      </div>
    </>
  );
}
