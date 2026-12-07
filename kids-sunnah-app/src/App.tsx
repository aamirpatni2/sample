import { useState } from 'react';
import { STOPS } from './data/stops';
import { load, save, today, streak, type Progress } from './progress';
import { StopScreen } from './components/StopScreen';
import { Stars } from './components/Stars';
import { ParentGate } from './components/ParentGate';
import { sfx } from './sound';
import { BRAND } from './brand';

type Screen = { k: 'home' } | { k: 'stop'; id: string } | { k: 'tracker' } | { k: 'parent' };

export default function App() {
  const [p, setP] = useState<Progress>(load);
  const [screen, setScreen] = useState<Screen>({ k: 'home' });
  const [gate, setGate] = useState<null | (() => void)>(null);
  const [started, setStarted] = useState(false);
  const [armReset, setArmReset] = useState(false);

  const update = (fn: (p: Progress) => Progress) => setP((old) => { const n = fn(old); save(n); return n; });
  const go = (s: Screen) => { sfx.tap(); setScreen(s); window.scrollTo(0, 0); };

  if (!started) {
    return (
      <div className="splash">
        <img className="splash-logo pop" src={BRAND.logo} alt="" />
        <h1 className="splash-name">{BRAND.name}</h1>
        <p className="splash-tag">{BRAND.tagline}</p>
        <button className="btn big go splash-go" onClick={() => { sfx.good(); setStarted(true); }}>▶ شروع کریں</button>
        <p className="splash-src">کتاب «ایک دن حضور ﷺ کے ساتھ» از محمد احسان ملک پر مبنی</p>
      </div>
    );
  }

  if (screen.k === 'stop') {
    const stop = STOPS.find((s) => s.id === screen.id)!;
    return (
      <StopScreen
        stop={stop}
        onBack={() => go({ k: 'home' })}
        onFinish={(stars) => update((o) => ({ ...o, stars: { ...o.stars, [stop.id]: Math.max(o.stars[stop.id] || 0, stars) } }))}
      />
    );
  }

  const totalStars = Object.values(p.stars).reduce((a, b) => a + b, 0);
  const done = p.habits[today()] || [];

  return (
    <div className="home">
      <header className="bar home-bar">
        <span className="pill">⭐ {totalStars + Object.values(p.habits).flat().length}</span>
        <div className="brand">
          <img src={BRAND.logo} alt="" />
          <span><b>{BRAND.name}</b><small>{BRAND.tagline}</small></span>
        </div>
        <button className="icon-btn" aria-label="والدین" onClick={() => setGate(() => () => go({ k: 'parent' }))}>👨‍👩‍👧</button>
      </header>

      {screen.k === 'home' && (
        <main className="map">
          <p className="map-hello">السلام علیکم! آئیں، آج کا دن حضور ﷺ کی سنتوں کے ساتھ گزاریں ✨</p>
          <div className="path">
            {STOPS.map((s, i) => (
              <button
                key={s.id}
                className={`node ${i % 2 ? 'left' : 'right'} ${p.stars[s.id] ? 'cleared' : ''}`}
                style={{ background: `linear-gradient(150deg, ${s.sky[0]}, ${s.sky[1]})` }}
                onClick={() => go({ k: 'stop', id: s.id })}
              >
                <span className="node-art">
                  {s.mapArt ? <img src={`art/3d/${s.mapArt}.webp`} alt="" /> : <span className="node-emoji">{s.emoji}</span>}
                </span>
                <span className="node-info">
                  <small>{i + 1} · {s.time}</small>
                  <b>{s.title}</b>
                  <Stars n={p.stars[s.id] || 0} />
                </span>
                {done.includes(s.id) && <span className="node-badge" title="آج کر لیا">✅</span>}
              </button>
            ))}
          </div>
          <button className="btn big tracker-btn" onClick={() => go({ k: 'tracker' })}>📅 میری سنتیں آج</button>
        </main>
      )}

      {screen.k === 'tracker' && (
        <main className="tracker">
          <h2>📅 آج میں نے…</h2>
          <p className="streak">🔥 {streak(p)} دن مسلسل</p>
          <ul>
            {STOPS.map((s) => {
              const on = done.includes(s.id);
              return (
                <li key={s.id}>
                  <button
                    className={`habit ${on ? 'on' : ''}`}
                    onClick={() => setGate(() => () => {
                      sfx.good();
                      update((o) => {
                        const d = new Set(o.habits[today()] || []);
                        on ? d.delete(s.id) : d.add(s.id);
                        return { ...o, habits: { ...o.habits, [today()]: [...d] } };
                      });
                    })}
                  >
                    <span className="habit-emoji">{s.emoji}</span>
                    <span>{s.habit}</span>
                    <span className="habit-check">{on ? '⭐' : '○'}</span>
                  </button>
                </li>
              );
            })}
          </ul>
          <p className="hint">⭐ امی یا ابو لگائیں گے، جب آپ واقعی کر لیں!</p>
          <button className="btn" onClick={() => go({ k: 'home' })}>🗺️ نقشہ</button>
        </main>
      )}

      {screen.k === 'parent' && (
        <main className="parent">
          <h2>والدین کا گوشہ</h2>
          <div className="parent-box">
            <p>🔥 لگاتار دن: <b>{streak(p)}</b></p>
            <p>⭐ کھیلوں کے ستارے: <b>{totalStars}</b> / {STOPS.length * 3}</p>
            <p>✅ آج کی سنتیں: <b>{done.length}</b> / {STOPS.length}</p>
          </div>
          <h3>حوالہ جات</h3>
          {STOPS.map((s) => (
            <details key={s.id} className="refs">
              <summary>{s.emoji} {s.title}</summary>
              <ul>{s.cards.map((c, i) => <li key={i}>{c.text}<br /><small>📖 {c.ref}</small></li>)}</ul>
            </details>
          ))}
          <div className="parent-box note">
            <p>📘 ماخذ: «ایک دن حضور ﷺ کے ساتھ — حضور ﷺ کے طریقے پر»، محمد احسان ملک۔</p>
            <p>⚠️ یہ پروٹوٹائپ ہے۔ بچوں کے لیے آسان الفاظ ابھی مسودہ ہیں؛ اشاعت سے پہلے علمائے کرام سے تصدیق ہوگی۔</p>
            <p>🔒 اس ایپ میں کوئی اشتہار، اکاؤنٹ یا ٹریکنگ نہیں۔ سارا ڈیٹا صرف اسی فون میں رہتا ہے۔</p>
          </div>
          <button className="btn danger" onClick={() => {
            if (!armReset) { setArmReset(true); setTimeout(() => setArmReset(false), 4000); return; }
            setArmReset(false); update(() => ({ stars: {}, habits: {} }));
          }}>{armReset ? 'پکا؟ دوبارہ دبائیں' : 'پروگریس ری سیٹ'}</button>
          <button className="btn" onClick={() => go({ k: 'home' })}>🗺️ نقشہ</button>
        </main>
      )}

      {gate && <ParentGate onPass={() => { const f = gate; setGate(null); f(); }} onCancel={() => setGate(null)} />}
    </div>
  );
}
