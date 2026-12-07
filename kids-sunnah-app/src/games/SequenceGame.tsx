import { useMemo, useState } from 'react';
import { bookImg } from '../components/Art';
import { sfx } from '../sound';
import { shuffle, starsFor } from './scoring';
import { useLang, type L } from '../i18n';

type Step = { label: L; img?: string; icon?: string };

// Tap the cards in the right order. A wrong tap shakes; nothing is lost, the child just tries again.
export function SequenceGame({ prompt, steps, onDone }: { prompt: string; steps: Step[]; onDone: (stars: number) => void }) {
  const { tr } = useLang();
  const cards = useMemo(() => shuffle(steps.map((s, i) => ({ ...s, i }))), [steps]);
  const [next, setNext] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [shake, setShake] = useState<number | null>(null);

  function tap(i: number) {
    if (i < next) return;
    if (i === next) {
      sfx.good();
      const n = next + 1;
      setNext(n);
      if (n === steps.length) setTimeout(() => onDone(starsFor(mistakes)), 700);
    } else {
      sfx.oops();
      setMistakes((m) => m + 1);
      setShake(i);
      setTimeout(() => setShake(null), 450);
    }
  }

  return (
    <div className="game">
      <h2 className="game-prompt">{prompt}</h2>
      <div className="seq-track">
        {steps.map((s, i) => (
          <span key={i} className={i < next ? 'slot done' : 'slot'}>{i < next ? tr(s.label) : i + 1}</span>
        ))}
      </div>
      <div className="seq-grid">
        {cards.map((c) => (
          <button
            key={c.i}
            className={`seq-card ${c.i < next ? 'used' : ''} ${shake === c.i ? 'shake' : ''}`}
            onClick={() => tap(c.i)}
            disabled={c.i < next}
          >
            {c.img ? <img src={bookImg(c.img)} alt="" /> : <span className="seq-emoji">{c.icon || '⭐'}</span>}
            <span>{tr(c.label)}</span>
            {c.i < next && <b className="seq-num">{c.i + 1}</b>}
          </button>
        ))}
      </div>
    </div>
  );
}
