import { useMemo, useState } from 'react';
import { sfx } from '../sound';
import { shuffle, starsFor } from './scoring';
import { useLang, type L } from '../i18n';

type Pair = { a: L; b: L; icon: string };

// Tap a moment on the left, then its words on the right.
export function MatchGame({ prompt, pairs, onDone }: { prompt: string; pairs: Pair[]; onDone: (stars: number) => void }) {
  const { t, tr } = useLang();
  const left = useMemo(() => shuffle(pairs.map((_, i) => i)), [pairs]);
  const right = useMemo(() => shuffle(pairs.map((_, i) => i)), [pairs]);
  const [sel, setSel] = useState<number | null>(null);
  const [done, setDone] = useState<number[]>([]);
  const [bad, setBad] = useState<number | null>(null);
  const [mistakes, setMistakes] = useState(0);

  function pickRight(i: number) {
    if (sel === null || done.includes(i)) return;
    if (i === sel) {
      sfx.good();
      const d = [...done, i]; setDone(d); setSel(null);
      if (d.length === pairs.length) setTimeout(() => onDone(starsFor(mistakes)), 500);
    } else {
      sfx.oops(); setMistakes((m) => m + 1); setBad(i); setTimeout(() => setBad(null), 500);
    }
  }
  return (
    <div className="game">
      <h2 className="game-prompt">{prompt}</h2>
      <p className="hint">{t('matchHint')}</p>
      <div className="match">
        <div className="match-col">
          {left.map((i) => (
            <button key={i} disabled={done.includes(i)} className={`match-item ${sel === i ? 'sel' : ''} ${done.includes(i) ? 'right' : ''}`}
              onClick={() => { sfx.tap(); setSel(i); }}>
              <span className="quiz-emoji">{pairs[i].icon}</span> {tr(pairs[i].a)}
            </button>
          ))}
        </div>
        <div className="match-col">
          {right.map((i) => (
            <button key={i} disabled={done.includes(i)} className={`match-item words ${done.includes(i) ? 'right' : ''} ${bad === i ? 'wrong shake' : ''}`}
              onClick={() => pickRight(i)}>
              {tr(pairs[i].b)}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
