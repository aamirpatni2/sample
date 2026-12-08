import { useEffect, useState } from 'react';
import { STOPS, SECTIONS } from './data';
import { sunnahOfDay } from './data/diary';
import { today, streak, totalStars, unlockedBadges, confirmedOn, weekSummary, type Progress, type Reminder } from './progress';
import { StopScreen } from './components/StopScreen';
import { Stars } from './components/Stars';
import { ParentGate } from './components/ParentGate';
import { LangPicker, LangModal } from './components/LangPicker';
import { Diary, BadgePopup } from './components/Diary';
import { Certificate } from './components/Certificate';
import { Sanad } from './components/Sanad';
import { sfx } from './sound';
import { useLang, refIn } from './i18n';
import { loadFamily, saveFamily, emptyProgress, FREE_STOPS, TEST_MODE, type Family, type Child } from './family';
import { ChildPicker, ChildForm, Scoreboard, Paywall, canAddChild, atMaxChildren } from './components/FamilyScreens';
import { useCloud } from './cloud/useCloud';
import { enablePush } from './cloud/push';
import { signIn, signOut, deleteAccount } from './cloud/cloud';
import { applyReminders, askBrowserPermission, dueBanner, remindersAreNative } from './reminders';

const LOGO = 'brand/logo.svg';
type Screen = { k: 'home' } | { k: 'stop'; id: string } | { k: 'diary' } | { k: 'parent' } | { k: 'cert' } | { k: 'score' } | { k: 'sanad' };

