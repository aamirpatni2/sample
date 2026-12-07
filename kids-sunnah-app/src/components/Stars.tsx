import { useLang } from '../i18n';

export function Stars({ n, size = 1 }: { n: number; size?: number }) {
  const { t } = useLang();
  return (
    <span className="stars" style={{ fontSize: `${size}em` }} aria-label={t('starsAria', { n })}>
      {[0, 1, 2].map((i) => (
        <span key={i} className={i < n ? 'star on' : 'star'}>★</span>
      ))}
    </span>
  );
}
