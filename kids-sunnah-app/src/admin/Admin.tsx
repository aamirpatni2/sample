import { useEffect, useState, type ReactNode } from 'react';
import { STOPS, SECTIONS } from '../data';
import { adminSignIn, adminSignOut, demo, getStats, listAdmins, listNotes, refreshStats, sendNote, setRole, type Admin, type Note, type Role, type Stats } from './api';

type Tab = 'dash' | 'push' | 'admins' | 'content';
const stopName = (id: string) => STOPS.find((s) => s.id === id)?.title.en || id;
const pct = (a: number, b: number) => (b ? Math.round((a / b) * 100) : 0);
const fmt = (n: number) => n.toLocaleString('en-US');

export function AdminApp() {
  const [me, setMe] = useState<{ email: string; role: Role | null } | null>(null);
  const [tab, setTab] = useState<Tab>('dash');
  const [err, setErr] = useState('');

  if (!me) {
    return (
      <div className="login">
        <img src="brand/logo.svg" alt="" />
        <h1>Sunnah Saathi — Admin</h1>
        {demo && <p className="demo">Demo mode: sample data, nothing is saved. Connect Firebase to see real data.</p>}
        <button className="primary" onClick={() => adminSignIn().then(setMe).catch((e) => setErr(String(e.message || e)))}>Sign in with Google</button>
        {err && <p className="err">{err}</p>}
      </div>
    );
  }
  if (!me.role) {
    return (
      <div className="login">
        <h1>No access</h1>
        <p>{me.email} is not an admin. Ask the owner to add this email.</p>
        <button onClick={() => adminSignOut().then(() => setMe(null))}>Sign out</button>
      </div>
    );
  }
  const can = (r: Role[]) => r.includes(me.role!);
  const tabs: [Tab, string, boolean][] = [
    ['dash', '📊 Statistics', true], ['push', '🔔 Notifications', true], ['admins', '👥 Admins', can(['owner'])], ['content', '📖 Content', true],
  ];
  return (
    <div className="admin">
      <aside>
        <div className="brand"><img src="brand/logo.svg" alt="" /><b>Sunnah Saathi</b><small>Admin</small></div>
        {tabs.filter((t) => t[2]).map(([id, label]) => (
          <button key={id} className={tab === id ? 'on' : ''} onClick={() => setTab(id)}>{label}</button>
        ))}
        <div className="me"><small>{me.email}</small><span className="role">{me.role}</span>
          <button onClick={() => adminSignOut().then(() => setMe(null))}>Sign out</button></div>
      </aside>
      <main>
        {demo && <p className="demo">Demo mode — sample numbers.</p>}
        {tab === 'dash' && <Dashboard />}
        {tab === 'push' && <Push canSend={can(['owner', 'editor'])} />}
        {tab === 'admins' && <Admins />}
        {tab === 'content' && <Content />}
      </main>
    </div>
  );
}

function Card({ title, big, sub, children }: { title: string; big?: string; sub?: string; children?: ReactNode }) {
  return <div className="card"><h4>{title}</h4>{big && <p className="big">{big}</p>}{sub && <p className="sub">{sub}</p>}{children}</div>;
}

function Dashboard() {
  const [s, setS] = useState<Stats | null | undefined>(undefined);
  const [busy, setBusy] = useState(false);
  const load = () => getStats().then(setS);
  useEffect(() => { void load(); }, []);
  if (s === undefined) return <p>Loading…</p>;
  const refresh = async () => { setBusy(true); try { await refreshStats(); await load(); } finally { setBusy(false); } };
  if (s === null) return <><h2>Statistics</h2><p>No statistics yet. They are calculated every night at 2:00.</p><button onClick={refresh} disabled={busy}>Calculate now</button></>;
  const maxTop = Math.max(...s.topLessons.map((x) => x[1]), 1);
  return (
    <>
      <div className="head"><h2>Statistics</h2>
        <span><small>Updated {s.at ? new Date(s.at).toLocaleString() : '—'}</small> <button onClick={refresh} disabled={busy}>{busy ? 'Updating…' : '↻ Refresh'}</button></span></div>
      <h3>Required</h3>
      <div className="grid">
        <Card title="1. Registered users" big={fmt(s.users)} sub={`${fmt(s.children)} children · ${fmt(s.newThisWeek)} new this week`} />
        <Card title="2. Free vs paid" big={`${fmt(s.paid)} paid`} sub={`${fmt(s.free)} free · ${pct(s.paid, s.users)}% paid · ${fmt(s.purchases)} purchases`}>
          <div className="split"><i style={{ width: `${pct(s.paid, s.users)}%` }} /></div>
        </Card>
        <Card title="3. Retention & engagement" big={`${pct(s.wau, s.mau)}%`} sub={`weekly ÷ monthly active · ${pct(s.mau, s.users)}% of users active this month`} />
        <Card title="4. Active users" big={`${fmt(s.dau)} / ${fmt(s.wau)} / ${fmt(s.mau)}`} sub="daily / weekly / monthly" />
      </div>
      <h3>Learning</h3>
      <div className="grid">
        <Card title="5. Lessons completed" big={fmt(s.lessonsCompleted)} />
        <Card title="6. Sunnahs confirmed by parents" big={fmt(s.sunnahsConfirmed)} />
        <Card title="7. Badges earned" big={fmt(s.badgesEarned)} sub={`${fmt(s.gameStars)} game stars`} />
        <Card title="8. Avg. lessons per child" big={(s.lessonsCompleted / Math.max(1, s.children)).toFixed(1)} />
      </div>
      <h3>Most popular lessons</h3>
      <div className="bars">
        {s.topLessons.map(([id, n]) => (
          <div key={id} className="bar-row"><span>{stopName(id)}</span><i style={{ width: `${(n / maxTop) * 100}%` }} /><b>{fmt(n)}</b></div>
        ))}
      </div>
    </>
  );
}

