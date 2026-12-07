import { useState } from 'react';
import type { Stop } from '../data/stops';
import { StopArt } from './Art';
import { Stars } from './Stars';
import { Confetti } from './Confetti';
import { speak, sfx } from '../sound';
import { SequenceGame } from '../games/SequenceGame';
import { QuizGame } from '../games/QuizGame';
import { TeethGame } from '../games/TeethGame';
import { TasbeehGame } from '../games/TasbeehGame';

type Phase = { k: 'cards'; i: number } | { k: 'game' } | { k: 'done'; stars: number };

export function StopScreen({ stop, onBack, onFinish }: { stop: Stop; onBack: () => void; onFinish: (stars: number) => void }) {
  const [phase, setPhase] = useState<Phase>({ k: 'cards', i: 0 });

  const finishGame = (stars: number) => { sfx.win(); onFinish(stars); setPhase({ k: 'done', stars }); };

  return (
    <div className="stop" style={{ background: `linear-gradient(170deg, ${stop.sky[0]}, ${stop.sky[1]})` }}>
      <header className="bar">
        <button className="icon-btn" onClick={onBack} aria-label="واپس">🏠</button>
        <h1>{stop.emoji} {stop.title}</h1>
        <span className="bar-space" />
      </header>

      {phase.k === 'cards' && (() => {
        const c = stop.cards[phase.i];
        const last = phase.i === stop.cards.length - 1;
        return (
          <main className="lesson" key={phase.i}>
            <StopArt stop={stop} inset={c.img} />
            <section className="card pop">
              <p className="card-text">{c.text}</p>
              {c.dua && <p className="arabic dua">{c.dua}</p>}
              {c.meaning && <p className="meaning">ترجمہ: {c.meaning}</p>}
              <p className="ref">📖 {c.ref}</p>
              <button className="listen" onClick={() => speak([c.text, c.dua, c.meaning].filter(Boolean).join('۔ '))}>🔊 سنیں</button>
            </section>
            <nav className="pager">
              <button className="btn" disabled={phase.i === 0} onClick={() => { sfx.tap(); setPhase({ k: 'cards', i: phase.i - 1 }); }}>→ پیچھے</button>
              <span className="dots">{stop.cards.map((_, i) => <i key={i} className={i < phase.i ? 'on' : i === phase.i ? 'cur' : ''} />)}</span>
              {last
                ? <button className="btn big go" onClick={() => { sfx.tap(); setPhase({ k: 'game' }); }}>کھیلیں 🎮</button>
                : <button className="btn big" onClick={() => { sfx.tap(); setPhase({ k: 'cards', i: phase.i + 1 }); }}>آگے ←</button>}
            </nav>
          </main>
        );
      })()}

      {phase.k === 'game' && (
        <main className="game-wrap">
          {stop.game.type === 'sequence' && <SequenceGame prompt={stop.game.prompt} steps={stop.game.steps} onDone={finishGame} />}
          {stop.game.type === 'quiz' && <QuizGame prompt={stop.game.prompt} questions={stop.game.questions} onDone={finishGame} />}
          {stop.game.type === 'teeth' && <TeethGame prompt={stop.game.prompt} onDone={finishGame} />}
          {stop.game.type === 'tasbeeh' && <TasbeehGame prompt={stop.game.prompt} onDone={finishGame} />}
        </main>
      )}

      {phase.k === 'done' && (
        <main className="reward">
          <Confetti />
          <div className="reward-card pop">
            <p className="reward-title">ماشاء اللہ! 🎉</p>
            <Stars n={phase.stars} size={2.6} />
            <p>آپ نے «{stop.title}» کی سنتیں سیکھ لیں!</p>
            <p className="reward-task">آج اصل زندگی میں بھی کر کے دکھائیں، پھر امی ابو سے ⭐ لگوائیں</p>
            <div className="row-btns">
              <button className="btn" onClick={() => setPhase({ k: 'game' })}>🔁 دوبارہ کھیلیں</button>
              <button className="btn big go" onClick={onBack}>🗺️ نقشے پر واپس</button>
            </div>
          </div>
        </main>
      )}
    </div>
  );
}