export default function App() {
  const { t, tr, lang } = useLang();
  const [fam, setFam] = useState<Family>(loadFamily);
  const [picking, setPicking] = useState(false);
  const [form, setForm] = useState<null | { child?: Child }>(null);
  const [paywall, setPaywall] = useState(false);
  const child = fam.children.find((c) => c.id === fam.active) || null;
  const p: Progress = child
    ? (() => { const d = fam.data[child.id] || emptyProgress(); return { ...d, settings: { ...d.settings, childName: child.name } }; })()
    : emptyProgress();
  const setF = (fn: (f: Family) => Family) => setFam((old) => { const n = fn(old); saveFamily(n); return n; });
  const cloud = useCloud(fam, (f) => { saveFamily(f); setFam(f); });
  const [armDelete, setArmDelete] = useState(false);
  const premium = fam.unlocked;
  const isLocked = (id: string) => !premium && !FREE_STOPS.includes(id);
  const saveChild = (c: Child) => {
    setF((f) => ({
      ...f,
      children: f.children.some((x) => x.id === c.id) ? f.children.map((x) => (x.id === c.id ? c : x)) : [...f.children, c],
      active: f.active || c.id,
      data: { ...f.data, [c.id]: f.data[c.id] || emptyProgress() },
    }));
    setForm(null);
  };
  const removeChild = (id: string) => {
    setF((f) => {
      const children = f.children.filter((x) => x.id !== id);
      const data = { ...f.data }; delete data[id];
      return { ...f, children, data, active: f.active === id ? children[0]?.id || null : f.active };
    });
    setForm(null);
  };
  const [screen, setScreen] = useState<Screen>(() => { const id = new URLSearchParams(location.search).get('stop'); return id && STOPS.some((x) => x.id === id) ? { k: 'stop', id } : { k: 'home' }; });
  const [gate, setGate] = useState<null | (() => void)>(null);
  const [started, setStarted] = useState(false);
  const [armReset, setArmReset] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [newBadges, setNewBadges] = useState<string[]>([]);
  const [remBlocked, setRemBlocked] = useState(false);

  const update = (fn: (p: Progress) => Progress) => setF((f) => (f.active ? { ...f, data: { ...f.data, [f.active]: fn(f.data[f.active] || emptyProgress()) } } : f));
  const PREMIUM_SCREENS: Screen['k'][] = ['diary', 'cert', 'score', 'sanad'];
  const go = (s: Screen) => {
    if (!premium && PREMIUM_SCREENS.includes(s.k)) { sfx.tap(); setPaywall(true); return; }
    sfx.tap(); setScreen(s); window.scrollTo(0, 0);
  };
  const lock = premium ? '' : ' 🔒';

  useEffect(() => { void enablePush().catch(() => {}); }, []);

  // Celebrate badges that were just earned.
  useEffect(() => {
    const fresh = unlockedBadges(p).filter((id) => !p.badgesSeen.includes(id));
    if (fresh.length) {
      setNewBadges(fresh);
      update((o) => ({ ...o, badgesSeen: [...new Set([...o.badgesSeen, ...fresh])] }));
    }
  }, [p.diary]);

  // (Re)schedule reminders when settings or language change.
  useEffect(() => {
    applyReminders(p.settings, {
      morning: { title: t('notifyTitle'), body: t('bannerMorning') },
      night: { title: t('notifyTitle'), body: t('bannerNight') },
    });
  }, [p.settings.morning.on, p.settings.morning.time, p.settings.night.on, p.settings.night.time, lang]);

  const setReminder = async (k: 'morning' | 'night', r: Reminder) => {
    if (r.on && !p.settings[k].on) setRemBlocked(!(await askBrowserPermission()));
    update((o) => ({ ...o, settings: { ...o.settings, [k]: r } }));
  };

  if (!started) {
    return (
      <div className="splash">
        <img className="splash-logo pop" src={LOGO} alt="" />
        <h1 className="splash-name">{t('brandName')}</h1>
        <p className="splash-tag">{t('tagline')}</p>
        <p className="splash-lang-label">🌐 {t('chooseLang')}</p>
        <LangPicker />
        <button className="btn big go splash-go" onClick={() => { sfx.good(); setStarted(true); setPicking(fam.children.length !== 1); }}>{t('start')}</button>
        <p className="splash-src">{t('source')}</p>
      </div>
    );
  }

  if (picking || !child) {
    return (
      <div className="splash picker">
        <ChildPicker
          f={fam}
          onPick={(id) => { setF((f) => ({ ...f, active: id })); setPicking(false); setScreen({ k: 'home' }); }}
          onAdd={() => setGate(() => () => (canAddChild(fam) ? setForm({}) : setPaywall(true)))}
        />
        {gate && <ParentGate onPass={() => { const fn = gate; setGate(null); fn(); }} onCancel={() => setGate(null)} />}
        {form && <ChildForm child={form.child} onSave={saveChild} onCancel={() => setForm(null)} />}
        {paywall && <Paywall onClose={() => setPaywall(false)} onUnlocked={() => setF((f) => ({ ...f, unlocked: true }))} />}
      </div>
    );
  }

  if (screen.k === 'stop') {
    const stop = STOPS.find((s) => s.id === screen.id)!;
    return (
      <>
      <StopScreen
        stop={stop}
        onBack={() => go({ k: 'home' })}
        onFinish={(stars) => update((o) => ({ ...o, stars: { ...o.stars, [stop.id]: Math.max(o.stars[stop.id] || 0, stars) } }))}
        premium={premium}
        onPaywall={() => setPaywall(true)}
      />
      {paywall && <Paywall onClose={() => setPaywall(false)} onUnlocked={() => setF((f) => ({ ...f, unlocked: true }))} />}
      </>
    );
  }

  const gameStars = Object.values(p.stars).reduce((a, b) => a + b, 0);
  const sotd = sunnahOfDay(today());
  const banner = dueBanner(p.settings);
  const isFriday = new Date().getDay() === 5;
  const week = weekSummary(p);
  const doneToday = confirmedOn(p, today());

  return (
    <div className="home">
      <header className="bar home-bar">
        <button className="pill kid-chip" aria-label={t('switchChild')} onClick={() => { sfx.tap(); setPicking(true); }}>
          <span>{child.avatar}</span> ⭐ {totalStars(p)}
        </button>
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
          {banner && (
            <button className="banner pop" onClick={() => go({ k: 'diary' })}>
              <span>{t(banner === 'morning' ? 'bannerMorning' : 'bannerNight')}</span>
              <b>{t('openDiary')} ←</b>
            </button>
          )}
          {isFriday && week.total > 0 && (
            <button className="banner cert pop" onClick={() => go({ k: 'cert' })}>{t('certReady')}</button>
          )}
          <p className="map-hello">{t('hello')}</p>
          <button className="sotd-home" onClick={() => go({ k: 'diary' })}>
            <small>{t('sotdHome')}</small>
            <span>{sotd.icon} <b>{tr(sotd.label)}</b> {doneToday.includes(sotd.id) ? '⭐⭐' : ''}</span>
          </button>
          {SECTIONS.map((sec) => (
            <section key={sec.id} className="map-section">
              <h2 className="section-title"><span>{sec.icon}</span> {tr(sec.title)}</h2>
              <div className="path">
                {sec.stops.map((id) => {
                  const s = STOPS.find((x) => x.id === id)!;
                  const i = STOPS.indexOf(s);
                  return (
                    <button
                      key={s.id}
                      className={`node ${i % 2 ? 'left' : 'right'} ${p.stars[s.id] ? 'cleared' : ''} ${isLocked(s.id) ? 'locked' : ''}`}
                      style={{ background: `linear-gradient(150deg, ${s.sky[0]}, ${s.sky[1]})` }}
                      onClick={() => (isLocked(s.id) ? (sfx.tap(), setPaywall(true)) : go({ k: 'stop', id: s.id }))}
                    >
                      {isLocked(s.id) && <span className="lock-badge">🔒</span>}
                      <span className="node-art">
                        {s.mapArt ? <img src={`art/3d/${s.mapArt}.webp`} alt="" /> : <span className="node-emoji">{s.emoji}</span>}
                      </span>
                      <span className="node-info">
                        <small>{i + 1} · {tr(s.time)}</small>
                        <b>{tr(s.title)}</b>
                        <Stars n={p.stars[s.id] || 0} />
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          ))}
          <button className="btn big tracker-btn" onClick={() => go({ k: 'diary' })}>{t('diaryBtn')}{lock}</button>
          <button className="btn big tracker-btn score-btn" onClick={() => go({ k: 'score' })}>
            {t('scoreBtn')}{lock}
          </button>
          <p className="streak">{t('streak', { n: streak(p) })}</p>
        </main>
      )}

      {screen.k === 'diary' && (
        <>
          <Diary p={p} update={update} onCertificate={() => go({ k: 'cert' })} onSanad={() => go({ k: 'sanad' })} />
          <div className="center-row"><button className="btn" onClick={() => go({ k: 'home' })}>{t('map')}</button></div>
        </>
      )}

      {screen.k === 'score' && (
        <>
          <Scoreboard f={fam} setGoal={(g) => setF((f) => ({ ...f, goal: g }))} />
          <div className="center-row"><button className="btn" onClick={() => go({ k: 'home' })}>{t('map')}</button></div>
        </>
      )}

      {screen.k === 'sanad' && <Sanad name={child.name} onBack={() => go({ k: 'diary' })} />}

      {screen.k === 'cert' && <Certificate p={p} onBack={() => go({ k: 'home' })} />}

      {screen.k === 'parent' && (
        <main className="parent">
          <h2>{t('parents')}</h2>
          <div className="parent-box">
            <p>{t('pStreak')} <b>{streak(p)}</b></p>
            <p>{t('pStars')} <b>{gameStars}</b> / {STOPS.length * 3}</p>
            <p>{t('pToday')} <b>{doneToday.length}</b></p>
          </div>

          <h3>{t('childrenTitle')}</h3>
          <div className="parent-box kids">
            {fam.children.map((c) => (
              <div key={c.id} className="kid-row">
                <span className="rank-av">{c.avatar}</span>
                <span className="rank-name">{c.name} <small>· {c.age} {t('years')} · {t(c.gender)}</small></span>
                <button className="btn" onClick={() => setForm({ child: c })}>{t('edit')}</button>
              </div>
            ))}
            {!atMaxChildren(fam) && <button className="btn" onClick={() => (canAddChild(fam) ? setForm({}) : setPaywall(true))}>{t('addChild')} {canAddChild(fam) ? '' : '🔒'}</button>}
          </div>

          <h3>{t('loginTitle')}</h3>
          <div className="parent-box">
            {!cloud.enabled && <><button className="btn google" disabled>G {t('loginGoogle')}</button><p className="hint">{t('loginSoon')}</p></>}
            {cloud.enabled && !cloud.user && <>
              <button className="btn google" onClick={() => void signIn('google')}>G {t('loginGoogle')}</button>
              <button className="btn apple" onClick={() => void signIn('apple')}> {t('loginApple')}</button>
            </>}
            {cloud.user && <>
              <p>{t('signedInAs')} <b><bdi>{cloud.user.email}</bdi></b></p>
              <p className="hint">{t('syncOn')}</p>
              <button className="btn" onClick={() => void signOut()}>{t('signOut')}</button>
              <button className="btn danger" onClick={() => {
                if (!armDelete) { setArmDelete(true); setTimeout(() => setArmDelete(false), 4000); return; }
                setArmDelete(false); void deleteAccount(cloud.user!.uid);
              }}>{armDelete ? t('deleteSure') : t('deleteAcc')}</button>
            </>}
            <p><b>{fam.unlocked ? t('fullOn') : t('freeOn')}</b></p>
            {!fam.unlocked && <button className="btn big go" onClick={() => setPaywall(true)}>⭐ {t('paywallTitle')}</button>}
            {TEST_MODE
              ? <p className="hint">{t('testMode')}</p>
              : <button className="btn ghost" onClick={() => setF((f) => ({ ...f, unlocked: !f.unlocked }))}>{t('demoUnlock')}</button>}
          </div>

          <h3>{t('settingsTitle')}</h3>
          <div className="parent-box settings">
            <p className="field-title">{t('remindersTitle')}</p>
            {(['morning', 'night'] as const).map((k) => (
              <div key={k} className="rem-row">
                <label className="switch">
                  <input type="checkbox" checked={p.settings[k].on} onChange={(e) => setReminder(k, { ...p.settings[k], on: e.target.checked })} />
                  <span>{t(k === 'morning' ? 'morningRem' : 'nightRem')}</span>
                </label>
                <input type="time" value={p.settings[k].time} onChange={(e) => setReminder(k, { ...p.settings[k], time: e.target.value })} />
              </div>
            ))}
            <p className="hint">{remindersAreNative() ? t('remNative') : t('remWeb')}</p>
            {remBlocked && <p className="hint err">{t('remBlocked')}</p>}
          </div>

          <button className="btn big" onClick={() => go({ k: 'cert' })}>{t('certBtn')}{lock}</button>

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
            setArmReset(false); update((o) => ({ ...o, stars: {}, diary: {}, badgesSeen: [] }));
          }}>{armReset ? t('resetSure') : t('reset')}</button>
          <button className="btn" onClick={() => go({ k: 'home' })}>{t('map')}</button>
        </main>
      )}

      {gate && <ParentGate onPass={() => { const f = gate; setGate(null); f(); }} onCancel={() => setGate(null)} />}
      {langOpen && <LangModal onClose={() => setLangOpen(false)} />}
      {form && <ChildForm child={form.child} onSave={saveChild} onCancel={() => setForm(null)} onRemove={form.child ? () => removeChild(form.child!.id) : undefined} />}
      {paywall && <Paywall onClose={() => setPaywall(false)} onUnlocked={() => setF((f) => ({ ...f, unlocked: true }))} />}
      {cloud.kicked && (
        <div className="modal-bg" onClick={cloud.clearKicked}>
          <div className="modal pop" onClick={(e) => e.stopPropagation()}>
            <h3>📱 {t('kickedTitle')}</h3>
            <p>{t('kickedText')}</p>
            <button className="btn big go" onClick={() => { cloud.clearKicked(); go({ k: 'parent' }); }}>{t('loginTitle')}</button>
          </div>
        </div>
      )}
      {newBadges.length > 0 && <BadgePopup ids={newBadges} onClose={() => { sfx.tap(); setNewBadges([]); }} />}
    </div>
  );
}
