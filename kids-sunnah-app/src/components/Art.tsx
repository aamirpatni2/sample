import type { Stop } from '../data/stops';

const book = (k: string) => `art/book/${k}.webp`;

// Main picture is the 3D scene; the book's own 2D illustration sits small in the corner.
// Until a 3D scene exists for a stop, the book illustration is shown large instead.
export function StopArt({ stop, inset }: { stop: Stop; inset?: string }) {
  const small = inset || stop.artBook;
  if (!stop.art3d) {
    return (
      <div className="art art-bookonly" style={{ background: `linear-gradient(160deg, ${stop.sky[0]}, ${stop.sky[1]})` }}>
        <img src={book(small)} alt="" />
      </div>
    );
  }
  return (
    <div className="art">
      <img className="art-3d" src={`art/3d/${stop.art3d}.webp`} alt="" />
      <figure className="art-inset">
        <img src={book(small)} alt="" />
        <figcaption>کتاب سے</figcaption>
      </figure>
    </div>
  );
}

export const bookImg = book;
