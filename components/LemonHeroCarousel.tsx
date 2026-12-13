'use client';
import { useEffect, useState } from 'react';
const frames = [
  { position: '50%', alt: '潮風レモネードと昼の港のイラスト' },
  { position: '100%', alt: '潮風レモネードと夜の海峡のイラスト' },
  { position: '0%', alt: '潮風レモネードとレトロな駅のイラスト' },
];
export default function LemonHeroCarousel() {
  const [index, setIndex] = useState(0);
  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduce(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  useEffect(() => {
    if (reduce) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setIndex((i) => (i + 1) % 3);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [reduce]);
  return (
    <div
      className="az-hero-carousel az-auto-only"
      aria-label="自動で切り替わる潮風レモネードのイラスト"
    >
      <div className="az-hero-carousel-photo">
        {frames.map((frame, i) => (
          <svg
            key={frame.position}
            className="az-isolated-frame"
            viewBox={`${frame.position === '0%' ? 0 : frame.position === '50%' ? 724 : 1448} 0 724 724`}
            preserveAspectRatio="xMidYMid slice"
            role="img"
            aria-label={frame.alt}
            aria-hidden={index !== i}
            style={{ opacity: index === i ? 1 : 0 }}
          >
            <image href="/images/cafe/shiokaze-stories.png" width="2172" height="724" />
          </svg>
        ))}
      </div>
    </div>
  );
}
