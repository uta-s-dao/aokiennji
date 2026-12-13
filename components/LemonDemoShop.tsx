'use client';
import { useState } from 'react';
import { stripeDemoCheckoutUrl } from '@/lib/stripe-demo';
import LemonPackImage from './LemonPackImage';
const packs = [
  { id: 'three', name: '3本セット', bottles: 3, price: 1800 },
  { id: 'six', name: '6本セット', bottles: 6, price: 3400 },
  { id: 'twelve', name: '12本セット', bottles: 12, price: 6480 },
];
const yen = (n: number) => `¥${n.toLocaleString('ja-JP')}`;
export default function LemonDemoShop() {
  const [id, setId] = useState('three');
  const [qty, setQty] = useState(1);
  const [region, setRegion] = useState('main');

  const pack = packs.find((p) => p.id === id)!;
  const subtotal = pack.price * qty;
  const shipping = region === 'remote' ? 1200 : subtotal >= 6000 ? 0 : 800;
  return (
    <div className="az-demo-store az-compact-shop">
      <span className="az-demo-badge">DEMO / 仮の販売条件</span>
      <h3>潮風レモネード</h3>
      <p className="az-compact-lead">200ml × 選択本数（仮）・税込価格</p>
      {
        <>
          <fieldset className="az-compact-packs">
            <legend>セット</legend>
            {packs.map((p) => (
              <label key={p.id} className={id === p.id ? 'is-selected' : ''}>
                <input
                  type="radio"
                  name="demo-pack"
                  value={p.id}
                  checked={id === p.id}
                  onChange={() => setId(p.id)}
                />
                <LemonPackImage bottles={p.bottles} />
                <span>{p.name}</span>
                <b>{yen(p.price)}</b>
              </label>
            ))}
          </fieldset>
          <div className="az-compact-options">
            <label>
              数量
              <select value={qty} onChange={(e) => setQty(Number(e.target.value))}>
                {Array.from({ length: 10 }, (_, i) => (
                  <option key={i} value={i + 1}>
                    {i + 1}セット
                  </option>
                ))}
              </select>
            </label>
            <label>
              配送先
              <select value={region} onChange={(e) => setRegion(e.target.value)}>
                <option value="main">本州・四国・九州</option>
                <option value="remote">北海道・沖縄</option>
              </select>
            </label>
          </div>
        </>
      }
      <div className="az-compact-summary">
        <span className="az-selected-order">
          {pack.name} × {qty}セット（計{pack.bottles * qty}本）
        </span>
        <span>
          商品 {yen(subtotal)} ＋ 送料 {shipping ? yen(shipping) : '無料'}
        </span>
        <strong>
          {yen(subtotal + shipping)}
          <small>税込・仮</small>
        </strong>
      </div>
      <a
        className="az-button"
        href={stripeDemoCheckoutUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        Stripeの決済デモへ進む ↗
      </a>
      <p className="az-compact-disclaimer">
        仮リンクはStripe公式のデモ画面を別タブで開きます。上記の商品・数量・金額は引き継がれません。この店舗への注文・請求・発送は発生しません。
      </p>
      <details>
        <summary>商品・送料・お届けについて（仮）</summary>
        <p>
          内容量：200ml／本。送料：本州・四国・九州800円（商品6,000円以上で無料）、北海道・沖縄1,200円。発送：3〜5営業日を想定。賞味期限：製造から90日を想定。保存：直射日光・高温多湿を避けて保存。返品：不良品・誤配送は到着7日以内に連絡を想定。すべて仮設定で、成分・アレルゲン・容器・ラベル・実際の販売条件は未確定です。店舗用のStripe決済リンクは未接続です。
        </p>
      </details>
    </div>
  );
}
