import { useMemo, useState } from 'react';
import { sfx } from '../sound';
import { shuffle, starsFor } from './scoring';
import { useLang, type L } from '../i18n';

type Q = { q: L; options: { img: string; correct?: boolean }[]; why: L };

export function PictureQuiz({ prompt, questions, onDone }: { prompt: string; questions: Q[]; onDone: (stars: number) => void }) {
  const { t, tr } = useLang();
  const qs = useMemo(() => questions.map((x) => ({ ...x, options: shuffle(x.options) })), [questions]);
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const q = qs[idx];
  const solved = picked !== null && !!q.options[picked].correct;

  function pick(i: number) {
    if (solved) return;
    setPicked(i);
    if (q.options[i].correct) sfx.good(); else { sfx.oops(); setMistakes((m) => m + 1); }
  }
  function next() {
    sfx.tap();
    if (idx + 1 === qs.length) onDone(starsFor(mistakes));
    else { setIdx(idx + 1); setPicked(null); }
  }
  return (
    <div className="game">
      <h2 className="game-prompt">{prompt}</h2>
      <div className="dots">{qs.map((_, i) => <i key={i} className={i < idx ? 'on' : i === idx ? 'cur' : ''} />)}</div>
      <p className="quiz-q">{tr(q.q)}</p>
      <div className="pic-opts">
        {q.options.map((o, i) => (
          <button key={idx + '-' + i} className={`pic-opt ${picked === i ? (o.correct ? 'right' : 'wrong shake') : ''}`} onClick={() => pick(i)}>
            <img src={`art/book/${o.img}.webp`} alt="" />
            {picked === i && <span className="pic-mark">{o.correct ? '✅' : '❌'}</span>}
          </button>
        ))}
      </div>
      {solved && (
        <div className="quiz-why">
          <p>✅ {tr(q.why)}</p>
          <button className="btn big" onClick={next}>{t('next')}</button>
        </div>
      )}
      {picked !== null && !solved && <p className="hint">{t('thinkAgain')}</p>}
    </div>
  );
}
