import { useMemo, useState } from 'react';
import { DIARY, GROUPS, BADGES, FULL_DAY, GOOD_DAY, sunnahOfDay } from '../data/diary';
import { today, addDays, confirmedOn, dayStars, stats, type Progress } from '../progress';
import { useLang, refIn, type Lang } from '../i18n';
import { ParentGate } from './ParentGate';
import { sfx } from '../sound';

type Tab = 'today' | 'calendar' | 'badges';
const locale = (lang: Lang) => (lang === 'ar' ? 'ar-u-nu-latn' : lang === 'ur' ? 'ur-PK-u-nu-latn' : 'en-GB');

// Sticker for a day by how many sunnahs a parent confirmed.
export function sticker(n: number) {
  if (!n) return '';
  if (n >= FULL_DAY) return '🌟';
  if (n >= GOOD_DAY) return '⭐';
  return '🌱';
}

export function Diary({ p, update, onCertificate }: {
  p: Progress;
  update: (fn: (p: Progress) => Progress) => void;
  onCertificate: () => void;
}) {
  const { t } = useLang();
  const [tab, setTab] = useState<Tab>('today');
  return (
    <main className="diary">
      <h2>📒 {t('diaryTitle')}</h2>
      <div className="tabs" role="tablist">
        {(['today', 'calendar', 'badges'] as Tab[]).map((k) => (
          <button key={k} role="tab" aria-selected={tab === k} className={tab === k ? 'on' : ''} onClick={() => { sfx.tap(); setTab(k); }}>
            {t(k === 'today' ? 'tabToday' : k === 'calendar' ? 'tabCalendar' : 'tabBadges')}
          </button>
        ))}
      </div>
      {tab === 'today' && <Today p={p} update={update} />}
      {tab === 'calendar' && <Calendar p={p} />}
      {tab === 'badges' && <Badges p={p} />}
      <button className="btn cert-btn" onClick={onCertificate}>{t('certBtn')}</button>
    </main>
  );
}

function Today({ p, update }: { p: Progress; update: (fn: (p: Progress) => Progress) => void }) {
  const { t, tr, lang } = useLang();
  const k = today();
  const log = p.diary[k] || { marked: [] };
  const confirmed = log.confirmed;
  const sotd = sunnahOfDay(k);
  const [gate, setGate] = useState(false);
  const [review, setReview] = useState<string[] | null>(null);

  const toggle = (id: string) => {
    if (confirmed) return; // locked once a parent confirmed; parent can change it
    sfx.tap();
    navigator.vibrate?.(10);
    update((o) => {
      const cur = o.diary[k] || { marked: [] };
      const s = new Set(cur.marked);
      s.has(id) ? s.delete(id) : s.add(id);
      return { ...o, diary: { ...o.diary, [k]: { ...cur, marked: [...s] } } };
    });
  };

  const confirm = (ids: string[]) => {
    sfx.win();
    update((o) => ({ ...o, diary: { ...o.diary, [k]: { marked: ids, confirmed: ids } } }));
    setReview(null);
  };

  return (
    <section className="today">
      <div className="sotd pop">
        <p className="sotd-label">{t('sotd')}</p>
        <button className={`sotd-item ${(confirmed || log.marked).includes(sotd.id) ? 'done' : ''}`} onClick={() => toggle(sotd.id)}>
          <span className="sotd-icon">{sotd.icon}</span>
          <b>{tr(sotd.label)}</b>
        </button>
        <p className="sotd-x2">{t('sotdX2')}</p>
      </div>

      {confirmed
        ? <div className="day-confirmed">
            <p>{confirmed.length ? t('dayDone', { n: confirmed.length }) : ''}</p>
            <p>{t('confirmedDay', { n: confirmed.length, s: dayStars(p, k) })}</p>
            <button className="btn ghost" onClick={() => setGate(true)}>{t('editConfirm')}</button>
          </div>
        : <p className="hint">{t('markHint')}</p>}

      {GROUPS.map((g) => (
        <div key={g.id} className="d-group">
          <h3>{g.icon} {tr(g.title)}</h3>
          <div className="d-items">
            {DIARY.filter((d) => g.stops.includes(d.stop)).map((d) => {
              const isConfirmed = confirmed?.includes(d.id);
              const isMarked = log.marked.includes(d.id);
              return (
                <button
                  key={d.id}
                  className={`d-item ${isMarked ? 'marked' : ''} ${isConfirmed ? 'confirmed' : ''} ${confirmed && !isConfirmed ? 'locked' : ''} ${d.id === sotd.id ? 'is-sotd' : ''}`}
                  aria-pressed={isMarked}
                  onClick={() => toggle(d.id)}
                  title={refIn(d.ref, lang)}
                >
                  <span className="d-icon">{d.icon}</span>
                  <span className="d-label">{tr(d.label)}</span>
                  <span className="d-check">{isConfirmed ? (d.id === sotd.id ? '⭐⭐' : '⭐') : isMarked ? '✋' : '○'}</span>
                </button>
              );
            })}
          </div>
        </div>
      ))}

      {!confirmed && (
        <div className="d-footer">
          <p>{t('markedCount', { n: log.marked.length })}</p>
          <button className="btn big go" onClick={() => setGate(true)}>{t('askParent')}</button>
        </div>
      )}

      {gate && <ParentGate onCancel={() => setGate(false)} onPass={() => { setGate(false); setReview([...(confirmed || log.marked)]); }} />}
      {review && <ConfirmSheet ids={review} setIds={setReview} onConfirm={confirm} onCancel={() => setReview(null)} />}
    </section>
  );
}

