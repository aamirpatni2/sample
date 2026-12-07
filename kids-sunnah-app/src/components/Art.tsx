import type { Card, Stop } from '../data/stops';
import { useLang } from '../i18n';

export const bookImg = (k: string) => `art/book/${k}.webp`;

// Each card shows only a picture of its own text:
//  - 3D scene of this exact action, with the book's picture of the same action small in the corner
//  - otherwise the book's picture large
//  - several book pictures side by side
//  - otherwise a large symbol (duas, Quran, intentions have no picture)
export function CardArt({ card, stop }: { card: Card; stop: Stop }) {
  const { t, tr } = useLang();
  const sky = { background: `linear-gradient(160deg, ${stop.sky[0]}, ${stop.sky[1]})` };

  if (card.art3d) {
    return (
      <div className="art">
        <img className="art-3d" src={`art/3d/${card.art3d}.webp`} alt="" />
        {card.img && (
          <figure className="art-inset">
            <img src={bookImg(card.img)} alt="" />
            <figcaption>{t('fromBook')}</figcaption>
          </figure>
        )}
      </div>
    );
  }
  if (card.imgs) {
    return (
      <div className="art art-multi" style={sky}>
        {card.imgs.map((x) => (
          <figure key={x.img}>
            <img src={bookImg(x.img)} alt="" />
            <figcaption>{tr(x.label)}</figcaption>
          </figure>
        ))}
      </div>
    );
  }
  if (card.img) {
    return (
      <div className="art art-bookonly" style={sky}>
        <img src={bookImg(card.img)} alt="" />
      </div>
    );
  }
  return (
    <div className="art art-icon" style={sky}>
      <span>{card.icon || stop.emoji}</span>
    </div>
  );
}
