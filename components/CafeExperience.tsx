'use client';
import { useState } from 'react';
import Image from 'next/image';
import {
  cafeCopy,
  type CafeContent,
  type CafeLanguage,
  defaultCafeContent,
} from '@/lib/cafe-content';
const views = [
  {
    id: 'space',
    label: '01 / CAFE SPACE',
    src: '/images/cafe/interior.png',
    alt: '白い壁と黒いカウンターが印象的なグランダジュールレトロの店内',
    title: '景色に、静かに溶けこむ。',
    description:
      '大きな窓から光が差し込む、白と黒を基調とした空間。コーヒーやスイーツを片手に、門司港を見渡すひとときを。',
  },
  {
    id: 'night',
    label: '02 / HARBOR VIEW',
    src: '/images/cafe/harbor-night.png',
    alt: '展望室から望む夕暮れの門司港と関門海峡',
    title: '夕暮れから、夜の海峡へ。',
    description:
      '空の色が変わり、街の灯りが少しずつともる時間。日中とは違った表情を見せる門司港の景色も、この場所で過ごす楽しみです。',
  },
];
export function CafeViewGallery() {
  const [selected, setSelected] = useState(0);
  const view = views[selected];
  return (
    <div className="az-view-gallery">
      <div className="az-view-image">
        <Image
          src={view.src}
          alt={view.alt}
          fill
          unoptimized
          sizes="(max-width: 760px) 100vw, 65vw"
        />
        <span>GRAN DA ZUR RETRO / 31F</span>
      </div>
      <div className="az-view-copy">
        <div className="az-tabs" role="tablist" aria-label="カフェの風景">
          {views.map((v, i) => (
            <button
              type="button"
              role="tab"
              aria-selected={selected === i}
              aria-controls="cafe-view-panel"
              id={`view-tab-${v.id}`}
              tabIndex={selected === i ? 0 : -1}
              key={v.id}
              onClick={() => setSelected(i)}
              onKeyDown={(e) => {
                if (['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) {
                  e.preventDefault();
                  const next = e.key === 'Home' ? 0 : e.key === 'End' ? 1 : 1 - selected;
                  setSelected(next);
                  document.getElementById(`view-tab-${views[next].id}`)?.focus();
                }
              }}
            >
              {v.label}
            </button>
          ))}
        </div>
        <div id="cafe-view-panel" role="tabpanel" aria-labelledby={`view-tab-${view.id}`}>
          <h3>{view.title}</h3>
          <p>{view.description}</p>
        </div>
        <span className="az-view-counter">
          0{selected + 1}
          <i>/ 02</i>
        </span>
      </div>
    </div>
  );
}
export function CafeMenu({
  content = defaultCafeContent,
  lang = 'ja',
}: {
  content?: CafeContent;
  lang?: CafeLanguage;
}) {
  const copy = cafeCopy[lang];
  const [category, setCategory] = useState<'drinks' | 'sweets' | 'seasonal'>('drinks');
  return (
    <div>
      <div className="az-menu-tabs" role="group" aria-label="メニューの種類">
        <button
          type="button"
          aria-pressed={category === 'drinks'}
          onClick={() => setCategory('drinks')}
        >
          {copy.drinks}
        </button>
        <button
          type="button"
          aria-pressed={category === 'sweets'}
          onClick={() => setCategory('sweets')}
        >
          {copy.sweets}
        </button>
        {content.menus.some((m) => m.category === 'seasonal' && m.available) && (
          <button
            type="button"
            aria-pressed={category === 'seasonal'}
            onClick={() => setCategory('seasonal')}
          >
            {copy.seasonal}
          </button>
        )}
      </div>
      <div className="az-menu-list" aria-live="polite">
        {content.menus
          .filter((m) => m.available)
          .map((m, i) => (
            <article key={m.id} hidden={m.category !== category}>
              <div className="az-menu-photo">
                <Image
                  src={m.image}
                  alt={lang === 'ja' ? m.name : m.translations[lang] || m.en}
                  fill
                  unoptimized
                  sizes="(max-width:760px) 100vw, 33vw"
                />
              </div>
              <span className="az-menu-index">0{i + 1}</span>
              <div>
                <h3>{lang === 'ja' ? m.name : m.translations[lang] || m.en}</h3>
                <span>{m.en}</span>
              </div>
              <p>{lang === 'ja' ? m.text : copy.photos}</p>
              <strong>
                {m.price === null
                  ? copy.price
                  : new Intl.NumberFormat(lang, {
                      style: 'currency',
                      currency: 'JPY',
                      maximumFractionDigits: 0,
                    }).format(m.price)}
              </strong>
              <small className="az-menu-photo-note">{lang === 'ja' ? m.note : ''}</small>
            </article>
          ))}
      </div>
      <p className="az-note">{copy.photos}</p>
    </div>
  );
}