function Push({ canSend }: { canSend: boolean }) {
  const [notes, setNotes] = useState<Note[]>([]);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [sure, setSure] = useState(false);
  const [msg, setMsg] = useState('');
  useEffect(() => { void listNotes().then(setNotes); }, []);
  const send = async () => {
    if (!sure) { setSure(true); return; }
    setSure(false);
    try { await sendNote(title.trim(), body.trim()); setTitle(''); setBody(''); setMsg('✅ Sent to all users'); setNotes(await listNotes()); }
    catch (e) { setMsg('❌ ' + String((e as Error).message || e)); }
  };
  return (
    <>
      <h2>Notifications</h2>
      {canSend ? (
        <div className="form">
          <label>Title<input value={title} maxLength={60} onChange={(e) => setTitle(e.target.value)} placeholder="Jumu‘ah Mubarak 🌙" /></label>
          <label>Message<textarea value={body} maxLength={180} rows={3} onChange={(e) => setBody(e.target.value)} placeholder="Today is Friday…" /></label>
          <div className="preview"><b>{title || 'Title'}</b><span>{body || 'Message'}</span></div>
          <button className="primary" disabled={!title.trim() || !body.trim()} onClick={send}>{sure ? 'Tap again to send to ALL users' : 'Send to all users'}</button>
          {msg && <p>{msg}</p>}
        </div>
      ) : <p>Viewers can see the history but cannot send.</p>}
      <h3>Sent</h3>
      <table><thead><tr><th>When</th><th>Title</th><th>Message</th></tr></thead>
        <tbody>{notes.map((n) => <tr key={n.id}><td>{n.at ? new Date(n.at).toLocaleString() : ''}</td><td>{n.title}</td><td>{n.body}</td></tr>)}</tbody></table>
    </>
  );
}

function Admins() {
  const [list, setList] = useState<Admin[]>([]);
  const [email, setEmail] = useState('');
  const [role, setR] = useState<Role>('editor');
  const [msg, setMsg] = useState('');
  const reload = () => listAdmins().then(setList);
  useEffect(() => { void reload(); }, []);
  const act = async (e: string, r: Role | null) => {
    try { await setRole(e, r); setMsg('✅ Saved'); setEmail(''); await reload(); } catch (x) { setMsg('❌ ' + String((x as Error).message || x)); }
  };
  return (
    <>
      <h2>Admins</h2>
      <p className="sub">Owner: everything. Editor: notifications and content. Viewer: statistics only. The person must sign in once before they can be added.</p>
      <table><thead><tr><th>Email</th><th>Role</th><th></th></tr></thead>
        <tbody>{list.map((a) => (
          <tr key={a.uid}><td>{a.email}</td><td>
            <select value={a.role} onChange={(e) => act(a.email, e.target.value as Role)}>{(['owner', 'editor', 'viewer'] as Role[]).map((r) => <option key={r}>{r}</option>)}</select>
          </td><td><button onClick={() => act(a.email, null)}>Remove</button></td></tr>
        ))}</tbody></table>
      <div className="form row">
        <input type="email" placeholder="email@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
        <select value={role} onChange={(e) => setR(e.target.value as Role)}>{(['editor', 'viewer', 'owner'] as Role[]).map((r) => <option key={r}>{r}</option>)}</select>
        <button className="primary" disabled={!email.includes('@')} onClick={() => act(email.trim(), role)}>Add admin</button>
      </div>
      {msg && <p>{msg}</p>}
    </>
  );
}

function Content() {
  return (
    <>
      <h2>Content</h2>
      <p className="sub">All chapters in the app. Editing lessons from here comes in the next update (v1.1).</p>
      {SECTIONS.map((sec) => (
        <div key={sec.id}>
          <h3>{sec.icon} {sec.title.en}</h3>
          <table><thead><tr><th>#</th><th>Chapter</th><th>Urdu</th><th>Cards</th><th>Games</th><th>Plan</th></tr></thead>
            <tbody>{sec.stops.map((id) => {
              const s = STOPS.find((x) => x.id === id)!;
              return <tr key={id}><td>{STOPS.indexOf(s) + 1}</td><td>{s.emoji} {s.title.en}</td><td dir="rtl">{s.title.ur}</td><td>{s.cards.length}</td>
                <td>{1 + (s.extra?.length || 0)}</td><td>{['wake', 'miswak', 'wudu', 'eat', 'sleep'].includes(id) ? 'Free' : 'Premium'}</td></tr>;
            })}</tbody></table>
        </div>
      ))}
    </>
  );
}
