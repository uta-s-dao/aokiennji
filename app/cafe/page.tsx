import CafeStructuredData from '@/components/CafeStructuredData';
import { cafeInstagram, defaultCafeContent } from '@/lib/cafe-content';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, Instagram, MapPin } from 'lucide-react';
import { CafeMenu, CafeViewGallery } from '@/components/CafeExperience';
import { cafeMetadata } from '@/lib/cafe-metadata';
export const metadata = cafeMetadata(
  'グランダジュールレトロ｜門司港を見渡す31階のカフェ',
  '門司港レトロ展望室31階のGRAN DA ZUR retro。関門海峡の景色と、コーヒーやスイーツ、潮風レモネードを楽しむカフェをご紹介。',
  '/cafe',
);
export default function CafePage() {
  const content = defaultCafeContent;
  return (
    <>
      <CafeStructuredData />
      <div className="az az-cafe az-coastal">
        {content.announcement && (
          <aside className="cafe-announcement">
            <strong>お知らせ</strong>
            <p>{content.announcement}</p>
          </aside>
        )}
        <section className="az-cafe-hero">
          <div className="az-hero-copy">
            <p className="az-eyebrow">CAFE & SWEETS / MOJIKO, FUKUOKA</p>
            <h1>
              SEA.
              <br />
              SKY.
              <br />
              COFFEE.
            </h1>
            <p className="az-coastal-subtitle">海と空に、ほどける時間。</p>
            <div className="az-hero-description">
              門司港レトロの街並みと、関門海峡。
              <br />
              31階のカフェで、景色も味わうひとときを。
            </div>
            <a className="az-button" href="#about">
              この場所について <ArrowUpRight size={17} />
            </a>
            <div className="az-hero-bottom">
              <span>
                GRAN DA ZUR <i>retro</i>
              </span>
              <a href="#about">SCROLL TO DISCOVER ↓</a>
            </div>
          </div>
          <div className="az-hero-photo">
            <Image
              unoptimized
              src="/images/cafe/interior.png"
              alt="グランダジュールレトロの明るい店内とカウンター"
              fill
              priority
              sizes="(max-width: 760px) 100vw, 60vw"
            />
            <span className="az-floor">
              31<span>F</span>
              <small>
                MOJIKO RETRO
                <br />
                OBSERVATION ROOM
              </small>
            </span>
            <span className="az-photo-caption">A MOMENT ABOVE THE HARBOR.</span>
          </div>
        </section>
        <section className="az-coastal-menu-tiles" aria-label="カフェの楽しみ方">
          <Link href="#menu">
            <Image
              unoptimized
              src="/images/cafe/coffee-cake.jpg"
              alt="コーヒーとケーキ"
              fill
              sizes="(max-width:760px) 100vw, 33vw"
            />
            <div>
              <span>COFFEE</span>
              <h2>
                海峡と、
                <br />
                一杯のコーヒー。
              </h2>
              <small>MENU →</small>
            </div>
          </Link>
          <Link href="/cafe/lemon-cider">
            <Image
              unoptimized
              src="/images/cafe/lemonade-view.png"
              alt="レモンドリンクと港の眺望"
              fill
              sizes="(max-width:760px) 100vw, 33vw"
            />
            <div>
              <span>SIGNATURE</span>
              <h2>
                レモンと、
                <br />
                港町のひととき。
              </h2>
              <small>LEMONADE →</small>
            </div>
          </Link>
          <Link href="#menu">
            <Image
              unoptimized
              src="/images/cafe/macaron-hq.jpg"
              alt="グランダジュールのマカロン"
              fill
              sizes="(max-width:760px) 100vw, 33vw"
            />
            <div>
              <span>SWEETS</span>
              <h2>
                甘いものは、
                <br />
                景色といっしょに。
              </h2>
              <small>MENU →</small>
            </div>
          </Link>
        </section>
        <section id="about" className="az-wrap az-about">
          <div>
            <p className="az-eyebrow">01 / ABOUT US</p>
            <h2>
              いつもの一杯が、
              <br />
              旅の記憶になる。
            </h2>
          </div>
          <div>
            <p>
              グランダジュールレトロは、門司港レトロ展望室の31階にあるカフェ。地上103mから見渡す関門海峡と、歴史ある港町の風景が広がります。
            </p>
            <p>
              観光の途中にひと休みしたり、夕暮れの空を眺めたり。コーヒー、スイーツ、潮風レモネードと一緒に、思い思いの時間をお楽しみください。
            </p>
            <div className="az-facts">
              <div>
                <strong>
                  103<span>m</span>
                </strong>
                <small>海峡を見渡す高さ</small>
              </div>
              <div>
                <strong>
                  31<span>F</span>
                </strong>
                <small>門司港レトロ展望室</small>
              </div>
              <div>
                <strong>10–22</strong>
                <small>営業時間 / {content.hours}</small>
              </div>
            </div>
          </div>
        </section>
        <section className="az-wrap az-space">
          <div className="az-section-heading">
            <p className="az-eyebrow">02 / SPACE & VIEW</p>
            <p>景色と過ごす、カフェの時間。</p>
          </div>
          <CafeViewGallery />
        </section>
        <section className="az-signature">
          <div className="az-wrap az-signature-grid">
            <div className="az-signature-photo">
              <Image
                unoptimized
                src="/images/cafe/lemonade-view.png"
                alt="門司港の景色を背景にしたレモンドリンクの提供写真"
                fill
                sizes="(max-width: 760px) 90vw, 42vw"
              />
            </div>
            <div>
              <p className="az-eyebrow">03 / SIGNATURE DRINK</p>
              <span className="az-signature-en">
                A sip of
                <br />
                <i>the harbor.</i>
              </span>
              <h2>潮風レモネード</h2>
              <p>
                港の景色を眺めながら、レモンの一杯を。
                <br />
                門司港の風景を描いたイラストとともに、
                <br />
                潮風レモネードの世界をご紹介します。
              </p>
              <Link className="az-button" href="/cafe/lemon-cider">
                潮風レモネードの特設ページへ <ArrowUpRight size={17} />
              </Link>
              <span className="az-note">オンライン販売は準備中です。</span>
            </div>
          </div>
        </section>
        <section id="menu" className="az-wrap az-menu">
          <div className="az-section-heading">
            <div>
              <p className="az-eyebrow">04 / MENU</p>
              <h2>
                おいしい時間を、
                <br />
                好きな組み合わせで。
              </h2>
            </div>
            <a
              className="az-text-link"
              href={cafeInstagram}
              target="_blank"
              rel="noopener noreferrer"
            >
              最新のメニューはInstagramへ <ArrowUpRight size={16} />
            </a>
          </div>
          <CafeMenu content={content} />
        </section>
        <section className="az-night">
          <Image
            unoptimized
            src="/images/cafe/harbor-night.png"
            alt="夕暮れから夜へ移り変わる門司港の街並みと関門海峡"
            fill
            sizes="100vw"
          />
          <div className="az-wrap">
            <p className="az-eyebrow">FROM DAYLIGHT TO NIGHTFALL</p>
            <h2>
              一日の終わりにも、
              <br />
              立ち寄りたくなる場所。
            </h2>
            <p>
              夕焼けの海、灯りがともる港。
              <br />
              時間とともに変わる風景を、ゆっくりと。
            </p>
            <a href="#access" className="az-button az-button-light">
              アクセス・店舗情報 <ArrowUpRight size={17} />
            </a>
          </div>
        </section>
        <section id="access" className="az-wrap az-access">
          <div>
            <p className="az-eyebrow">05 / VISIT US</p>
            <h2>門司港の、その上へ。</h2>
            <p className="az-access-brand">
              GRAN DA ZUR <i>retro</i>
            </p>
            <p className="az-coastal-subtitle">海と空に、ほどける時間。</p>
            <a
              className="az-button"
              href="https://www.google.com/maps/search/?api=1&query=グランダジュールレトロ+門司港"
              target="_blank"
              rel="noopener noreferrer"
            >
              <MapPin size={17} /> Googleマップで見る <ArrowUpRight size={17} />
            </a>
          </div>
          <div>
            <dl className="az-info">
              <div>
                <dt>LOCATION</dt>
                <dd>
                  〒801-0853
                  <br />
                  福岡県北九州市門司区東港町1-32
                  <br />
                  門司港レトロハイマート31階・門司港レトロ展望室内
                </dd>
              </div>
              <div>
                <dt>HOURS</dt>
                <dd>
                  {content.hours}
                  <br />
                  <small>展望室の最終入館は21:30</small>
                </dd>
              </div>
              <div>
                <dt>CLOSED</dt>
                <dd>
                  年4回不定休
                  <br />
                  <small>門司港レトロ展望室の休館日に準じます。</small>
                </dd>
              </div>
              <div>
                <dt>CONTACT</dt>
                <dd>
                  <a href="tel:07085124473">070-8512-4473</a>
                </dd>
              </div>
              <div>
                <dt>PARKING</dt>
                <dd>近隣のコインパーキングをご利用ください。</dd>
              </div>
              <div>
                <dt>ADMISSION</dt>
                <dd>
                  カフェのご利用には、展望室への入館料が別途必要です。
                  <br />
                  <a
                    href="https://www.mojiko.info/spot/tenbo.html"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    展望室の利用案内を見る ↗
                  </a>
                </dd>
              </div>
            </dl>
            <p className="az-note">
              営業時間・休館日は変更になる場合があります。ご来店前に店舗の最新情報をご確認ください。
            </p>
            <p className="az-source">
              店舗情報：
              <a href="https://www.grandazur.jp/" target="_blank" rel="noopener noreferrer">
                GRAN DA ZUR公式サイト ↗
              </a>{' '}
              /{' '}
              <a
                href="https://www.mojiko.info/spot/tenbo.html"
                target="_blank"
                rel="noopener noreferrer"
              >
                門司港レトロ展望室 ↗
              </a>
            </p>
          </div>
        </section>
        <section className="az-social">
          <div className="az-wrap">
            <p className="az-eyebrow">FOLLOW OUR EVERYDAY</p>
            <div className="az-social-row">
              <h2>
                日々の景色は、
                <br />
                Instagramで。
              </h2>
              <a
                href={cafeInstagram}
                className="az-social-account"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Instagram size={24} />
                <span>@grandazurretro</span>
                <ArrowUpRight size={25} />
              </a>
            </div>
            <p>メニューや営業のお知らせ、門司港の風景をチェック。</p>
            <div className="az-social-gallery">
              <Image
                unoptimized
                src="/images/cafe/interior.png"
                alt="店舗カウンター"
                width={660}
                height={440}
              />
              <Image
                unoptimized
                src="/images/cafe/lemonade-view.png"
                alt="レモンドリンクと門司港の眺望"
                width={447}
                height={447}
              />
              <Image
                unoptimized
                src="/images/cafe/harbor-night.png"
                alt="門司港の夕景"
                width={515}
                height={388}
              />
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
