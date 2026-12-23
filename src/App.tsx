/*
 * Opening Line Trainer
 * Copyright (C) 2026 Dean
 *
 * This program is free software: you can redistribute it and/or modify it
 * under the terms of the GNU General Public License as published by the
 * Free Software Foundation, either version 3 of the License, or (at your
 * option) any later version.
 *
 * This program is distributed in the hope that it will be useful, but
 * WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the GNU
 * General Public License for more details.
 *
 * You should have received a copy of the GNU General Public License
 * along with this program. If not, see <https://www.gnu.org/licenses/>.
 */

import { useState } from 'react';
import type { Color } from './data/openings';
import { ALL_OPENINGS } from './lib/lines';
import { LEVELS, type Level } from './lib/engine';
import { Drill, type Mode } from './components/Drill';
import { PlayGame } from './components/PlayGame';
import { About } from './components/About';

function randomOther<T>(items: T[], current: T): T {
  if (items.length < 2) return items[0];
  let pick = current;
  while (pick === current) pick = items[Math.floor(Math.random() * items.length)];
  return pick;
}

interface GameSetup {
  title: string;
  startMoves: string[];
  color: Color;
  /** Bumped to restart the same game. */
  run: number;
}

type ColorChoice = Color | 'random';

export default function App() {
  const [openingId, setOpeningId] = useState(ALL_OPENINGS[0].id);
  const opening = ALL_OPENINGS.find((o) => o.id === openingId)!;
  const [lineId, setLineId] = useState(opening.lines[0].id);
  const [mode, setMode] = useState<Mode>('learn');
  const [runId, setRunId] = useState(0);
  const [aboutOpen, setAboutOpen] = useState(false);

  const [engineTab, setEngineTab] = useState(false);
  const [game, setGame] = useState<GameSetup | null>(null);
  const [level, setLevel] = useState<Level>(LEVELS[1]);
  const [colorChoice, setColorChoice] = useState<ColorChoice>('w');

  const line = opening.lines.find((l) => l.id === lineId) ?? opening.lines[0];
  const lineIndex = opening.lines.indexOf(line);

  function chooseLine(id: string) {
    setLineId(id);
    setRunId((r) => r + 1);
  }

  function switchOpening(id: string) {
    setGame(null);
    setEngineTab(false);
    if (id === openingId) return;
    const next = ALL_OPENINGS.find((o) => o.id === id)!;
    setOpeningId(id);
    chooseLine(next.lines[0].id);
  }

  function openEngineTab() {
    setGame(null);
    setEngineTab(true);
  }

  function startFullGame() {
    const color: Color = colorChoice === 'random' ? (Math.random() < 0.5 ? 'w' : 'b') : colorChoice;
    setGame({ title: `Full game as ${color === 'w' ? 'White' : 'Black'}`, startMoves: [], color, run: 0 });
  }

  function playOn() {
    setGame({
      title: `${opening.name}: ${line.name}`,
      startMoves: line.plies.map((p) => p.san),
      color: opening.color,
      run: 0,
    });
  }

  function exitGame() {
    setGame(null);
    if (!engineTab) setRunId((r) => r + 1);
  }

  const next = () => chooseLine(opening.lines[(lineIndex + 1) % opening.lines.length].id);
  const random = () => chooseLine(randomOther(opening.lines, line).id);

  let body;
  if (game) {
    body = (
      <PlayGame
        key={`${game.title}#${game.color}#${game.run}`}
        title={game.title}
        startMoves={game.startMoves}
        color={game.color}
        level={level}
        onLevelChange={setLevel}
        onNewGame={() => (engineTab ? startFullGame() : setGame({ ...game, run: game.run + 1 }))}
        onExit={exitGame}
      />
    );
  } else if (engineTab) {
    body = (
      <section className="setup">
        <h2>Play a full game against Stockfish</h2>
        <div className="field">
          I play
          <div className="segmented" role="group" aria-label="My color">
            {(['w', 'b', 'random'] as ColorChoice[]).map((c) => (
              <button key={c} className={colorChoice === c ? 'active' : ''} onClick={() => setColorChoice(c)}>
                {c === 'w' ? 'White' : c === 'b' ? 'Black' : 'Random'}
              </button>
            ))}
          </div>
        </div>
        <div className="field">
          Strength
          <select
            value={level.id}
            onChange={(e) => setLevel(LEVELS.find((l) => l.id === e.target.value)!)}
            aria-label="Engine strength"
          >
            {LEVELS.map((l) => (
              <option key={l.id} value={l.id}>
                {l.name}
              </option>
            ))}
          </select>
        </div>
        <button className="primary" onClick={startFullGame}>
          Start game
        </button>
      </section>
    );
  } else {
    body = (
      <>
        <section className="controls">
          <select value={line.id} onChange={(e) => chooseLine(e.target.value)} aria-label="Line">
            {opening.lines.map((l) => (
              <option key={l.id} value={l.id}>
                {l.name}
              </option>
            ))}
          </select>
          <button onClick={random}>Random</button>
          <div className="segmented" role="group" aria-label="Mode">
            <button className={mode === 'learn' ? 'active' : ''} onClick={() => setMode('learn')}>
              Learn
            </button>
            <button className={mode === 'test' ? 'active' : ''} onClick={() => setMode('test')}>
              Test
            </button>
          </div>
        </section>

        <Drill
          key={`${line.id}#${runId}`}
          line={line}
          color={opening.color}
          mode={mode}
          onAgain={() => setRunId((r) => r + 1)}
          onNext={next}
          onRandom={random}
          onPlayOn={playOn}
        />
      </>
    );
  }

  return (
    <main className="app">
      <header>
        <h1>Opening Line Trainer</h1>
        <nav className="tabs" aria-label="Section">
          {ALL_OPENINGS.map((o) => (
            <button
              key={o.id}
              className={!engineTab && o.id === openingId ? 'active' : ''}
              onClick={() => switchOpening(o.id)}
            >
              {o.name}
              <small>as {o.color === 'w' ? 'White' : 'Black'}</small>
            </button>
          ))}
          <button className={engineTab ? 'active' : ''} onClick={openEngineTab}>
            Play engine
            <small>full game</small>
          </button>
        </nav>
      </header>

      {body}

      <footer className="footer">
        <button className="link-button" onClick={() => setAboutOpen(true)}>
          About
        </button>
      </footer>

      {aboutOpen && <About onClose={() => setAboutOpen(false)} />}
    </main>
  );
}
