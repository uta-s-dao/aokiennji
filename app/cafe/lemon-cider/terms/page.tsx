import { pageMetadata } from '@/lib/seo';
import Link from 'next/link';
export const dynamic = 'force-dynamic';
export const metadata = pageMetadata(
  '販売者・お取引条件',
  '潮風レモネードの販売者とお取引条件をご案内します。',
  '/cafe/lemon-cider/terms',
  false,
);

export default function CafeTerms() {
  const approved = process.env.CAFE_SALES_TERMS_APPROVED === 'true';
  return (
    <div className="az">
      <section className="az-wrap az-terms">
        <p className="az-eyebrow">ONLINE SHOP / INFORMATION</p>
        <h1>販売者・お取引条件</h1>
        <p>グランダジュールレトロ / 潮風レモネード</p>
        {approved && process.env.CAFE_SALES_CONDITIONS ? (
          <p className="az-conditions">{process.env.CAFE_SALES_CONDITIONS}</p>
        ) : (
          <p>
            オンライン販売は準備中です。販売者・運営責任者・連絡先、商品価格・送料・支払方法と時期・引渡時期・返品条件などは、販売開始時にご案内します。現在、オンラインでのご注文・お支払いは受け付けていません。
          </p>
        )}
        <Link href="/cafe/lemon-cider" className="az-text-link">
          潮風レモネードのページへ戻る →
        </Link>
      </section>
    </div>
  );
}
