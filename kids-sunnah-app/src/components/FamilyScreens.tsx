import { useEffect, useState } from 'react';
import { AVATARS, FREE_CHILDREN, MAX_CHILDREN, familyMonthTotal, newId, scoreboard, type Child, type Family, type Gender } from '../family';
import { useLang } from '../i18n';
import { sfx } from '../sound';
import { PLANS, purchase, restore, billingReady, billingNeedsLogin, storePrices, type PlanId } from '../billing';

export function ChildPicker({ f, onPick, onAdd }: { f: Family; onPick: (id: string) => void; onAdd: () => void }) {
  const { t } = useLang();
  return (
    <div className="who">
      <h2>{t('whoPlays')}</h2>
      {!f.children.length && <p className="hint">{t('addFirstChild')}</p>}
      <div className="who-grid">
        {f.children.map((c) => (
          <button key={c.id} className={`who-kid ${c.gender}`} onClick={() => { sfx.good(); onPick(c.id); }}>
            <span className="who-av">{c.avatar}</span>
            <b>{c.name}</b>
          </button>
        ))}
        {!atMaxChildren(f) && <button className="who-kid add" onClick={onAdd}><span className="who-av">➕</span><b>{t('addChild')}</b></button>}
      </div>
    </div>
  );
}

export function ChildForm({ child, onSave, onCancel, onRemove }: {
  child?: Child; onSave: (c: Child) => void; onCancel: () => void; onRemove?: () => void;
}) {
  const { t } = useLang();
  const [name, setName] = useState(child?.name || '');
  const [age, setAge] = useState(child?.age || 7);
  const [gender, setGender] = useState<Gender>(child?.gender || 'boy');
  const [avatar, setAvatar] = useState(child?.avatar || '👦');
  const [arm, setArm] = useState(false);
  return (
    <div className="modal-bg" onClick={onCancel}>
      <form className="modal child-form" onClick={(e) => e.stopPropagation()}
        onSubmit={(e) => { e.preventDefault(); if (!name.trim()) return; onSave({ id: child?.id || newId(), name: name.trim(), age, gender, avatar }); }}>
        <h3>{child ? t('edit') : t('addChild')}</h3>
        <label className="field"><span>{t('childNameF')}</span>
          <input required maxLength={24} value={name} onChange={(e) => setName(e.target.value)} autoFocus />
        </label>
        <label className="field"><span>{t('ageF')}: <b dir="ltr">{age}</b> {t('years')}</span>
          <input type="range" min={3} max={14} value={age} onChange={(e) => setAge(Number(e.target.value))} />
        </label>
        <div className="seg">
          {(['boy', 'girl'] as Gender[]).map((g) => (
            <button type="button" key={g} className={gender === g ? 'on' : ''} onClick={() => { setGender(g); if (avatar === '🧒' || avatar === '👦' || avatar === '👧') setAvatar(g === 'boy' ? '👦' : '👧'); }}>
              {g === 'boy' ? '👦' : '👧'} {t(g)}
            </button>
          ))}
        </div>
        <span className="field-title">{t('avatarF')}</span>
        <div className="av-grid">
          {AVATARS.map((a) => <button type="button" key={a} className={avatar === a ? 'on' : ''} onClick={() => setAvatar(a)}>{a}</button>)}
        </div>
        <div className="row-btns">
          <button type="button" className="btn" onClick={onCancel}>{t('back')}</button>
          <button type="submit" className="btn big go">{t('save')}</button>
        </div>
        {onRemove && (
          <button type="button" className="btn danger" onClick={() => (arm ? onRemove() : setArm(true))}>{arm ? t('removeSure') : t('remove')}</button>
        )}
      </form>
    </div>
  );
}

