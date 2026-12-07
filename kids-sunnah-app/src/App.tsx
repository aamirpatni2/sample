import { useState } from 'react';
import { STOPS } from './data/stops';
import { load, save, today, streak, type Progress } from './progress';
import { StopScreen } from './components/StopScreen';
import { Stars } from './components/Stars';
import { ParentGate } from './components/ParentGate';
import { LangPicker, LangModal } from './components/LangPicker';
import { sfx } from './sound';
import { useLang, refIn } from './i18n';

const LOGO = 'brand/logo.svg';
type Screen = { k: 'home' } | { k: 'stop'; id: string } | { k: 'tracker' } | { k: 'parent' };

export default function App() {
  const { t, tr, lang } = useLang();
  const [p, setP] = useState<Progress>(load);
  const [screen, setScreen] = useState<Screen>({ k: 'home' });
  const [gate, setGate] = useState<null | (() => void)>(null);
  const [started, setStarted] = useState(false);
  const [armReset, setArmReset] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

  const update = (fn: (p: Progress) => Progress) => setP((old) => { const n = fn(old); save(n); return n; });
  const go = (s: Screen) => { sfx.tap(); setScreen(s); window.scrollTo(0, 0); };

  if (!started) {
    return (
      <div className="splash">
        <img className="splash-logo pop" src={LOGO} alt="" />
        <h1 className="splash-name">{t('brandName')}</h1>
        <p className="splash-tag">{t('tagline')}</p>
        <p className="splash-lang-label">🌐 {t('chooseLang')}</p>
        <LangPicker />
        <button className="btn big go splash-go" onClick={() => { sfx.good(); setStarted(true); }}>{t('start')}</button>
        <p className="splash-src">{t('source')}</p>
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
          <img src={LOGO} alt="" />
          <span><b>{t('brandName')}</b><small>{t('tagline')}</small></span>
        </div>
        <span className="bar-btns">
          <button className="icon-btn" aria-label={t('chooseLang')} onClick={() => { sfx.tap(); setLangOpen(true); }}>🌐</button>
          <button className="icon-btn" aria-label={t('parents')} onClick={() => setGate(() => () => go({ k: 'parent' }))}>👨‍👩‍👧</button>
        </span>
      </header>

      {screen.k === 'home' && (
        <main className="map">
          <p className="map-hello">{t('hello')}</p>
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
                  <small>{i + 1} · {tr(s.time)}</small>
                  <b>{tr(s.title)}</b>
                  <Stars n={p.stars[s.id] || 0} />
                </span>
                {done.includes(s.id) && <span className="node-badge" title={t('doneToday')}>✅</span>}
              </button>
            ))}
          </div>
          <button className="btn big tracker-btn" onClick={() => go({ k: 'tracker' })}>{t('myToday')}</button>
        </main>
      )}

      {screen.k === 'tracker' && (
        <main className="tracker">
          <h2>{t('todayI')}</h2>
          <p className="streak">{t('streak', { n: streak(p) })}</p>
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
                    <span>{tr(s.habit)}</span>
                    <span className="habit-check">{on ? '⭐' : '○'}</span>
                  </button>
                </li>
              );
            })}
          </ul>
          <p className="hint">{t('parentStars')}</p>
          <button className="btn" onClick={() => go({ k: 'home' })}>{t('map')}</button>
        </main>
      )}

      {screen.k === 'parent' && (
        <main className="parent">
          <h2>{t('parents')}</h2>
          <div className="parent-box">
            <p>{t('pStreak')} <b>{streak(p)}</b></p>
            <p>{t('pStars')} <b>{totalStars}</b> / {STOPS.length * 3}</p>
            <p>{t('pToday')} <b>{done.length}</b> / {STOPS.length}</p>
          </div>
          <h3>{t('refs')}</h3>
          {STOPS.map((s) => (
            <details key={s.id} className="refs">
              <summary>{s.emoji} {tr(s.title)}</summary>
              <ul>{s.cards.map((c, i) => <li key={i}>{tr(c.text)}<br /><small>📖 {refIn(c.ref, lang)}</small></li>)}</ul>
            </details>
          ))}
          <div className="parent-box note">
            <p>{t('noteSource')}</p>
            <p>{t('noteDraft')}</p>
            <p>{t('notePrivacy')}</p>
          </div>
          <button className="btn danger" onClick={() => {
            if (!armReset) { setArmReset(true); setTimeout(() => setArmReset(false), 4000); return; }
            setArmReset(false); update(() => ({ stars: {}, habits: {} }));
          }}>{armReset ? t('resetSure') : t('reset')}</button>
          <button className="btn" onClick={() => go({ k: 'home' })}>{t('map')}</button>
        </main>
      )}

      {gate && <ParentGate onPass={() => { const f = gate; setGate(null); f(); }} onCancel={() => setGate(null)} />}
      {langOpen && <LangModal onClose={() => setLangOpen(false)} />}
    </div>
  );
}
