import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

const cards = [
  {
    number: '05',
    name: 'グランダジュールレトロ',
    english: 'GRAN DA ZUR RETRO',
    description:
      '門司港レトロ展望室31階で、関門海峡を眺めながらコーヒーとスイーツを楽しめるカフェです。',
    href: '/cafe',
    image: '/images/cafe/interior.png',
  },
  {
    number: '06',
    name: '潮風レモネード',
    english: 'SHIOKAZE LEMONADE',
    description:
      'グランダジュールレトロの潮風レモネード。門司港の風景と一緒に楽しむ一杯をご紹介します。',
    href: '/cafe/lemon-cider',
    image: '/images/cafe/lemonade-view.png',
  },
];

export default function CafeServiceCards({ heading: Heading }: { heading: 'h2' | 'h3' }) {
  return cards.map(({ number, name, english, description, href, image }) => (
    <Link href={href} className="service-card" key={href}>
      <div className="service-image">
        <Image src={image} alt="" fill sizes="(max-width: 760px) 50vw, 45vw" />
      </div>
      <div className="service-body">
        <span className="service-number">
          {number} / {english}
        </span>
        <Heading>{name}</Heading>
        <p>{description}</p>
        <span className="service-card-link">
          詳しく見る <ArrowUpRight size={18} />
        </span>
      </div>
    </Link>
  ));
}