export function Scoreboard({ f, setGoal }: { f: Family; setGoal: (n: number) => void }) {
  const { t } = useLang();
  const rows = scoreboard(f);
  const top = rows[0]?.week || 0;
  const month = familyMonthTotal(f);
  const medals = ['🥇', '🥈', '🥉'];
  return (
    <main className="score">
      <h2>{t('scoreTitle')}</h2>
      <p className="hint">{t('scoreSub')}</p>
      {top > 0 && (
        <div className="champ pop">
          <span className="champ-av">{rows[0].child.avatar}</span>
          <small>👑 {t('champion')}</small>
          <b>{rows[0].child.name}</b>
        </div>
      )}
      <ol className="ranks">
        {rows.map((r, i) => (
          <li key={r.child.id} className={i === 0 && top > 0 ? 'first' : ''}>
            <span className="rank-m">{r.week > 0 ? medals[i] || `${i + 1}` : '·'}</span>
            <span className="rank-av">{r.child.avatar}</span>
            <span className="rank-name">{r.child.name}</span>
            <span className="rank-bar"><i style={{ width: `${top ? (r.week / top) * 100 : 0}%` }} /></span>
            <b>{t('sunnahsN', { n: r.week })}</b>
          </li>
        ))}
      </ol>
      <div className="goal">
        <p className="field-title">{t('familyGoal')}</p>
        <span className="bar big"><i style={{ width: `${Math.min(100, (month / f.goal) * 100)}%` }} /></span>
        <p><bdi dir="ltr">{month} / {f.goal}</bdi> {t('goalText')}</p>
        <label className="goal-set"><span>{t('goalSet')}</span>
          <input type="number" min={20} step={10} value={f.goal} onChange={(e) => setGoal(Math.max(20, Number(e.target.value) || 20))} />
        </label>
      </div>
      <p className="hint">{t('scoreNote')}</p>
    </main>
  );
}

export function Paywall({ onClose, onUnlocked }: { onClose: () => void; onUnlocked?: () => void }) {
  const { t } = useLang();
  const [plan, setPlan] = useState<PlanId>('yearly');
  const [msg, setMsg] = useState('');
  const [prices, setPrices] = useState<Partial<Record<PlanId, string>>>({});
  useEffect(() => { void storePrices().then(setPrices).catch(() => {}); }, []);
  const name = (id: PlanId) => t(id === 'monthly' ? 'planMonthly' : id === 'yearly' ? 'planYearly' : 'planLifetime');
  const per = (id: PlanId) => t(id === 'monthly' ? 'perMonth' : id === 'yearly' ? 'perYear' : 'oneTime');
  const run = async (fn: () => Promise<boolean>) => {
    setMsg('');
    if (billingNeedsLogin()) { setMsg(t('loginFirst')); return; }
    if (await fn()) { sfx.win(); onUnlocked?.(); onClose(); } else setMsg(billingReady() ? t('buyFailed') : t('buySoon'));
  };
  return (
    <div className="modal-bg" onClick={onClose}>
      <div className="modal paywall pop" onClick={(e) => e.stopPropagation()}>
        <h3>⭐ {t('paywallTitle')}</h3>
        <p>{t('paywallText')}</p>
        <ul>{(['pw1', 'pw2', 'pw3', 'pw4'] as const).map((k) => <li key={k}>{t(k)}</li>)}</ul>
        <div className="plans">
          {PLANS.map((pl) => (
            <button key={pl.id} className={`plan ${plan === pl.id ? 'on' : ''}`} onClick={() => { sfx.tap(); setPlan(pl.id); }}>
              {pl.best && <span className="plan-best">{t('bestValue')}</span>}
              <b>{name(pl.id)}</b>
              <span className="plan-price"><bdi dir="ltr">{prices[pl.id] || pl.price}</bdi> <small>{per(pl.id)}</small></span>
              {pl.trial && <small className="plan-trial">{t('trial3')}</small>}
            </button>
          ))}
        </div>
        <button className="btn big go" onClick={() => run(() => purchase(plan))}>{t('buy')}</button>
        {msg && <p className="hint">{msg}</p>}
        <p className="hint terms">{t('renewTerms')}</p>
        <button className="btn ghost" onClick={() => run(restore)}>{t('restore')}</button>
        <button className="btn" onClick={onClose}>{t('back')}</button>
      </div>
    </div>
  );
}

export const atMaxChildren = (f: Family) => f.children.length >= MAX_CHILDREN;
export const canAddChild = (f: Family) => !atMaxChildren(f) && (f.unlocked || f.children.length < FREE_CHILDREN);
