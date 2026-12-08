import { useState } from 'react';
import type { Stop, Game } from '../data/stops';
import { CardArt } from './Art';
import { Stars } from './Stars';
import { Confetti } from './Confetti';
import { speak, sfx } from '../sound';
import { useLang, refIn, speechLang } from '../i18n';
import { SequenceGame } from '../games/SequenceGame';
import { QuizGame } from '../games/QuizGame';
import { TeethGame } from '../games/TeethGame';
import { TasbeehGame } from '../games/TasbeehGame';
import { TrueFalseGame } from '../games/TrueFalseGame';
import { MatchGame } from '../games/MatchGame';
import { PictureQuiz } from '../games/PictureQuiz';

function GameView({ g, onDone }: { g: Game; onDone: (stars: number) => void }) {
  const { tr } = useLang();
  switch (g.type) {
    case 'sequence': return <SequenceGame prompt={tr(g.prompt)} steps={g.steps} onDone={onDone} />;
    case 'quiz': return <QuizGame prompt={tr(g.prompt)} questions={g.questions} onDone={onDone} />;
    case 'teeth': return <TeethGame prompt={tr(g.prompt)} onDone={onDone} />;
    case 'tasbeeh': return <TasbeehGame prompt={tr(g.prompt)} onDone={onDone} />;
    case 'truefalse': return <TrueFalseGame prompt={tr(g.prompt)} items={g.items} onDone={onDone} />;
    case 'match': return <MatchGame prompt={tr(g.prompt)} pairs={g.pairs} onDone={onDone} />;
    case 'picture': return <PictureQuiz prompt={tr(g.prompt)} questions={g.questions} onDone={onDone} />;
  }
}

type Phase = { k: 'cards'; i: number } | { k: 'game'; n: number } | { k: 'done'; stars: number; n: number };

export function StopScreen({ stop, onBack, onFinish, premium = true, onPaywall }: { stop: Stop; onBack: () => void; onFinish: (stars: number) => void; premium?: boolean; onPaywall?: () => void }) {
  const { t, tr, lang } = useLang();
  // ?game=N opens a game directly (used for testing)
  const [phase, setPhase] = useState<Phase>(() => { const n = Number(new URLSearchParams(location.search).get('game')); return n >= 0 && n <= (stop.extra?.length || 0) && new URLSearchParams(location.search).has('game') ? { k: 'game', n } : { k: 'cards', i: 0 }; });
  // n = 0 is the chapter's main game (gives map stars); n >= 1 are premium bonus games.
  const games = [stop.game, ...(stop.extra || [])];
  const finishGame = (n: number) => (stars: number) => { sfx.win(); if (n === 0) onFinish(stars); setPhase({ k: 'done', stars, n }); };
  const playBonus = (n: number) => { sfx.tap(); if (premium) setPhase({ k: 'game', n }); else onPaywall?.(); };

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
                ? <button className="btn big go" onClick={() => { sfx.tap(); setPhase({ k: 'game', n: 0 }); }}>{t('play')}</button>
                : <button className="btn big" onClick={() => { sfx.tap(); setPhase({ k: 'cards', i: phase.i + 1 }); }}>{t('next')}</button>}
            </nav>
          </main>
        );
      })()}

      {phase.k === 'game' && (
        <main className="game-wrap" key={phase.n}>
          <GameView g={games[phase.n]} onDone={finishGame(phase.n)} />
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
            {games.length > 1 && (
              <div className="bonus-row">
                {games.slice(1).map((_, i) => (
                  <button key={i} className="btn bonus" onClick={() => playBonus(i + 1)}>🎁 {t('bonusGame')} {games.length > 2 ? i + 1 : ''}{premium ? '' : ' 🔒'}</button>
                ))}
              </div>
            )}
            <div className="row-btns">
              <button className="btn" onClick={() => setPhase({ k: 'game', n: phase.n })}>{t('replay')}</button>
              <button className="btn big go" onClick={onBack}>{t('toMap')}</button>
            </div>
          </div>
        </main>
      )}
    </div>
  );
}
