import { useState } from 'react';
import { sfx } from '../sound';
import { useLang, type UIKey } from '../i18n';

const PARTS = [
  { word: 'سُبْحَانَ اللّٰهِ', name: 'subhanallah' as UIKey, count: 33, color: '#4ecdc4' },
  { word: 'اَلْحَمْدُ لِلّٰهِ', name: 'alhamdulillah' as UIKey, count: 33, color: '#7b61ff' },
  { word: 'اَللّٰهُ اَكْبَرُ', name: 'allahuakbar' as UIKey, count: 34, color: '#ff9f43' },
];

export function TasbeehGame({ prompt, onDone }: { prompt: string; onDone: (stars: number) => void }) {
  const { t } = useLang();
  const [part, setPart] = useState(0);
  const [n, setN] = useState(0);
  const [done, setDone] = useState(false);
  const p = PARTS[part];

  function tap() {
    if (done) return;
    navigator.vibrate?.(15);
    const c = n + 1;
    if (c < p.count) { sfx.tap(); setN(c); return; }
    sfx.good();
    if (part + 1 === PARTS.length) { setDone(true); setN(c); setTimeout(() => onDone(3), 500); return; }
    setPart(part + 1); setN(0);
  }

  const pct = (n / p.count) * 100;
  return (
    <div className="game tasbeeh">
      <h2 className="game-prompt">{prompt}</h2>
      <div className="tas-parts">
        {PARTS.map((x, i) => (
          <span key={i} className={i < part ? 'done' : i === part ? 'cur' : ''} style={{ borderColor: x.color }}>
            {t(x.name)} <b>{i < part ? '✓' : x.count}</b>
          </span>
        ))}
      </div>
      <button className="tas-btn" style={{ background: `conic-gradient(${p.color} ${pct}%, #ffffff33 0)` }} onClick={tap}>
        <span className="tas-inner">
          <span className="arabic" lang="ar" dir="rtl">{p.word}</span>
          <b dir="ltr">{n} / {p.count}</b>
        </span>
      </button>
      <p className="hint">{t('tapAndSay')}</p>
    </div>
  );
}
