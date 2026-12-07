import { useState } from 'react';
import { sfx } from '../sound';
import { starsFor } from './scoring';
import { useLang, type UIKey } from '../i18n';

// The child faces the screen like a mirror: the child's RIGHT side is on the screen's LEFT,
// exactly as in the book's picture (miswak_teeth).
const ZONES = [
  { n: 1, label: 'upperRight' as UIKey, cls: 'tl' },
  { n: 2, label: 'upperLeft' as UIKey, cls: 'tr' },
  { n: 3, label: 'lowerRight' as UIKey, cls: 'bl' },
  { n: 4, label: 'lowerLeft' as UIKey, cls: 'br' },
];
const ROUNDS = 3;

export function TeethGame({ prompt, onDone }: { prompt: string; onDone: (stars: number) => void }) {
  const { t } = useLang();
  const [round, setRound] = useState(0);
  const [next, setNext] = useState(1);
  const [mistakes, setMistakes] = useState(0);
  const [bad, setBad] = useState<number | null>(null);
  const [done, setDone] = useState(false);

  function tap(n: number) {
    if (done) return;
    if (n !== next) {
      sfx.oops(); setMistakes((m) => m + 1); setBad(n); setTimeout(() => setBad(null), 450);
      return;
    }
    sfx.tap();
    if (n < 4) return setNext(n + 1);
    sfx.good();
    if (round + 1 === ROUNDS) { setDone(true); setTimeout(() => onDone(starsFor(mistakes)), 600); }
    else { setRound(round + 1); setNext(1); }
  }

  return (
    <div className="game">
      <h2 className="game-prompt">{prompt}</h2>
      <p className="round">{t('round')} {round + 1} / {ROUNDS} {'💧'.repeat(round)}</p>
      <div className="mouth">
        <div className="side-labels"><span>← {t('right')}</span><span>{t('left')} →</span></div>
        <div className="teeth">
          {ZONES.map((z) => (
            <button
              key={z.n}
              className={`tooth-zone ${z.cls} ${z.n < next || done ? 'clean' : ''} ${z.n === next && !done ? 'glow' : ''} ${bad === z.n ? 'shake wrong' : ''}`}
              onClick={() => tap(z.n)}
            >
              <span className="row">{'🦷'.repeat(4)}</span>
              <b>{z.n}</b>
              <small>{t(z.label)}</small>
            </button>
          ))}
        </div>
      </div>
      <p className="hint">{t('washMiswak')}</p>
    </div>
  );
}
