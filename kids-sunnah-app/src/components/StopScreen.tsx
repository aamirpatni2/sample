import { useState } from 'react';
import type { Stop } from '../data/stops';
import { CardArt } from './Art';
import { Stars } from './Stars';
import { Confetti } from './Confetti';
import { speak, sfx } from '../sound';
import { useLang, refIn, speechLang } from '../i18n';
import { SequenceGame } from '../games/SequenceGame';
import { QuizGame } from '../games/QuizGame';
import { TeethGame } from '../games/TeethGame';
import { TasbeehGame } from '../games/TasbeehGame';

type Phase = { k: 'cards'; i: number } | { k: 'game' } | { k: 'done'; stars: number };

export function StopScreen({ stop, onBack, onFinish }: { stop: Stop; onBack: () => void; onFinish: (stars: number) => void }) {
  const { t, tr, lang } = useLang();
  const [phase, setPhase] = useState<Phase>({ k: 'cards', i: 0 });
  const finishGame = (stars: number) => { sfx.win(); onFinish(stars); setPhase({ k: 'done', stars }); };
  const g = stop.game;

  return (
    <div className="stop" style={{ background: `linear-gradient(170deg, ${stop.sky[0]}, ${stop.sky[1]})` }}>
      <header className="bar">
        <button className="icon-btn" onClick={onBack} aria-label={t('back')}>🏠</button>
        <h1>{stop.emoji} {tr(stop.title)}</h1>
        <span className="bar-space" />
      </header>

      {phase.k === 'cards' && (() => {
        const c = stop.cards[phase.i];
        const last = phase.i === stop.cards.length - 1;
        const meaning = c.meaning ? tr(c.meaning) : '';
        return (
          <main className="lesson" key={phase.i}>
            <CardArt card={c} stop={stop} />
            <section className="card pop">
              <p className="card-text">{tr(c.text)}</p>
              {c.dua && <p className="arabic dua" dir="rtl" lang="ar">{c.dua}</p>}
              {meaning && <p className="meaning">{t('meaning')} {meaning}</p>}
              <p className="ref">📖 {refIn(c.ref, lang)}</p>
              <button className="listen" onClick={() => speak([tr(c.text), c.dua, meaning].filter(Boolean).join('. '), speechLang(lang))}>{t('listen')}</button>
            </section>
            <nav className="pager">
              <button className="btn" disabled={phase.i === 0} onClick={() => { sfx.tap(); setPhase({ k: 'cards', i: phase.i - 1 }); }}>{t('prev')}</button>
              <span className="dots">{stop.cards.map((_, i) => <i key={i} className={i < phase.i ? 'on' : i === phase.i ? 'cur' : ''} />)}</span>
              {last
                ? <button className="btn big go" onClick={() => { sfx.tap(); setPhase({ k: 'game' }); }}>{t('play')}</button>
                : <button className="btn big" onClick={() => { sfx.tap(); setPhase({ k: 'cards', i: phase.i + 1 }); }}>{t('next')}</button>}
            </nav>
          </main>
        );
      })()}

      {phase.k === 'game' && (
        <main className="game-wrap">
          {g.type === 'sequence' && <SequenceGame prompt={tr(g.prompt)} steps={g.steps} onDone={finishGame} />}
          {g.type === 'quiz' && <QuizGame prompt={tr(g.prompt)} questions={g.questions} onDone={finishGame} />}
          {g.type === 'teeth' && <TeethGame prompt={tr(g.prompt)} onDone={finishGame} />}
          {g.type === 'tasbeeh' && <TasbeehGame prompt={tr(g.prompt)} onDone={finishGame} />}
        </main>
      )}

      {phase.k === 'done' && (
        <main className="reward">
          <Confetti />
          <div className="reward-card pop">
            <p className="reward-title">{t('mashallah')}</p>
            <Stars n={phase.stars} size={2.6} />
            <p>{t('learned', { t: tr(stop.title) })}</p>
            <p className="reward-task">{t('doItToday')}</p>
            <div className="row-btns">
              <button className="btn" onClick={() => setPhase({ k: 'game' })}>{t('replay')}</button>
              <button className="btn big go" onClick={onBack}>{t('toMap')}</button>
            </div>
          </div>
        </main>
      )}
    </div>
  );
}
