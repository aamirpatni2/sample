export function Stars({ n, size = 1 }: { n: number; size?: number }) {
  return (
    <span className="stars" style={{ fontSize: `${size}em` }} aria-label={`${n} ستارے`}>
      {[0, 1, 2].map((i) => (
        <span key={i} className={i < n ? 'star on' : 'star'}>★</span>
      ))}
    </span>
  );
}
