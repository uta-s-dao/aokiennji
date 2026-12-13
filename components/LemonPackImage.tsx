import Image from 'next/image';
export default function LemonPackImage({ bottles }: { bottles: number }) {
  return (
    <Image
      className="lemon-pack-image"
      src={`/images/cafe/lemon-pack-${bottles}-ai.png`}
      width={1254}
      height={1254}
      sizes="(max-width:600px) 90vw, (max-width:1000px) 30vw, 320px"
      alt={`${bottles}本セットのAI生成商品イメージ`}
    />
  );
}
