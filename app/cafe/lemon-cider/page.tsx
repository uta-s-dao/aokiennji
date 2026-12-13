import Link from 'next/link';
import Image from 'next/image';
import { ArrowDown, ArrowUpRight, Instagram } from 'lucide-react';
import LemonHeroCarousel from '@/components/LemonHeroCarousel';
import LemonDemoShop from '@/components/LemonDemoShop';
import { cafeInstagram } from '@/lib/cafe-content';
import { cafeMetadata } from '@/lib/cafe-metadata';
import { cafePaymentLink, cafeStoreDemo } from '@/lib/cafe-payment';
export const metadata = cafeMetadata(
  '潮風レモネード｜門司港の景色と楽しむ一杯',
  'GRAN DA ZUR retroの潮風レモネード特設ページ。門司港の風景とイラスト、カフェでの楽しみ方、オンライン販売のご案内。',
  '/cafe/lemon-cider',
);
export const dynamic = 'force-dynamic';
export default function LemonCiderPage() {
  const demo = cafeStoreDemo();
  const payment = cafePaymentLink(
    process.env.CAFE_STRIPE_PAYMENT_LINK,
    demo,
    process.env.CAFE_SALES_ENABLED === 'true',
  );
  const price = process.env.CAFE_PRICE_LABEL;
  const conditions = process.env.CAFE_SALES_CONDITIONS;
  const ready = Boolean(
    payment && price && conditions && process.env.CAFE_SALES_TERMS_APPROVED === 'true',
  );
  return (
    <div className="az az-lemon az-editorial-lemon">
      <section className="az-lemon-hero az-wrap">
        <div>
          <p className="az-eyebrow">海があるから、このレモネードは、やさしくなれる。</p>
          <div className="az-lemon-title-en" aria-hidden="true">
            A little sea.
            <br />
            <i>A little lemon.</i>
          </div>
          <h1>港の記憶を、ひとくち。</h1>
          <p className="az-product-name">潮風レモネード</p>
          <p>
            海峡を渡る風。レトロな街並み。
            <br />
            レモンの一杯と、門司港で過ごすひとときを。
          </p>
          <div className="az-hero-actions">
            <a className="az-button" href="#purchase">
              オンラインショップへ <ArrowDown size={16} />
            </a>
            <a href="#purchase" className="az-text-link">
              購入のご案内 <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
        <LemonHeroCarousel />
      </section>
      <div className="az-ticker" aria-hidden="true">
        <span>SHIOKAZE LEMONADE</span>
        <i>✳</i>
        <span>A TASTE OF MOJIKO</span>
        <i>✳</i>
        <span>GRAN DA ZUR RETRO</span>
      </div>
      <section className="az-lemon-moment">
        <div className="az-wrap az-signature-grid">
          <div className="az-real-drink">
            <Image
              unoptimized
              src="/images/cafe/lemonade-view.png"
              alt="門司港の景色とともに楽しむレモンドリンク"
              width={447}
              height={447}
              sizes="(max-width: 760px) 90vw, 40vw"
            />
            <span>AT GRAN DA ZUR RETRO</span>
          </div>
          <div>
            <p className="az-eyebrow">SEA BREEZE LEMONADE / FROM MOJIKO</p>
            <h2>海と、レモネード。</h2>
            <p>
              門司港レトロ展望室31階。関門海峡を見渡すカフェで、レモンのドリンクとくつろぎの時間を。
            </p>
            <p>晴れた日の港も、夕暮れの空も。景色と一緒に楽しむ、門司港のカフェタイム。</p>
            <Link className="az-button" href="/cafe#access">
              カフェへのアクセス <ArrowUpRight size={17} />
            </Link>
            <p className="az-note">
              写真は店頭提供のイメージです。オンライン販売の商品とは内容・提供形態が異なる場合があります。
            </p>
          </div>
        </div>
      </section>
      <section id="purchase" className="az-wrap az-shop">
        <div>
          <p className="az-eyebrow">{demo ? 'DEMO / ONLINE STORE' : 'ONLINE STORE'}</p>
          <h2>オンラインストア</h2>
          <p>
            潮風レモネードのオンライン購入について、
            <br />
            こちらでご案内します。
          </p>
        </div>
        <div className="az-shop-card">
          {demo ? (
            <LemonDemoShop />
          ) : (
            <>
              <div className="az-shop-label">
                <span>SHIOKAZE LEMONADE</span>
                <span>{ready ? 'ONLINE STORE' : 'COMING SOON'}</span>
              </div>
              <h3>潮風レモネード</h3>
              <p className="az-shop-price">{ready ? price : 'オンライン販売 準備中'}</p>
              {ready ? (
                <>
                  <p className="az-conditions">{conditions}</p>
                  <a href={payment!} className="az-button">
                    Stripeで購入する
                    <ArrowUpRight size={17} />
                  </a>
                  <p className="az-note">
                    数量・配送先・送料・お支払い総額は決済画面でご確認ください。
                  </p>
                </>
              ) : (
                <>
                  <p>販売価格・内容量・セット構成・お届け方法などが整い次第、販売を開始します。</p>
                  <button className="az-button" type="button" disabled>
                    販売開始までお待ちください
                  </button>
                  <p className="az-note">購入受付はまだ開始していません。</p>
                  <a
                    className="az-text-link"
                    href={cafeInstagram}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Instagram size={16} /> Instagramでお知らせを見る <ArrowUpRight size={15} />
                  </a>
                </>
              )}
              <details>
                <summary>商品・配送・返品について</summary>
                <p>
                  {ready
                    ? conditions
                    : '内容量、原材料・アレルゲン、賞味期限・保存方法、税込価格、送料、発送時期、返品条件は販売開始時にご案内します。'}
                </p>
                <Link href="/cafe/lemon-cider/terms">販売者・お取引条件を見る ↗</Link>
              </details>
            </>
          )}
        </div>
      </section>
      <section className="az-wrap az-faq">
        <p className="az-eyebrow">04 / FAQ</p>
        <h2>ご購入・ご来店について</h2>
        <details>
          <summary>今、オンラインで購入できますか？</summary>
          <p>
            {ready
              ? '購入ボタンからStripeの決済画面へ進めます。商品内容と合計額をご確認ください。'
              : demo
                ? 'このプレビューでは、仮価格のセット選択・数量変更・注文内容確認・購入完了のデモをお試しいただけます。実際のご注文や請求は発生しません。'
                : 'オンライン販売は準備中です。開始時にこちらのページでご案内します。'}
          </p>
        </details>
        <details>
          <summary>店頭でも楽しめますか？</summary>
          <p>
            グランダジュールレトロのドリンクメニューとして潮風レモネードをご紹介しています。当日の販売状況・価格・提供内容は店舗へご確認ください。
          </p>
        </details>
        <details>
          <summary>イラストのボトルが届きますか？</summary>
          <p>
            掲載イラストは紹介ビジュアルです。オンラインで販売する商品の容器・ラベル・内容量・セット構成は、販売開始時に正式にご案内します。
          </p>
        </details>
        <details>
          <summary>カフェはどこにありますか？</summary>
          <p>
            福岡県北九州市門司区東港町1-32、門司港レトロ展望室31階です。カフェのご利用には展望室入館料が別途必要です。
            <Link href="/cafe#access">詳しい店舗情報を見る →</Link>
          </p>
        </details>
      </section>
      <section className="az-product-end">
        <p className="az-eyebrow">SEE YOU ABOVE THE HARBOR.</p>
        <h2>次のひと息は、門司港で。</h2>
        <Link className="az-button az-button-light" href="/cafe">
          GRAN DA ZUR retroへ <ArrowUpRight size={17} />
        </Link>
      </section>
    </div>
  );
}