function ConfirmSheet({ ids, setIds, onConfirm, onCancel }: {
  ids: string[]; setIds: (x: string[]) => void; onConfirm: (ids: string[]) => void; onCancel: () => void;
}) {
  const { t, tr } = useLang();
  const [all, setAll] = useState(false); // parent may add a sunnah the child forgot to tick
  const list = all ? DIARY : DIARY.filter((d) => ids.includes(d.id));
  const flip = (id: string) => setIds(ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]);
  return (
    <div className="modal-bg" onClick={onCancel}>
      <div className="modal confirm-sheet" onClick={(e) => e.stopPropagation()}>
        <h3>{t('confirmTitle')}</h3>
        <p className="hint">{t('confirmHint')}</p>
        {!list.length && <p>{t('nothingMarked')}</p>}
        <ul>
          {list.map((d) => (
            <li key={d.id}>
              <label className="c-row">
                <input type="checkbox" checked={ids.includes(d.id)} onChange={() => flip(d.id)} />
                <span>{d.icon} {tr(d.label)}</span>
              </label>
            </li>
          ))}
        </ul>
        {!all && <button className="btn ghost" onClick={() => setAll(true)}>{t('showAll')}</button>}
        <p className="hint">{t('praiseTip')}</p>
        <div className="row-btns">
          <button className="btn" onClick={onCancel}>{t('back')}</button>
          <button className="btn big go" onClick={() => onConfirm(ids)}>{t('confirmBtn')}</button>
        </div>
      </div>
    </div>
  );
}

function Calendar({ p }: { p: Progress }) {
  const { t, lang } = useLang();
  const [offset, setOffset] = useState(0); // months back from now
  const { title, cells, monthDays, monthTotal } = useMemo(() => {
    const now = new Date();
    const first = new Date(now.getFullYear(), now.getMonth() - offset, 1);
    const daysIn = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
    const start = first.getDay(); // 0 = Sunday
    const firstKey = first.toLocaleDateString('en-CA');
    const cells: ({ k: string; d: number } | null)[] = Array(start).fill(null);
    for (let d = 0; d < daysIn; d++) cells.push({ k: addDays(firstKey, d), d: d + 1 });
    const counts = cells.filter(Boolean).map((c) => confirmedOn(p, c!.k).length);
    return {
      title: first.toLocaleDateString(locale(lang), { month: 'long', year: 'numeric' }),
      cells,
      monthDays: counts.filter(Boolean).length,
      monthTotal: counts.reduce((a, b) => a + b, 0),
    };
  }, [p, offset, lang]);
  const weekdays = Array.from({ length: 7 }, (_, i) => new Date(2024, 0, 7 + i).toLocaleDateString(locale(lang), { weekday: lang === 'en' ? 'narrow' : 'short' }));
  const todayK = today();

  return (
    <section className="calendar">
      <div className="cal-head">
        <button className="icon-btn" aria-label="−1" onClick={() => setOffset(offset + 1)}>‹</button>
        <b>{title}</b>
        <button className="icon-btn" aria-label="+1" disabled={offset === 0} onClick={() => setOffset(offset - 1)}>›</button>
      </div>
      <div className="cal-grid">
        {weekdays.map((w, i) => <span key={'w' + i} className="cal-wd">{w}</span>)}
        {cells.map((c, i) => {
          if (!c) return <span key={i} />;
          const n = confirmedOn(p, c.k).length;
          return (
            <span key={i} className={`cal-day ${c.k === todayK ? 'is-today' : ''} ${n ? 'has' : ''}`}>
              <small>{c.d}</small>
              <span className="cal-st">{sticker(n)}</span>
            </span>
          );
        })}
      </div>
      <p className="legend">{t('legend')}</p>
      <p className="month-sum">{t('thisMonth', { n: monthDays, s: monthTotal })}</p>
    </section>
  );
}

function Badges({ p }: { p: Progress }) {
  const { t, tr } = useLang();
  const s = stats(p);
  const got = BADGES.filter((b) => b.value(s) >= b.goal).length;
  return (
    <section className="badges">
      <p className="badges-count">{t('badgesCount', { n: got, t: BADGES.length })}</p>
      <div className="badge-grid">
        {BADGES.map((b) => {
          const v = Math.min(b.value(s), b.goal);
          const on = v >= b.goal;
          return (
            <div key={b.id} className={`badge ${on ? 'on' : ''}`}>
              <span className="badge-icon">{b.icon}</span>
              <b>{tr(b.name)}</b>
              <small>{tr(b.how)}</small>
              {!on && <span className="bar"><i style={{ width: `${(v / b.goal) * 100}%` }} /></span>}
              {!on && <small className="badge-prog" dir="ltr">{v} / {b.goal}</small>}
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function BadgePopup({ ids, onClose }: { ids: string[]; onClose: () => void }) {
  const { t, tr } = useLang();
  const list = BADGES.filter((b) => ids.includes(b.id));
  return (
    <div className="modal-bg" onClick={onClose}>
      <div className="modal badge-pop pop" onClick={(e) => e.stopPropagation()}>
        <h3>{t('newBadge')}</h3>
        <div className={`pop-grid ${list.length > 2 ? 'many' : ''}`}>
        {list.map((b) => (
          <div key={b.id} className="badge on big">
            <span className="badge-icon">{b.icon}</span>
            <b>{tr(b.name)}</b>
            <small>{tr(b.how)}</small>
          </div>
        ))}
        </div>
        <button className="btn big go" onClick={onClose}>{t('great')}</button>
      </div>
    </div>
  );
}
