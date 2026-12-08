import { useMemo, useState } from 'react';
import { sfx } from '../sound';
import { shuffle, starsFor } from './scoring';
import { useLang, type L } from '../i18n';

type Item = { s: L; ok: boolean; why: L };

export function TrueFalseGame({ prompt, items, onDone }: { prompt: string; items: Item[]; onDone: (stars: number) => void }) {
  const { t, tr } = useLang();
  const list = useMemo(() => shuffle(items), [items]);
  const [idx, setIdx] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [answer, setAnswer] = useState<null | boolean>(null);
  const it = list[idx];
  const right = answer !== null && answer === it.ok;

  function pick(v: boolean) {
    if (right) return;
    setAnswer(v);
    if (v === it.ok) sfx.good(); else { sfx.oops(); setMistakes((m) => m + 1); }
  }
  function next() {
    sfx.tap();
    if (idx + 1 === list.length) onDone(starsFor(mistakes));
    else { setIdx(idx + 1); setAnswer(null); }
  }
  return (
    <div className="game">
      <h2 className="game-prompt">{prompt}</h2>
      <div className="dots">{list.map((_, i) => <i key={i} className={i < idx ? 'on' : i === idx ? 'cur' : ''} />)}</div>
      <p className="quiz-q tf-q">{tr(it.s)}</p>
      <div className="tf-btns">
        <button className={`tf true ${answer === true ? (it.ok ? 'right' : 'wrong shake') : ''}`} onClick={() => pick(true)}>✅ {t('tfTrue')}</button>
        <button className={`tf false ${answer === false ? (!it.ok ? 'right' : 'wrong shake') : ''}`} onClick={() => pick(false)}>❌ {t('tfFalse')}</button>
      </div>
      {right && (
        <div className="quiz-why">
          <p>💡 {tr(it.why)}</p>
          <button className="btn big" onClick={next}>{t('next')}</button>
        </div>
      )}
      {answer !== null && !right && <p className="hint">{t('thinkAgain')}</p>}
    </div>
  );
}
