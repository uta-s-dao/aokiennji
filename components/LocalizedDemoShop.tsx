'use client';
import LemonPackImage from './LemonPackImage';

import { useState } from 'react';
import { type CafeLanguage } from '@/lib/cafe-content';
import { stripeDemoCheckoutUrl } from '@/lib/stripe-demo';
const stripeLabels = {
  ja: 'Stripeの決済デモへ進む',
  en: 'Open Stripe checkout demo',
  ko: 'Stripe 결제 데모로 이동',
  'zh-CN': '前往Stripe支付演示',
  'zh-TW': '前往Stripe付款示範',
};
const stripeNotes = {
  ja: 'Stripe公式デモへの仮リンクです。商品・数量・金額は引き継がれません。',
  en: 'Placeholder link to the official Stripe demo. Your selected products, quantity and total are not transferred.',
  ko: 'Stripe 공식 데모로 연결되는 임시 링크입니다. 선택한 상품·수량·금액은 전달되지 않습니다.',
  'zh-CN': '此临时链接前往Stripe官方演示，不会传递所选商品、数量或金额。',
  'zh-TW': '此暫時連結前往Stripe官方示範，不會傳送所選商品、數量或金額。',
};
const text = {
  en: {
    qty: 'Quantity',
    total: 'Total',
    add: 'Preview order',
    done: 'Demo complete. No order has been placed and no payment has been taken.',
    reset: 'Back',
    shipping: 'Shipping is not included. All product details and prices are placeholders.',
  },
  ko: {
    qty: '수량',
    total: '합계',
    add: '주문 미리보기',
    done: '데모가 완료되었습니다. 실제 주문이나 결제는 이루어지지 않았습니다.',
    reset: '돌아가기',
    shipping: '배송비는 포함되지 않았습니다. 상품 정보와 가격은 임시 정보입니다.',
  },
  'zh-CN': {
    qty: '数量',
    total: '合计',
    add: '预览订单',
    done: '演示已完成，未提交订单，也未收取费用。',
    reset: '返回',
    shipping: '不含运费。商品信息与价格均为暂定。',
  },
  'zh-TW': {
    qty: '數量',
    total: '合計',
    add: '預覽訂單',
    done: '示範已完成，未送出訂單，也未收取費用。',
    reset: '返回',
    shipping: '不含運費。商品資訊與價格均為暫定。',
  },
  ja: {
    qty: '数量',
    total: '合計',
    add: '注文プレビュー',
    done: 'デモ完了。注文・決済は行っていません。',
    reset: '戻る',
    shipping: '送料別。商品情報・価格は仮です。',
  },
};
export default function LocalizedDemoShop({ lang }: { lang: CafeLanguage }) {
  const c = text[lang],
    [pack, setPack] = useState(0),
    [quantity, setQuantity] = useState(1),
    [done, setDone] = useState(false);
  const packs = [
    [3, 1800],
    [6, 3400],
    [12, 6480],
  ];
  return (
    <div>
      {done ? (
        <div role="status">
          <p>{c.done}</p>
          <button type="button" onClick={() => setDone(false)}>
            {c.reset}
          </button>
        </div>
      ) : (
        <>
          <div className="cafe-local-packs">
            {packs.map(([n, p], i) => (
              <button
                className={i === pack ? 'selected' : ''}
                type="button"
                key={n}
                aria-pressed={i === pack}
                onClick={() => setPack(i)}
              >
                <LemonPackImage bottles={n} />
                <strong>{n} × 200 ml</strong>
                <span>¥{p.toLocaleString()} · DEMO</span>
              </button>
            ))}
          </div>
          <div className="cafe-local-buy">
            <label>
              {c.qty}{' '}
              <select value={quantity} onChange={(e) => setQuantity(Number(e.target.value))}>
                {Array.from({ length: 10 }, (_, i) => (
                  <option key={i}>{i + 1}</option>
                ))}
              </select>
            </label>
            <strong>
              {c.total}: ¥{(packs[pack][1] * quantity).toLocaleString()}
            </strong>
            <a
              className="az-button"
              href={stripeDemoCheckoutUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {stripeLabels[lang]} ↗
            </a>
          </div>
          <small>
            {c.shipping} {stripeNotes[lang]}
          </small>
        </>
      )}
    </div>
  );
}
