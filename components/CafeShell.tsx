'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import {
  cafeCopy,
  cafeInstagram,
  cafeLanguages,
  cafePath,
  languageNames,
  type CafeLanguage,
} from '@/lib/cafe-content';

export default function CafeShell({ children, demo }: { children: ReactNode; demo: boolean }) {
  const pathname = usePathname();
  const router = useRouter();
  const [menu, setMenu] = useState(false);
  const [, , segment] = pathname.split('/');
  const lang = cafeLanguages.find((language) => language === segment) ?? 'ja';
  const copy = cafeCopy[lang];
  const home = cafePath(lang);
  const lemonade = cafePath(lang, true);
  const links = [
    { href: `${home}#about`, label: copy.about },
    { href: `${home}#menu`, label: copy.menu },
    { href: `${home}#access`, label: copy.access },
    { href: lemonade, label: copy.lemon },
  ];

  return (
    <div className="cafe-site" lang={lang}>
      <a className="skip-link" href="#cafe-main">
        <span lang="en">Skip to content</span>
      </a>
      <header className="site-header cafe-site-header">
        <div className="container header-inner">
          <Link className="brand" href={home} onClick={() => setMenu(false)}>
            <span className="cafe-header-wordmark" lang="en">
              GRAN DA ZUR<small>retro / MOJIKO</small>
            </span>
          </Link>
          <nav
            id="cafe-navigation"
            className={menu ? 'main-nav is-open' : 'main-nav'}
            aria-label={copy.title}
          >
            {links.map(({ href, label }) => (
              <Link
                href={href}
                key={href}
                onClick={() => setMenu(false)}
                aria-current={pathname === href ? 'page' : undefined}
              >
                {label}
              </Link>
            ))}
            <Link
              className="nav-contact"
              href={`${lemonade}#purchase`}
              onClick={() => setMenu(false)}
            >
              {copy.shop} <ArrowUpRight size={16} />
            </Link>
          </nav>
          <label className="cafe-language">
            <span className="sr-only" lang="en">
              Language
            </span>
            <select
              value={lang}
              onChange={(event) => {
                setMenu(false);
                router.push(
                  cafePath(event.target.value as CafeLanguage, pathname.includes('/lemon-cider')),
                );
              }}
            >
              {cafeLanguages.map((language) => (
                <option key={language} value={language} lang={language}>
                  {languageNames[language]}
                </option>
              ))}
            </select>
          </label>
          <button
            className="mobile-menu icon-button"
            type="button"
            onClick={() => setMenu(!menu)}
            aria-label={copy.menu}
            aria-expanded={menu}
            aria-controls="cafe-navigation"
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      {menu && (
        <button
          className="mobile-nav-scrim"
          type="button"
          aria-label={copy.menu}
          onClick={() => setMenu(false)}
        />
      )}
      {demo && <div className="demo-banner">{copy.demo}</div>}
      <main id="cafe-main">{children}</main>
      <footer className="cafe-footer">
        <div className="container">
          <Link href={home} className="cafe-header-wordmark" lang="en">
            GRAN DA ZUR<small>retro / MOJIKO</small>
          </Link>
          <p>{copy.intro}</p>
          <nav aria-label={copy.access}>
            <Link href={`${home}#menu`}>{copy.menu}</Link>
            <Link href={`${home}#access`}>{copy.access}</Link>
            <Link href={lemonade}>{copy.lemon}</Link>
            <a href={cafeInstagram}>Instagram</a>
            <a href="tel:07085124473">070-8512-4473</a>
          </nav>
          <p className="cafe-operator">
            {copy.operator} · <Link href="/profile">AOKI ENG CO., LTD.</Link> ·{' '}
            <Link href="/privacy">{copy.privacy}</Link>
          </p>
          <small>© {new Date().getFullYear()} GRAN DA ZUR retro</small>
        </div>
      </footer>
    </div>
  );
}
